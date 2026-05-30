const rules = [
  {
    keyword: 'null pointer',
    cause: 'An object is being accessed before it is initialized or returned safely.',
    fix: 'Check object initialization, add null guards, and validate the payload before reading nested fields.',
  },
  {
    keyword: 'undefined',
    cause: 'A value is missing at runtime and a property or method is being used too early.',
    fix: 'Trace where the variable should be assigned, then add guards or default values before use.',
  },
  {
    keyword: 'syntax error',
    cause: 'The parser found invalid code structure.',
    fix: 'Check for missing brackets, commas, semicolons, or malformed keywords around the reported line.',
  },
  {
    keyword: 'timeout',
    cause: 'A request or async operation is exceeding the allowed execution window.',
    fix: 'Inspect slow network calls, increase timeouts carefully, and add retries or loading fallbacks.',
  },
  {
    keyword: 'authentication',
    cause: 'The request is missing valid identity or session context.',
    fix: 'Verify auth tokens, protected routes, and whether the user session is available on the server.',
  },
  {
    keyword: 'database',
    cause: 'The app may not be reaching the database or the query shape does not match the schema.',
    fix: 'Confirm database connection values, inspect the failing query, and validate schema fields.',
  },
];

async function getOpenAISuggestion(context) {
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
          content: 'You analyze software bug reports. Return JSON with keys cause and fix. Keep each value under 40 words.',
        },
        {
          role: 'user',
          content: `Bug context:\n${context}`,
        },
      ],
      text: {
        format: {
          type: 'json_schema',
          name: 'bug_suggestion',
          schema: {
            type: 'object',
            properties: {
              cause: { type: 'string' },
              fix: { type: 'string' },
            },
            required: ['cause', 'fix'],
            additionalProperties: false,
          },
        },
      },
    });

    const output = response.output_text ? JSON.parse(response.output_text) : null;

    if (!output?.cause || !output?.fix) {
      return null;
    }

    return {
      cause: output.cause,
      fix: output.fix,
      source: 'openai',
    };
  } catch (error) {
    console.error('OpenAI suggestion failed:', error.message);
    return null;
  }
}

function getRuleBasedSuggestion(text) {
  const lowerText = text.toLowerCase();

  for (const rule of rules) {
    if (lowerText.includes(rule.keyword)) {
      return {
        cause: rule.cause,
        fix: rule.fix,
        source: 'rule-based',
      };
    }
  }

  return {
    cause: 'The issue does not match a known rule directly and may need log inspection.',
    fix: 'Reproduce the bug locally, inspect stack traces, and verify the failing component inputs step-by-step.',
    source: 'rule-based',
  };
}

export async function analyzeBug({ title = '', description = '', errorMessage = '' }) {
  const context = [title, description, errorMessage].filter(Boolean).join('\n');
  const ruleSuggestion = getRuleBasedSuggestion(context);
  const openAISuggestion = await getOpenAISuggestion(context);

  return openAISuggestion || ruleSuggestion;
}
