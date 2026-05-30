import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectToDatabase } from '@/lib/mongodb';
import Bug from '@/models/Bug';
import { buildAiInsights } from '@/services/aiEngine';

async function getAuthorizedBug(id, userId) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  await connectToDatabase();
  return Bug.findOne({ _id: id, userId });
}

export async function GET(_request, { params }) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const bug = await getAuthorizedBug(params.id, userId);

  if (!bug) {
    return NextResponse.json({ error: 'Bug not found.' }, { status: 404 });
  }

  return NextResponse.json(bug);
}

export async function PATCH(request, { params }) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const bug = await getAuthorizedBug(params.id, userId);

  if (!bug) {
    return NextResponse.json({ error: 'Bug not found.' }, { status: 404 });
  }

  const body = await request.json();

  if (body.status) {
    bug.status = body.status;
    if (body.status === 'Fixed') {
      bug.fixedAt = new Date();
    } else {
      bug.fixedAt = null;
    }
  }

  if (body.title) {
    bug.title = body.title;
  }

  if (body.description) {
    bug.description = body.description;
  }

  if (body.errorMessage !== undefined) {
    bug.errorMessage = body.errorMessage;
  }

  if (body.priority) {
    bug.priority = body.priority;
  }

  if (body.refreshSuggestion) {
    const aiInsights = await buildAiInsights({
      title: bug.title,
      description: bug.description,
      errorMessage: bug.errorMessage,
      language: bug.language,
      framework: bug.framework,
      expectedBehavior: bug.expectedBehavior,
      actualBehavior: bug.actualBehavior,
      os: bug.os,
      browser: bug.browser,
    });
    bug.aiSuggestion = aiInsights.suggestion;
    bug.category = aiInsights.category;
    bug.predictedSeverity = aiInsights.predictedSeverity;
    bug.triage = aiInsights.triage;
    bug.aiSignals = aiInsights.aiSignals;
    bug.suspectedFiles = aiInsights.suspectedFiles;
  }

  await bug.save();
  return NextResponse.json(bug);
}
