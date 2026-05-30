import TfIdf from 'natural/lib/natural/tfidf/tfidf';
import { normalizeText } from './textUtils.js';

function cosineSimilarity(vecA, vecB) {
  const terms = new Set([...Object.keys(vecA), ...Object.keys(vecB)]);
  let dot = 0;
  let magA = 0;
  let magB = 0;

  for (const term of terms) {
    const a = vecA[term] || 0;
    const b = vecB[term] || 0;
    dot += a * b;
    magA += a * a;
    magB += b * b;
  }

  if (!magA || !magB) {
    return 0;
  }

  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

function buildVector(tfidf, index) {
  const terms = tfidf.listTerms(index);
  const vector = {};

  for (const term of terms) {
    vector[term.term] = term.tfidf;
  }

  return vector;
}

export function findDuplicateCandidate({ newBugText, existingBugs }) {
  if (!existingBugs?.length) {
    return null;
  }

  const tfidf = new TfIdf();
  const documents = existingBugs.map((bug) =>
    normalizeText(`${bug.title} ${bug.description} ${bug.errorMessage || ''}`)
  );

  documents.push(normalizeText(newBugText));
  documents.forEach((doc) => tfidf.addDocument(doc));

  const newVector = buildVector(tfidf, documents.length - 1);

  let best = null;
  let bestScore = 0;

  for (let i = 0; i < existingBugs.length; i += 1) {
    const score = cosineSimilarity(newVector, buildVector(tfidf, i));
    if (score > bestScore) {
      bestScore = score;
      best = existingBugs[i];
    }
  }

  if (!best) {
    return null;
  }

  return {
    bug: best,
    score: Number(bestScore.toFixed(3)),
  };
}
