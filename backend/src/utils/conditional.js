function evalCondition(cond, answers){
  const { questionKey, operator, value } = cond;
  const actual = answers ? answers[questionKey] : undefined;
  switch(operator){
    case 'equals':
      return actual === value;
    case 'notEquals':
      return actual !== value;
    case 'contains':
      if(actual === undefined || actual === null) return false;
      if(Array.isArray(actual)) return actual.includes(value);
      if(typeof actual === 'string') return actual.includes(String(value));
      return false;
    default:
      return false;
  }
}

function shouldShowQuestion(rules, answersSoFar){
  if(!rules) return true;
  const { logic, conditions } = rules;
  if(!conditions || conditions.length === 0) return true;
  const results = conditions.map(c => { try{ return evalCondition(c, answersSoFar);}catch(e){return false;} });
  if(logic === 'AND') return results.every(Boolean);
  return results.some(Boolean);
}

module.exports = { shouldShowQuestion, evalCondition };
