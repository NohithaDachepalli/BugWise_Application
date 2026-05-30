import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Bug from '@/models/Bug';

function escapeCsv(value) {
  if (value === null || value === undefined) {
    return '';
  }
  const stringValue = String(value);
  if (/[",\n]/.test(stringValue)) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  return stringValue;
}

function toCsv(bugs) {
  const headers = [
    'title',
    'description',
    'errorMessage',
    'language',
    'framework',
    'expectedBehavior',
    'actualBehavior',
    'os',
    'browser',
    'priority',
    'predictedSeverity',
    'category',
    'status',
    'reportedAt',
    'fixedAt',
    'triageTeam',
    'duplicateScore',
    'suspectedFiles',
  ];

  const rows = bugs.map((bug) =>
    headers
      .map((header) => {
        switch (header) {
          case 'reportedAt':
            return escapeCsv(bug.createdAt ? new Date(bug.createdAt).toISOString() : '');
          case 'fixedAt':
            return escapeCsv(bug.fixedAt ? new Date(bug.fixedAt).toISOString() : '');
          case 'triageTeam':
            return escapeCsv(bug.triage?.team || '');
          case 'duplicateScore':
            return escapeCsv(bug.duplicate?.score ?? '');
          case 'suspectedFiles':
            return escapeCsv((bug.suspectedFiles || []).join(' | '));
          default:
            return escapeCsv(bug[header] ?? '');
        }
      })
      .join(',')
  );

  return [headers.join(','), ...rows].join('\n');
}

export async function GET(request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const format = (searchParams.get('format') || 'csv').toLowerCase();

  await connectToDatabase();
  const bugs = await Bug.find({ userId }).sort({ createdAt: -1 }).lean();

  if (format === 'json') {
    return NextResponse.json({ exportedAt: new Date().toISOString(), bugs });
  }

  const csv = toCsv(bugs);
  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename=\"bug-reports.csv\"',
    },
  });
}

