const rules = [
  {
    keyword: "null pointer",
    cause: "Object not initialized",
    fix: "Check object initialization before use",
  },
  {
    keyword: "syntax error",
    cause: "Invalid syntax",
    fix: "Check brackets, semicolons, or keywords",
  },
];

exports.analyzeBug = (text) => {
  const lowerText = text.toLowerCase();

  for (let rule of rules) {
    if (lowerText.includes(rule.keyword)) {
      return {
        cause: rule.cause,
        fix: rule.fix,
      };
    }
  }

  return {
    cause: "Unknown issue",
    fix: "Try debugging step-by-step",
  };
};
