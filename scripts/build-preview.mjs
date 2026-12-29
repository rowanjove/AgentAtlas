import { compileContentDirectory, validateContentBundle } from '../packages/content/dist/index.js';
import { runSimulation, SUPPORTED_LAB_IDS } from '../packages/simulator/dist/index.js';
import { resolve } from 'node:path';
import { mkdirSync, copyFileSync, writeFileSync } from 'node:fs';

const content = compileContentDirectory(resolve('content'));
if (!validateContentBundle(content).valid) throw new Error('Invalid content');
const nodes = content.nodes.map(({id,title,summary,requires,related,labIds}) =>
  ({id,title,summary,requires,related,labIds}));
const labs = SUPPORTED_LAB_IDS.map(id => {
  const { title } = content.labs.find(lab => lab.id === id);
  const { steps } = runSimulation(id, {seed:42});
  if (!steps.length || steps.some(step => !step.simulated)) throw new Error(id);
  return {id,title,steps:steps.map(({title,detail}) => ({title,detail}))};
});
mkdirSync('dist/preview', { recursive:true });
for (const f of ['index.html','preview.js']) copyFileSync('preview/'+f,'dist/preview/'+f);
writeFileSync('dist/preview/content.json',JSON.stringify({nodes,labs}));
console.log(nodes.length, 'nodes,', labs.length, 'simulations');
