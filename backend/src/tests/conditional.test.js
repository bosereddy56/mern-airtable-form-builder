const { shouldShowQuestion } = require('../utils/conditional');

test('no rules returns true', ()=>{
  expect(shouldShowQuestion(null, {})).toBe(true);
});

test('AND logic', ()=>{
  const rules = { logic: 'AND', conditions: [ { questionKey: 'role', operator: 'equals', value: 'Engineer' }, { questionKey: 'hasGithub', operator: 'equals', value: true } ] };
  expect(shouldShowQuestion(rules, { role: 'Engineer', hasGithub: true })).toBe(true);
  expect(shouldShowQuestion(rules, { role: 'Designer', hasGithub: true })).toBe(false);
});

test('OR logic with contains', ()=>{
  const rules = { logic: 'OR', conditions: [ { questionKey: 'skills', operator: 'contains', value: 'react' }, { questionKey: 'role', operator: 'equals', value: 'Manager' } ] };
  expect(shouldShowQuestion(rules, { skills: ['vue','react']})).toBe(true);
  expect(shouldShowQuestion(rules, { skills: ['vue'], role: 'Intern'})).toBe(false);
});
