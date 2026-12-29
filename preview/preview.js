'use strict';
const el = id => document.getElementById(id);
function start({nodes,labs}) {
  const byId = new Map(nodes.map(node=>[node.id,node]));
  for (const [id,list] of [['topic',nodes],['lab',labs]]) {
    for (const item of list) el(id).add(new Option(item.title,item.id));
  }
  el('intro').textContent = nodes.length+' 个主题 · '+labs.length+' 个实验。沿先修和后续关系切换主题，或直接选择实验。';
  let index=0;
  function showStep(at) {
    const steps = labs.find(lab=>lab.id===el('lab').value).steps;
    index = Math.max(0,Math.min(at,steps.length-1));
    el('count').textContent = '仿真步骤 '+(index+1)+' / '+steps.length;
    el('progress').max = steps.length;
    el('progress').value = index+1;
    el('step').textContent = steps[index].title;
    el('detail').textContent = steps[index].detail;
    el('prev').disabled = index===0;
    el('next').disabled = index===steps.length-1;
  }
  function visit(id) {
    const node = byId.get(id);
    el('topic').value=id;
    el('name').textContent=node.title;
    el('summary').textContent=node.summary;
    el('links').replaceChildren();
    const following=nodes.filter(item=>item.requires.includes(id)).map(item=>item.id);
    for (const [label,ids] of [['先修主题',node.requires],['后续主题',following],['相关主题',node.related]]) {
      const section=document.createElement('div');
      section.className='links';
      const title=document.createElement('small');
      title.textContent=label;
      section.append(title,document.createElement('br'));
      for(const key of new Set(ids)) {
        if(!byId.has(key))continue;
        const button=document.createElement('button');
        button.textContent=byId.get(key).title;
        button.onclick=()=>visit(key);
        section.append(button);
      }
      if(section.querySelector('button'))el('links').append(section);
    }
    const match=node.labIds.find(key=>labs.some(item=>item.id===key));
    if(match) { el('lab').value=match; showStep(0); }
    else el('links').append('当前主题没有对应实验，可独立选择回放。');
  }
  el('topic').onchange=()=>visit(el('topic').value);
  el('lab').onchange=el('reset').onclick=()=>showStep(0);
  el('prev').onclick=()=>showStep(index-1);
  el('next').onclick=()=>showStep(index+1);
  visit(byId.has('agent.loop')?'agent.loop':nodes[0].id);
  showStep(0);
  el('panels').hidden=false;
}
fetch('./content.json').then(r=>r.json()).then(start).catch(()=>{
  el('intro').textContent='预览加载失败，请刷新后重试。';
  el('panels').style.display='none';
});
