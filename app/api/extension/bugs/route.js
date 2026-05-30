import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { authorizeExtensionRequest } from '@/lib/extensionAuth';
import Bug from '@/models/Bug';
import { buildAiInsights } from '@/services/aiEngine';
import { findDuplicateCandidate } from '@/services/duplicateDetector';

function buildExtensionContext(body = {}) {
  const activeFile = body.activeFile ? `Active file: ${body.activeFile}` : '';
  const workspace = body.workspaceName ? `Workspace: ${body.workspaceName}` : '';
  const source = body.source ? `Source: ${body.source}` : '';

  return [activeFile, workspace, source].filter(Boolean).join('\n');
}

export async function GET(request) {
  const auth = await authorizeExtensionRequest(request);

  if (!auth.ok) {
    return auth.response;
  }

  const { searchParams } = new URL(request.url);
  const limitValue = Number(searchParams.get('limit') || 10);
  const limit = Number.isFinite(limitValue) ? Math.min(Math.max(limitValue, 1), 50) : 10;

  await connectToDatabase();

  const bugs = await Bug.find({ userId: auth.config.userId }).sort({ createdAt: -1 }).limit(limit).lean();

  return NextResponse.json({ bugs });
}

export async function POST(request) {
  const auth = await authorizeExtensionRequest(request);

  if (!auth.ok) {
    return auth.response;
  }

  const body = await request.json();
  const {
    title,
    description,
    errorMessage = '',
    priority = 'Medium',
    language = '',
    framework = '',
    expectedBehavior = '',
    actualBehavior = '',
    os = '',
    browser = '',
  } = body;

  if (!title || !description) {
    return NextResponse.json({ error: 'Title and description are required.' }, { status: 400 });
  }

  const enrichedDescription = [description, buildExtensionContext(body)].filter(Boolean).join('\n\n');

  await connectToDatabase();

  const aiInsights = await buildAiInsights({
    title,
    description: enrichedDescription,
    errorMessage,
    language,
    framework,
    expectedBehavior,
    actualBehavior,
    os,
    browser,
  });

  const existingBugs = await Bug.find({ userId: auth.config.userId }).sort({ createdAt: -1 }).limit(50).lean();
  const duplicateCandidate = findDuplicateCandidate({
    newBugText: `${title} ${enrichedDescription} ${errorMessage}`,
    existingBugs,
  });
  const duplicateThreshold = 0.78;

  const bug = await Bug.create({
    userId: auth.config.userId,
    reporterName: body.reporterName || auth.config.reporterName,
    reporterEmail: body.reporterEmail || auth.config.reporterEmail,
    title,
    description: enrichedDescription,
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
