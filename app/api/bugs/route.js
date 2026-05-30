import { auth, currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Bug from '@/models/Bug';
import { buildAiInsights } from '@/services/aiEngine';
import { findDuplicateCandidate } from '@/services/duplicateDetector';

export async function GET(request) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');

  await connectToDatabase();

  const query = { userId };
  if (status && status !== 'All') {
    query.status = status;
  }

  const bugs = await Bug.find(query).sort({ createdAt: -1 }).lean();
  return NextResponse.json(bugs);
}

export async function POST(request) {
  const { userId } = await auth();
  const user = await currentUser();

  if (!userId || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const {
    title,
    description,
    errorMessage,
    priority,
    language,
    framework,
    expectedBehavior,
    actualBehavior,
    os,
    browser,
  } = body;

  if (!title || !description) {
    return NextResponse.json({ error: 'Title and description are required.' }, { status: 400 });
  }

  await connectToDatabase();

  const aiInsights = await buildAiInsights({
    title,
    description,
    errorMessage,
    language,
    framework,
    expectedBehavior,
    actualBehavior,
    os,
    browser,
  });
  const existingBugs = await Bug.find({ userId }).sort({ createdAt: -1 }).limit(50).lean();
  const duplicateCandidate = findDuplicateCandidate({
    newBugText: `${title} ${description} ${errorMessage || ''}`,
    existingBugs,
  });
  const duplicateThreshold = 0.78;

  const bug = await Bug.create({
    userId,
    reporterName: user.fullName || user.firstName || 'Clerk User',
    reporterEmail: user.primaryEmailAddress?.emailAddress || 'No email',
    title,
    description,
    errorMessage,
    priority,
    language,
    framework,
    expectedBehavior,
    actualBehavior,
    os,
    browser,
    category: aiInsights.category,
    predictedSeverity: aiInsights.predictedSeverity,
    aiSuggestion: aiInsights.suggestion,
    triage: aiInsights.triage,
    aiSignals: aiInsights.aiSignals,
    suspectedFiles: aiInsights.suspectedFiles,
    duplicate: duplicateCandidate
      ? {
          isDuplicate: duplicateCandidate.score >= duplicateThreshold,
          duplicateOf: duplicateCandidate.bug?._id || null,
          score: duplicateCandidate.score,
        }
      : { isDuplicate: false, duplicateOf: null, score: 0 },
  });

  return NextResponse.json(
    {
      bug,
      duplicateCandidate: duplicateCandidate
        ? {
            id: duplicateCandidate.bug?._id || null,
            title: duplicateCandidate.bug?.title || '',
            score: duplicateCandidate.score,
          }
        : null,
    },
    { status: 201 }
  );
}
