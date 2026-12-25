/* French Family Travels · Everyone: searchable list of every relative in Eric's Family Tree Maker file. Route #everyone or #everyone-<id>. Data: tree-all.json */
(function(){
const css=`
.ev{display:grid;grid-template-columns:minmax(300px,420px) minmax(0,1fr);height:calc(100vh - 58px - env(safe-area-inset-top,0px));min-height:560px;background:var(--paper);color:var(--ink)}
.evl{border-right:1px solid var(--line);display:flex;flex-direction:column;min-height:0;background:var(--surface)}
.evh{padding:16px 16px 12px;display:flex;flex-direction:column;gap:10px;border-bottom:1px solid var(--line)}
.evh h1{font:400 32px/1 var(--display);margin:0}.evh p{margin:0;font-size:12.5px;color:var(--muted)}
.evh input,.evh select{font:inherit;font-size:16px;padding:9px 12px;border-radius:10px;border:1px solid var(--line);background:var(--paper);color:var(--ink);width:100%;min-width:0}
.evh .two{display:grid;grid-template-columns:1fr 1fr;gap:8px}.evh select{font-size:14px}
.evs{overflow-y:auto;flex:1;min-height:0}
.evr{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:2px 12px;align-items:center;width:100%;text-align:left;padding:9px 16px;border-bottom:1px solid var(--line);min-height:56px}
.evr:hover{background:var(--chip)}.evr[aria-current="true"]{background:color-mix(in srgb,var(--gold) 20%,var(--surface))}
.evr b{display:block;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.evr small{display:block;color:var(--muted);font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.evr .y{font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums;white-space:nowrap}
.evp{width:40px;height:40px;border-radius:50%;object-fit:cover;display:grid;place-items:center;background:var(--chip);color:var(--muted);font-size:13px;font-weight:700;font-style:normal;flex:none}
.evd{overflow-y:auto;padding:28px clamp(18px,4vw,52px) 48px}.evd>div{max-width:760px;display:flex;flex-direction:column;gap:18px}
.evt{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.evt .evp{width:112px;height:112px;font-size:34px}
.evt h2{font:400 clamp(30px,4vw,44px)/1.05 var(--display);margin:0;text-wrap:balance}.evt p{margin:6px 0 0;color:var(--muted);font-size:14.5px}.evt .r{color:var(--ink);font-weight:600}
.evd h3{font:400 20px/1.2 var(--display);margin:6px 0 8px}
.evf{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}
.evf button{display:flex;gap:10px;align-items:center;text-align:left;padding:8px 10px;border:1px solid var(--line);border-radius:12px;background:var(--surface);min-width:0}.evf button:hover{border-color:var(--gold)}
.evf span{min-width:0}.evf b,.evf small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.evf b{font-size:13.5px}.evf small{font-size:12px;color:var(--muted)}
.eve{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:6px 18px;font-size:14px;margin:0}.eve dt{color:var(--muted)}.eve dd{margin:0}
.evd .txt{font-size:14.5px;line-height:1.6;margin:0;white-space:pre-line;max-width:68ch}.evb{display:flex;gap:8px;flex-wrap:wrap}.evb a,.evback{padding:9px 14px;border:1px solid var(--line);border-radius:10px;background:var(--surface);font-size:13.5px;font-weight:600;color:var(--ink);text-decoration:none}
.evback{display:none}.evmore{padding:14px;text-align:center;color:var(--muted);font-size:13px}
@media (max-width:800px){.ev{grid-template-columns:1fr}.evd{display:none}.ev.one .evl{display:none}.ev.one .evd{display:block}.evback{display:inline-block;align-self:flex-start}}`;
let D=null,GEN=null; const S={q:'',f:'all',o:'name',n:150};
const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fold=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const full=p=>[p.g,p.s,p.title].filter(Boolean).join(' ')||'Name not recorded';
const yrs=p=>p.by||p.dy?`${p.by||'?'} – ${p.dy||(p.lv||(p.by&&p.by>1925&&!p.dd)?'':'?')}`:'';
const M={JAN:'Jan',FEB:'Feb',MAR:'Mar',APR:'Apr',MAY:'May',JUN:'Jun',JUL:'Jul',AUG:'Aug',SEP:'Sep',OCT:'Oct',NOV:'Nov',DEC:'Dec'};
const fd=d=>String(d||'').replace(/[A-Z]{3}/g,x=>M[x]||x).replace(/^ABT /,'about ').replace(/^BEF /,'before ').replace(/^AFT /,'after ').replace(/^BET /,'between ').replace(/ AND /,' and ');
const face=(id,c)=>{ const p=D.people[id],u=GEN.faceImg&&GEN.faceImg[id]; return u?`<img class="evp" src="${E(u)}" alt="" loading="lazy">`:`<i class="evp" aria-hidden="true">${E(((p.g||'?')[0]+((p.s||'').replace(/[^A-Za-zÀ-ÿ]/g,'')[0]||'')).toUpperCase())}</i>` };
const near=r=>!/removed|^\d+x|[3-9](rd|th) cousin/i.test(r);
async function load(){ if(D) return; const [a,b]=await Promise.all([fetch('tree-all.json').then(r=>r.json()),fetch('genealogy.json').then(r=>r.json())]); D=a; GEN=b; for(const p of Object.values(D.people)) p.k=fold([p.g,p.s,p.title,(p.aka||[]).join(' '),(p.fams||[]).map(f=>{ const F=D.fams[f]; const o=F&&(F.h===p.id?F.w:F.h); return o&&D.people[o]&&p.sex==='F'?D.people[o].s:'' }).join(' ')].join(' ')) }
function rows(){ const w=fold(S.q).split(/\s+/).filter(Boolean); let l=Object.values(D.people).filter(p=>w.every(x=>p.k.includes(x)));
  if(S.f==='blood') l=l.filter(p=>!/^Married|by marriage|^Spouse/.test(p.r)); if(S.f==='near') l=l.filter(p=>near(p.r)); if(S.f==='anc') l=l.filter(p=>/mother$|father$|parent$|^You/i.test(p.r)&&!/^Married/.test(p.r)); if(S.f==='photo') l=l.filter(p=>GEN.faceImg&&GEN.faceImg[p.id]);
  const nm=(a,b)=>(a.s||'~').replace(/[()]/g,'').localeCompare((b.s||'~').replace(/[()]/g,''))||(a.g||'').localeCompare(b.g||''); return l.sort(S.o==='name'?nm:S.o==='old'?(a,b)=>(a.by||9999)-(b.by||9999)||nm(a,b):(a,b)=>(b.by||0)-(a.by||0)||nm(a,b)) }
function list(R,cur){ const l=rows(),h=R.querySelector('.evs'); R.querySelector('.cnt').textContent=`${l.length.toLocaleString()} of ${Object.keys(D.people).length.toLocaleString()} relatives`;
  h.innerHTML=l.slice(0,S.n).map(p=>`<button class="evr" data-id="${p.id}" aria-current="${p.id===cur}">${face(p.id)}<span><b>${E(full(p))}</b><small>${E(p.r)}</small></span><span class="y">${E(yrs(p))}</span></button>`).join('')+(l.length>S.n?`<div class="evmore">Scroll for more</div>`:l.length?'':'<div class="evmore">No one matches. Try a last name, or choose Everyone.</div>') }
function detail(R,id){ const p=D.people[id],h=R.querySelector('.evd'); if(!p){ h.innerHTML='<div><p class="txt">Choose a name to see their dates, places and family.</p></div>'; return }
  const f=D.fams[(p.famc||[])[0]],g=GEN.people[id]; const grp=(t,ids,x)=>{ ids=ids.filter(i=>i&&D.people[i]); return ids.length?`<section><h3>${t}</h3><div class="evf">${ids.map(i=>`<button data-id="${i}">${face(i)}<span><b>${E(full(D.people[i]))}</b><small>${E([yrs(D.people[i]),x&&x[i]].filter(Boolean).join(' · ')||D.people[i].r)}</small></span></button>`).join('')}</div></section>`:'' };
  const fs=(p.fams||[]).map(x=>D.fams[x]).filter(Boolean),sp=fs.map(F=>F.h===id?F.w:F.h),mx={}; fs.forEach((F,i)=>{ if(sp[i]&&(F.md||F.mp)) mx[sp[i]]='married '+[fd(F.md),F.mp].filter(Boolean).join(', ') });
  const ev=(p.ev||[]).filter(e=>e.d||e.p).sort((a,b)=>(a.y||9999)-(b.y||9999)); const notes=(p.notes||[]).filter(Boolean);
  h.innerHTML=`<div><button class="evback">All relatives</button><header class="evt">${face(id)}<div><h2>${E(full(p))}</h2><p class="r">${E(p.r)}</p><p>${E([yrs(p),p.bp].filter(Boolean).join(' · '))}</p></div></header>
   ${p.c?`<div class="evb"><a href="#tree-${id}">See on the whole tree</a><a href="#family-${id}">Open in Family view</a></div>`:''}
   ${g&&g.bio?`<p class="txt">${E(g.bio)}</p>`:''}${grp('Parents',f?[f.h,f.w]:[])}${grp(sp.length>1?'Marriages':'Married',sp,mx)}${grp('Children',fs.flatMap(F=>F.c))}${grp('Brothers and sisters',f?f.c.filter(c=>c!==id):[])}
   ${ev.length?`<section><h3>Dates and places</h3><dl class="eve">${ev.map(e=>`<dt>${E(e.t)}</dt><dd>${E([fd(e.d),e.p].filter(Boolean).join(' · '))}</dd>`).join('')}</dl></section>`:''}
   ${notes.map(n=>`<section><h3>Notes</h3><p class="txt">${E(n)}</p></section>`).join('')}</div>`; h.scrollTop=0;
  h.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{ location.hash='everyone-'+b.dataset.id }); h.querySelector('.evback').onclick=()=>{ location.hash='everyone' } }
window.familyEveryone=async function(app,id){
  if(!document.getElementById('ev-css')){ const s=document.createElement('style'); s.id='ev-css'; s.textContent=css; document.head.appendChild(s) }
  let R=app.querySelector('.ev'); if(!R){ app.innerHTML='<div class="wrap load">Opening the relatives list…</div>'; try{ await load() }catch(e){ app.innerHTML='<div class="wrap load">The list did not load. Reload the page to try again.</div>'; return } if(!/^#everyone/.test(location.hash)) return;
    app.innerHTML=`<section class="ev"><div class="evl"><div class="evh"><h1>Everyone</h1><p>From Eric's Family Tree Maker file. <span class="cnt" aria-live="polite"></span></p><input type="search" placeholder="Search by name" aria-label="Search relatives by name"><div class="two"><select class="f" aria-label="Show"><option value="all">Everyone</option><option value="near">Close family</option><option value="anc">Direct ancestors</option><option value="blood">Blood relatives</option><option value="photo">With a photo</option></select><select class="o" aria-label="Sort"><option value="name">Last name</option><option value="old">Oldest first</option><option value="new">Youngest first</option></select></div><a href="#tree" style="font-size:13px;color:var(--gold)">Back to the whole tree</a></div><div class="evs"></div></div><div class="evd"></div></section>`; R=app.querySelector('.ev');
    const i=R.querySelector('input'),f=R.querySelector('.f'),o=R.querySelector('.o'),s=R.querySelector('.evs'); i.value=S.q; f.value=S.f; o.value=S.o; const go=()=>{ S.q=i.value; S.f=f.value; S.o=o.value; S.n=150; list(R,R.dataset.cur); s.scrollTop=0 }; i.oninput=f.onchange=o.onchange=go;
    s.onscroll=()=>{ if(s.scrollTop+s.clientHeight>s.scrollHeight-400&&S.n<rows().length){ S.n+=150; list(R,R.dataset.cur) } }; s.onclick=e=>{ const b=e.target.closest('[data-id]'); if(b) location.hash='everyone-'+b.dataset.id } ; list(R,id) }
  R.dataset.cur=id||''; R.classList.toggle('one',!!(id&&D.people[id])); R.querySelectorAll('.evr').forEach(b=>b.setAttribute('aria-current',b.dataset.id===id)); detail(R,id) };
})();
