import { connectToDatabase } from '@/lib/mongodb';
import Bug from '@/models/Bug';

export async function getBugsForUser(userId, status) {
  await connectToDatabase();

  const query = { userId };
  if (status && status !== 'All') {
    query.status = status;
  }

  const bugs = await Bug.find(query).sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(bugs));
}

export async function getBugByIdForUser(userId, bugId) {
  await connectToDatabase();
  const bug = await Bug.findOne({ _id: bugId, userId }).lean();
  return bug ? JSON.parse(JSON.stringify(bug)) : null;
}
