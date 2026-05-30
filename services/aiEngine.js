import { analyzeBug } from './aiService.js';
import { extractKeywords } from './textUtils.js';
import { extractSuspectedFiles } from './bugLocalization.js';

const CATEGORY_RULES = [
  { keyword: 'ui', category: 'UI/UX' },
  { keyword: 'frontend', category: 'UI/UX' },
  { keyword: 'css', category: 'UI/UX' },
  { keyword: 'button', category: 'UI/UX' },
  { keyword: 'api', category: 'Backend/API' },
  { keyword: 'server', category: 'Backend/API' },
  { keyword: 'database', category: 'Data/Storage' },
  { keyword: 'mongodb', category: 'Data/Storage' },
  { keyword: 'sql', category: 'Data/Storage' },
  { keyword: 'auth', category: 'Security/Auth' },
  { keyword: 'login', category: 'Security/Auth' },
  { keyword: 'performance', category: 'Performance' },
  { keyword: 'slow', category: 'Performance' },
  { keyword: 'timeout', category: 'Performance' },
  { keyword: 'integration', category: 'Integration' },
  { keyword: 'webhook', category: 'Integration' },
];

const SEVERITY_RULES = [
  { keyword: 'crash', severity: 'High' },
  { keyword: 'data loss', severity: 'High' },
  { keyword: 'security', severity: 'High' },
  { keyword: 'payment', severity: 'High' },
  { keyword: 'critical', severity: 'High' },
  { keyword: 'timeout', severity: 'Medium' },
  { keyword: 'slow', severity: 'Medium' },
  { keyword: 'warning', severity: 'Low' },
  { keyword: 'typo', severity: 'Low' },
];

const TRIAGE_MAP = {
  'UI/UX': 'Frontend',
  'Backend/API': 'Backend',
  'Data/Storage': 'Data',
  'Security/Auth': 'Security',
  Performance: 'Platform',
  Integration: 'Integrations',
  Uncategorized: 'General',
};

function predictCategory(text) {
  const lower = text.toLowerCase();
  for (const rule of CATEGORY_RULES) {
    if (lower.includes(rule.keyword)) {
      return rule.category;
    }
  }
  return 'Uncategorized';
}

function predictSeverity(text) {
  const lower = text.toLowerCase();
  for (const rule of SEVERITY_RULES) {
    if (lower.includes(rule.keyword)) {
      return rule.severity;
    }
  }
  return 'Medium';
}

async function getOpenAIAnalysis(context) {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }

  try {
    const { OpenAI } = await import('openai');
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const response = await client.responses.create({
      model: 'gpt-4.1-mini',
      input: [
        {
          role: 'system',
          content:
            'You are classifying software bugs. Return JSON with category, severity, triageTeam, and keywords. Keep keywords short.',
        },
        {
          role: 'user',
          content: `Bug context:\n${context}`,
        },
      ],
      text: {
        format: {
          type: 'json_schema',
          name: 'bug_analysis',
          schema: {
            type: 'object',
            properties: {
              category: { type: 'string' },
              severity: { type: 'string' },
              triageTeam: { type: 'string' },
              keywords: { type: 'array', items: { type: 'string' } },
            },
            required: ['category', 'severity', 'triageTeam', 'keywords'],
            additionalProperties: false,
          },
        },
      },
    });

    const output = response.output_text ? JSON.parse(response.output_text) : null;

    if (!output?.category || !output?.severity) {
      return null;
    }

    return {
      category: output.category,
      predictedSeverity: output.severity,
      triage: {
        team: output.triageTeam || TRIAGE_MAP[output.category] || 'General',
        reason: 'AI classification based on bug context.',
      },
      aiSignals: {
        keywords: Array.isArray(output.keywords) ? output.keywords : [],
        confidence: 0.7,
        model: 'openai',
      },
    };
  } catch (error) {
    console.error('OpenAI analysis failed:', error.message);
    return null;
  }
}

export async function buildAiInsights({
  title = '',
  description = '',
  errorMessage = '',
  language = '',
  framework = '',
  expectedBehavior = '',
  actualBehavior = '',
  os = '',
  browser = '',
}) {
  const context = [
    title,
    description,
    errorMessage,
    language ? `Language: ${language}` : '',
    framework ? `Framework: ${framework}` : '',
    expectedBehavior ? `Expected: ${expectedBehavior}` : '',
    actualBehavior ? `Actual: ${actualBehavior}` : '',
    os ? `OS: ${os}` : '',
    browser ? `Browser: ${browser}` : '',
  ]
    .filter(Boolean)
    .join('\n');
  const suggestion = await analyzeBug({ title, description, errorMessage });
  const openAIAnalysis = await getOpenAIAnalysis(context);
  const suspectedFiles = extractSuspectedFiles(errorMessage || '');

  if (openAIAnalysis) {
    return {
      ...openAIAnalysis,
      suggestion,
      suspectedFiles,
    };
  }

  const category = predictCategory(context);
  const predictedSeverity = predictSeverity(context);

  return {
    category,
    predictedSeverity,
    triage: {
      team: TRIAGE_MAP[category] || 'General',
      reason: 'Rule-based triage based on detected keywords.',
    },
    aiSignals: {
      keywords: extractKeywords(context),
      confidence: 0.55,
      model: 'rule-based',
    },
    suggestion,
    suspectedFiles,
  };
}
