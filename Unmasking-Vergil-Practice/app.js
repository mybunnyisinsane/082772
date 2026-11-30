let current=0,chunkIndex=0,q=0,tries=0;
const $=s=>document.querySelector(s);

function passageNav(){
  const box=$('#passageButtons');
  box.innerHTML=VERGIL_PASSAGES.map((p,i)=>`<button class="passage-link" data-i="${i}" aria-current="${i===current}">${p.cite}<small>${p.label}</small></button>`).join('');
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>loadPassage(+b.dataset.i));
}

function chunkNav(){
  const p=VERGIL_PASSAGES[current],box=$('#chunkButtons');
  box.innerHTML=p.chunks.map((c,i)=>`<button class="chunk-link" data-i="${i}" aria-current="${i===chunkIndex}">${c.cite}</button>`).join('');
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>loadChunk(+b.dataset.i));
}

function loadPassage(i){
  current=i;chunkIndex=0;
  passageNav();
  loadChunk(0);
}

function loadChunk(i){
  chunkIndex=i;q=0;tries=0;
  const p=VERGIL_PASSAGES[current],c=p.chunks[i];
  chunkNav();
  $('#citation').textContent=`${c.cite} · ${p.status}`;
  $('#title').textContent=p.title;
  const bookOne=(p.cite.startsWith('Aeneid 1.')||Boolean(p.source));
  $('#instruction').textContent=bookOne
    ? 'Clear each difficult expression, identify its transformation, and only then read the whole sense unit.'
    : 'Follow one complete idea: notice the Latin, rebuild the ordinary meaning, and only then name the transformation.';
  const pathLabels=bookOne?['1 Unmask','2 Classify','3 Read whole']:['1 Notice','2 Rebuild','3 Name it'];
  document.querySelectorAll('#learningPath span').forEach((s,n)=>s.textContent=pathLabels[n]);
  const firstLine=Number(p.cite.match(/Aeneid \d+\.(\d+)/)[1]);
  $('#passage').innerHTML=p.source && !c.lines.length ? `<a href="${p.source}" target="_blank" rel="noopener noreferrer">Open Aeneid Clean Copy</a> — read lines ${c.cite} alongside these questions.` : c.lines.map(n=>`<span class="line"><span class="line-number">${firstLine+n}</span><span>${p.lines[n]}</span></span>`).join('');
  render();
}

function render(){
  const p=VERGIL_PASSAGES[current],c=p.chunks[chunkIndex],questions=c.questions;
  $('#bar').style.width=(q/questions.length*100)+'%';
  if(q===questions.length){
    $('#bar').style.width='100%';
    $('#question').innerHTML=`<div class="summary"><h3>Section complete</h3><p>You completed ${questions.length} questions on ${c.cite}.</p><button class="action" id="again">Practice this section again</button></div>`;
    $('#again').onclick=()=>loadChunk(chunkIndex);
    return;
  }
  const x=questions[q],stage=x.stage||1,bookOne=(p.cite.startsWith('Aeneid 1.')||Boolean(p.source));
  const stageNames=bookOne
    ? {1:'Unmask the obstacle',2:'Classify the transformation',3:'Read the whole idea'}
    : {1:'Notice and unmask',2:'Rebuild the idea',3:'Name the transformation'};
  // Rotate the displayed choices so the correct response is not predictably
  // the first option. Each radio button retains its original choice index,
  // so feedback and answer checking remain tied to the authored answer.
  const offset=(current+chunkIndex+q)%x.choices.length;
  const displayedChoices=x.choices.map((text,index)=>({text,index})).slice(offset)
    .concat(x.choices.map((text,index)=>({text,index})).slice(0,offset));
  const priorPrompts=[];
  if(bookOne&&stage===2){
    for(let i=q-1;i>=0&&(questions[i].stage||1)===1;i--)priorPrompts.unshift(questions[i].prompt);
  }
  const latinReference=priorPrompts.length
    ? `<div class="question-reference"><strong>${priorPrompts.length>1?'Expressions':'Expression'} from the previous step</strong>${priorPrompts.map(prompt=>`<span>${prompt}</span>`).join('')}</div>`
    : '';
  document.querySelectorAll('#learningPath span').forEach(s=>s.classList.toggle('active',+s.dataset.stage===stage));
  $('#question').innerHTML=`<div class="kind">Step ${stage}: ${stageNames[stage]} · ${x.type} · Question ${q+1} of ${questions.length}</div>${latinReference}<fieldset><legend>${x.prompt}</legend>${displayedChoices.map((choice,i)=>`<label class="choice"><input type="radio" name="answer" value="${choice.index}"> <strong>${String.fromCharCode(65+i)}.</strong> ${choice.text}</label>`).join('')}</fieldset><button class="action" id="check">Check my thinking</button><button class="hint" id="hint">Show one clue</button><div id="feedback" aria-live="polite"></div>`;
  $('#hint').onclick=()=>show(x.hint,'try');
  $('#check').onclick=()=>{
    const a=$('input[name=answer]:checked');
    if(!a)return show('Choose an answer first.','try');
    if(+a.value===x.answer){
      show('<strong>Yes.</strong> '+x.feedback,'good');
      $('#check').textContent='Next question';
      $('#check').onclick=()=>{q++;tries=0;render();};
    }else{
      tries++;
      show(tries>1?x.hint:'Not yet. Use the table, identify the form, and recover the ordinary idea.','try');
    }
  };
}

function show(t,c){const f=$('#feedback');f.className='feedback '+c;f.innerHTML=t;}
loadPassage(0);
