import { evaluate, jaccard } from './lab.mjs'
console.table([0,70,85,92,100].map(t => evaluate(t)))
for (const phrase of ['cats chase dogs','dogs pursue cats','birds fly south'])
  console.log(phrase, jaccard('dogs chase cats', phrase))
