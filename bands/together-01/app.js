import {BANDS,DOMAINS,normalizeProfile,compareProfiles} from './engine.js';
import {PAIRS,ROUTES,INVITATIONS,SITUATIONS} from './pairs.js';
import {COPY} from './copy.js';
import {LESSONS} from './lessons.js';

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bandName=id=>BANDS.find(b=>b.id===id)?.name;
const textColor={core:'#6521C9',love:'#B90044',vitality:'#a34c00',abundance:'#08734a'};
function summarize(profile){
 const groups=BANDS.map(b=>({name:b.name,domains:DOMAINS.filter(d=>profile.placements[d.id].band===b.id).map(d=>d.name)})).sort((a,b)=>b.domains.length-a.domains.length);
 const top=groups[0];
 const list=items=>items.length<3?items.join(' and '):items.slice(0,-1).join(', ')+', and '+items.at(-1);
 const shape=top.domains.length===4?`All four domains have ${top.name} as their home band.`:top.domains.length===1?'Each domain has a different home band.':`${list(top.domains)} share ${top.name} as their home band.`;
 const values=Object.values(profile.placements).map(p=>p.hz).filter(hz=>hz!==null);
 return shape+(values.length===4?` Your exact notes span ${Math.min(...values)} to ${Math.max(...values)} Hz.`:'');
}
let demo=false, last=null;
const other=()=>({friend:'Your friend',partner:'Your partner',family:'Your family member',child:'Your child'}[$('relationship').value]);

function renderProfiles(){
 $('profiles').innerHTML=['a','b'].map((p,i)=>`<fieldset><legend><span class="marker ${i?'square':'circle'}" aria-hidden="true"></span><span id="name-${p}">${i?other():'You'}</span></legend><div class="entry-mode"><label for="mode-${p}">Enter</label><select id="mode-${p}"><option value="hz">Hz values</option><option value="band">Band names</option></select></div><div id="fields-${p}"></div></fieldset>`).join('');
 for(const p of ['a','b']){
  renderFields(p);
  $('mode-'+p).addEventListener('change',()=>{renderFields(p);invalidate();});
 }
}
function renderFields(p){
 const mode=$('mode-'+p).value;
 $('fields-'+p).innerHTML=DOMAINS.map(d=>`<div class="input-row"><label style="color:${textColor[d.id]}" for="${p}-${d.id}">${d.name}</label><div class="input-wrap">${mode==='hz'?`<input id="${p}-${d.id}" type="text" inputmode="numeric" autocomplete="off" spellcheck="false" maxlength="8" aria-describedby="error-${p}-${d.id}"><span class="unit">Hz</span>`:`<select id="${p}-${d.id}" aria-describedby="error-${p}-${d.id}"><option value="">Choose a band</option>${BANDS.map(b=>`<option value="${b.id}">${b.name}</option>`).join('')}</select>`}</div><span id="error-${p}-${d.id}" class="error"></span></div>`).join('');
}
function invalidate(){last=null;demo=false;$('results').hidden=true;$('results').innerHTML='';$('form-message').textContent='';}
function readProfile(p){return normalizeProfile({mode:$('mode-'+p).value,values:Object.fromEntries(DOMAINS.map(d=>[d.id,$(`${p}-${d.id}`).value]))});}
function placementHTML(p){return `<div class="hz">${p.hz===null?'Band name supplied':`${p.hz} Hz`}</div><div class="band-name">${p.bandName}</div>${p.next?`<div class="nuance">With ${bandName(p.next)} nuance</div>`:''}`;}
function ruler(row){
 if(row.distance===null)return `<p class="small">Exact positions and next-band nuances need the frequencies. A band name alone does not tell us where someone sits inside it.</p>`;
 return `<div class="ruler" aria-label="${esc(`You: ${row.a.hz} Hz. ${other()}: ${row.b.hz} Hz. ${row.distance} Hz apart.`)}"><div class="ruler-ends"><span>250 Hz</span><span>950 Hz</span></div><div class="ruler-track" aria-hidden="true"><span class="ruler-dot" style="left:${row.a.percent}%"></span><span class="ruler-dot b" style="left:${row.b.percent}%"></span></div><div class="ruler-labels"><span>Root</span><span>Solar Plexus</span><span>Throat</span><span>Crown</span></div></div><p class="small">${row.distance} Hz apart. This is a difference in frequency, not a measure of how well you fit.</p>`;
}
function canonical(p,d,label){
 const cell=COPY[d.name][p.bandName];
 return `<details><summary>${label}: your ${d.name} reading</summary>${cell.body.map(t=>`<p>${esc(t)}</p>`).join('')}${p.next&&cell.next_band_line?`<p>${esc(cell.next_band_line.replace('{hz}',p.hz))}</p>`:''}${p.hz!==null?`<p class="small">${p.hz} Hz · ${esc(p.position)}. ${p.next?`${p.bandName} remains the home band. The closer the value is to the upper boundary, the more of ${bandName(p.next)} comes alongside it.`:''}</p>`:''}</details>`;
}
function card(row){
 const d=DOMAINS.find(d=>d.id===row.domain), pair=PAIRS[row.pairKey],child=$('relationship').value==='child';
 const prompts=`You: ${INVITATIONS[row.a.band]}\n${other()}: ${INVITATIONS[row.b.band]}`;
 return `<article class="reading" id="reading-${d.id}" tabindex="-1"><span class="domain" style="color:${textColor[d.id]}">${d.name}</span><h3>${pair.title}</h3><p class="question">${d.question}</p><p>You: <strong>${row.a.bandName}</strong>, through ${ROUTES[row.a.band]}.<br>${other()}: <strong>${row.b.bandName}</strong>, through ${ROUTES[row.b.band]}.</p>${ruler(row)}<h4>A strength to explore</h4><p>${pair.strength}</p><h4>Where a misunderstanding might begin</h4><p>${pair.friction}</p><h4>Choose a real moment</h4><p>${SITUATIONS[d.id][$('relationship').value]}</p><h4>${child?'Offer a choice':'Ask each other'}</h4><blockquote>${child?'“Would you like quiet, company, words, or a little help seeing what happened? You can choose something else too.”':esc(pair.question)}</blockquote><h4>${child?'Try this as the adult':'Try this together'}</h4><p>${child?'Offer the options gently, without announcing what their band says they need. Follow their choice. If they do not want to talk, agree on a later moment that suits their age and the situation. Notice what actually helps them.':pair.practice}</p><details><summary>Give each person their own invitation</summary><p><strong>For you:</strong> ${INVITATIONS[row.a.band]}</p><p><strong>For ${other().toLowerCase()}:</strong> ${INVITATIONS[row.b.band]}</p><p>Either person can choose another way. Ask what helped rather than assuming the invitation worked.</p></details>${canonical(row.a,d,'You')}${canonical(row.b,d,other())}<button class="quiet copy-conversation" data-domain="${d.id}">Copy this conversation</button><span class="small copy-result" role="status"></span></article>`;
}
function generate(focus=true){
 const a=readProfile('a'),b=readProfile('b');let first=null;
 for(const [p,profile] of [['a',a],['b',b]]) for(const d of DOMAINS){const error=profile.errors[d.id];$(`error-${p}-${d.id}`).textContent=error||'';$(`${p}-${d.id}`).setAttribute('aria-invalid',error?'true':'false');if(error&&!first)first=$(`${p}-${d.id}`);}
 if(first){invalidate();$('form-message').textContent='Check the marked fields so both readings use the information you intended.';first.focus();return;}
 last={a,b};const rows=compareProfiles(a,b), child=$('relationship').value==='child';
 $('results').innerHTML=`<div class="results-heading"><div><h2>Four questions. Both of you.</h2><p>${demo?'A fictional example, for exploring the tool. ':''}Read one domain at a time. Start with a situation you both recognize, then ask what fits and what does not.</p></div><button class="secondary" id="swap">Swap the two readings</button></div>${child?'<div class="comparison-context"><strong>Let your child tell you who they are.</strong> Use these readings to widen the choices you offer. Their words, comfort and changing needs matter more than an interpretation. The exercises below are written for you as the adult.</div>':''}<div class="result-legend"><span><i class="marker circle" aria-hidden="true"></i>You</span><span><i class="marker square" aria-hidden="true"></i>${other()}</span></div><div class="matrix" role="table" aria-label="Your bands side by side"><div class="matrix-head" role="row"><span role="columnheader">Part of life</span><span role="columnheader">You</span><span role="columnheader">${other()}</span><span role="columnheader">Explore</span></div>${rows.map(row=>{const d=DOMAINS.find(d=>d.id===row.domain);return `<div class="matrix-row" role="row"><div role="rowheader"><span class="domain" style="color:${textColor[d.id]}">${d.name}</span><p class="question">${d.question}</p></div><div role="cell">${placementHTML(row.a)}</div><div role="cell">${placementHTML(row.b)}</div><div role="cell"><button data-read="${d.id}">${row.sameBand?'Shared home band':'Two different routes'} ↗</button></div></div>`}).join('')}<div class="chord-summary"><p><strong>Your four together</strong><br>${summarize(a)}</p><p><strong>${other()}’s four together</strong><br>${summarize(b)}</p></div></div><p class="small" style="margin-top:18px">Every band is a complete way of knowing. These counts describe where the four values fall. Everyone can use all four ways.</p><div class="readings">${rows.map(card).join('')}</div><p class="small" style="margin-top:24px">Finish with one question: “What did I understand about you that I had been guessing before?”</p>`;
 $('results').hidden=false;
 $('swap').hidden=child;
 $('swap').addEventListener('click',swap);
 document.querySelectorAll('[data-read]').forEach(button=>button.addEventListener('click',()=>{$('reading-'+button.dataset.read).focus();$('reading-'+button.dataset.read).scrollIntoView({behavior:'smooth',block:'start'});}));
 document.querySelectorAll('.copy-conversation').forEach(button=>button.addEventListener('click',()=>{
  const row=rows.find(r=>r.domain===button.dataset.domain),d=DOMAINS.find(d=>d.id===row.domain),pair=PAIRS[row.pairKey];
  const text=child?`${d.name}: ${SITUATIONS[d.id].child}\nOffer a choice: quiet, company, words, or help seeing what happened. Follow your child's choice and notice what helps.`:`${d.name}: ${SITUATIONS[d.id][$('relationship').value]}\n${pair.question}\nTry: ${pair.practice}\nAfterwards: What helped, and what did not fit?`;
  copy(text,button.nextElementSibling);
 }));
 if(focus){$('results').focus();$('results').scrollIntoView({behavior:'smooth',block:'start'});}
}
function swap(){if($('relationship').value==='child')return;const av=DOMAINS.map(d=>$('a-'+d.id).value),bv=DOMAINS.map(d=>$('b-'+d.id).value),am=$('mode-a').value,bm=$('mode-b').value;$('mode-a').value=bm;$('mode-b').value=am;renderFields('a');renderFields('b');DOMAINS.forEach((d,i)=>{$('a-'+d.id).value=bv[i];$('b-'+d.id).value=av[i]});generate();}
async function copy(text,status){try{await navigator.clipboard.writeText(text);status.textContent='Copied. You choose where to share it.';}catch{status.textContent='Copy is unavailable in this browser. Select the text above and copy it.';}}
function clear(){renderProfiles();$('relationship').value='friend';$('name-b').textContent=other();invalidate();$('form-message').textContent='';$('copy-status').textContent='';}
function showLesson(index,focus=false){
 const lesson=LESSONS[index];
 $('chapter-links').innerHTML=LESSONS.map((l,i)=>`<button type="button" data-lesson="${i}" aria-pressed="${i===index}" aria-controls="lesson"><span class="num">0${i+1}</span>${l.short}</button>`).join('');
 $('lesson').innerHTML=`<div class="lesson-title"><h2>${lesson.title}</h2><p>${lesson.deck}</p><a class="text-link" href="#compare">Try it with your bands ↗</a></div><div class="lesson-body">${lesson.body}<div class="lesson-next">${index>0?`<button class="secondary" data-next="${index-1}">← Previous guide</button>`:''}${index<LESSONS.length-1?`<button class="secondary" data-next="${index+1}">Next: ${LESSONS[index+1].short} →</button>`:'<a class="button" href="#compare">Compare your bands ↗</a>'}</div></div>`;
 document.querySelectorAll('[data-lesson]').forEach(b=>b.addEventListener('click',()=>{location.hash=`guide-${Number(b.dataset.lesson)+1}`;}));
 document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>{location.hash=`guide-${Number(b.dataset.next)+1}`;}));
 if(focus){$('lesson').focus();$('lesson').scrollIntoView({behavior:'smooth',block:'start'});}
}
function routeLesson(){const match=location.hash.match(/^#guide-([1-5])$/);if(match)showLesson(Number(match[1])-1,true);}
renderProfiles();showLesson(0);routeLesson();
window.addEventListener('hashchange',routeLesson);
$('band-form').addEventListener('submit',e=>{e.preventDefault();generate();});
$('profiles').addEventListener('input',invalidate);
$('relationship').addEventListener('change',()=>{$('name-b').textContent=other();if(last)generate(false);});
$('example').addEventListener('click',()=>{for(const p of ['a','b']){$('mode-'+p).value='hz';renderFields(p);}const values={a:[529,350,599,810],b:[556,650,720,465]};for(const p of ['a','b'])DOMAINS.forEach((d,i)=>{$(`${p}-${d.id}`).value=values[p][i]});demo=true;generate();});
$('clear').addEventListener('click',()=>{clear();$('a-core').focus();});
$('copy-invite').addEventListener('click',()=>copy($('invite-text').textContent,$('copy-status')));
window.addEventListener('pageshow',e=>{if(e.persisted)clear();});
window.addEventListener('pagehide',clear);
