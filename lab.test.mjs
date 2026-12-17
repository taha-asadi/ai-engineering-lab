import {test} from 'node:test'
import assert from 'node:assert/strict'
import {evaluate,jaccard} from './lab.mjs'
test('raising the cutoff can reduce selective accuracy',()=>{
  assert.equal(evaluate(70).accuracy,4/5)
  assert.equal(evaluate(85).accuracy,2/3)
})
test('a confident error survives a cutoff equal to its score',()=>{
  assert.equal(evaluate(91).errors,1)
  assert.equal(evaluate(92).errors,0)
  assert.equal(evaluate(92).coverage,0.25)
})
test('never report perfect accuracy on an empty selection',()=>{
  assert.equal(evaluate(100).accuracy,null)
  assert.equal(evaluate(0,[]).coverage,null)
  assert.throws(()=>evaluate(NaN),RangeError)
})
test('word overlap ignores order, case and repetitions',()=>{
  assert.equal(jaccard('cats chase dogs','Dogs chase cats cats!'),1)
  assert.equal(jaccard('dogs chase cats','dogs pursue cats'),0.5)
  assert.equal(jaccard('',''),null)
  assert.equal(jaccard('café','CAFÉ'),1)
})
