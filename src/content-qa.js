import { uniqueMCQs, uniqueSentences, uniqueWords, uniqueFindWords } from './content.js';

const uniqueCount = (items, getKey) => new Set(items.map(getKey)).size;
const checks = [
  ['MCQ questions', uniqueMCQs.length === 100 && uniqueCount(uniqueMCQs, x => x.q) === 100],
  ['MCQ choices', uniqueMCQs.every(x => x.opts.length === 4 && new Set(x.opts).size === 4 && x.optsMr.length === 4)],
  ['Sentences', uniqueSentences.length === 50 && uniqueCount(uniqueSentences, x => x[0]) === 50],
  ['Vocabulary', uniqueWords.length === 150 && uniqueCount(uniqueWords, x => x[0].toLowerCase()) === 150],
  ['Find Correct Word', uniqueFindWords.length === 50 && uniqueCount(uniqueFindWords, x => x[0]) === 50],
  ['Find option meanings', uniqueFindWords.every(x => Array.isArray(x[5]) && x[5].length === 3 && x[5].every(Boolean))],
];
const failed = checks.filter(([, ok]) => !ok);
if (failed.length) throw new Error('English Daily content QA failed: ' + failed.map(([name]) => name).join(', '));
