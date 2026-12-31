/* Base: utilidades, dados na nuvem, cálculos e formulários */
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const p2=n=>String(n).padStart(2,'0'),ymd=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()),D=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c||1)};
const hoje=()=>ymd(new Date()),mais=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return ymd(d)},dif=(a,b)=>Math.round((D(b)-D(a))/864e5);
const R=n=>(Math.round((+n||0)*100)/100||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}),N=(n,c=1)=>(+n||0).toLocaleString('pt-BR',{maximumFractionDigits:c});
const num=s=>{s=String(s??'').replace(/[^\d.,-]/g,'');if(!s)return null;if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');const n=parseFloat(s);return isFinite(n)?n:null};
const dt=s=>s?s.slice(8)+'/'+s.slice(5,7)+'/'+s.slice(0,4):'',dc=s=>s.slice(8)+'/'+s.slice(5,7)+(s.slice(0,4)!==hoje().slice(0,4)?'/'+s.slice(0,4):'');
const MES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'],DS=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'],DL=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
const mAt=()=>hoje().slice(0,7),mm=(m,n)=>{const d=D(m+'-01');d.setMonth(d.getMonth()+n);return ymd(d).slice(0,7)},mdif=(a,b)=>(b.slice(0,4)-a.slice(0,4))*12+(b.slice(5,7)-a.slice(5,7)),mn=m=>MES[m.slice(5)-1]+' de '+m.slice(0,4),ult=m=>new Date(+m.slice(0,4),+m.slice(5,7),0).getDate();
const seg=s=>mais(s,-((D(s).getDay()+6)%7)),pl=(n,a,b)=>`${N(n)} ${n===1?a:b}`,som=(a,f=x=>x)=>a.reduce((s,x)=>s+f(x),0);
const quando=s=>{const n=dif(hoje(),s);return n<0?`<b style="color:var(--rosd)">atrasado, ${dc(s)}</b>`:n===0?'<b>hoje</b>':n===1?'amanhã':n<7?`${DS[D(s).getDay()].toLowerCase()}, ${dc(s)}`:dc(s)};
const IC={compras:'M3 4h3l2.500 11h10L21 7H7M9.500 19.500v.500M17 19.500v.500',filmes:'M4 5h16v14H4zM4 9h16M8 5v4M16 5v4M10 12l4 2-4 2z',notas:'M6 3h9l4 4v14H6zM9 11h7M9 15h7',livros:'M7 3h11v18H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM5 18a2 2 0 0 1 2-2h11M9 7h5',inicio:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',metas:'M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M12 12l8-8M17 4v3h3',desejos:'M12 20S4 15 4 9a4 4 0 0 1 8-1.500A4 4 0 0 1 20 9c0 6-8 11-8 11z',faculdade:'M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2v14',saude:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z',dinheiro:'M3 8h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 8l12-4v4M16.500 14h1',calendario:'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',ajustes:'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',pc:'M4 5h16v11H4zM9 20h6M12 16v4M12 7.500v5M9.800 10.500l2.200 2.200 2.200-2.200',mais:'M12 5v14M5 12h14',sol:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19',ok:'M5 12.500l4.500 4.500L19 7.500',menu:'M4 7h16M4 12h16M4 17h16',treino:'M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10',prato:'M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-3 3-3 8 0 10v8',entrada:'M12 4v13M6 11l6 6 6-6M5 21h14',lua:'M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
const ring=(p,z=76,c='var(--c,var(--a))',t)=>{const r=z/2-5,L=2*Math.PI*r;return`<span class="rng" style="width:${z}px;height:${z}px"><svg width="${z}" height="${z}" aria-hidden="true"><g fill="none" stroke-width="7" transform="rotate(-90 ${z/2} ${z/2})"><circle cx="${z/2}" cy="${z/2}" r="${r}" stroke="var(--trk)"/>${p>0?`<circle cx="${z/2}" cy="${z/2}" r="${r}" stroke="${c}" stroke-linecap="round" stroke-dasharray="${L*Math.min(1,p/100)} ${L}"/>`:''}</g></svg><b>${t??Math.round(p)+'%'}</b></span>`};
const bar=(p,c='')=>`<div class="bar ${c}"><i style="width:${Math.max(0,Math.min(100,p))}%"></i></div>`;
const bt=(n,t,x='',c='b2')=>`<button class="${c}" data-a="form" data-n="${n}" ${x}>${t}</button>`,ac=(a,t,x='',c='b2')=>`<button class="${c}" data-a="${a}" ${x}>${t}</button>`;
const vaz=(t,b='')=>`<div class="vaz"><p>${t}</p>${b&&`<div class="lin">${b}</div>`}</div>`,cab=(t,b='',s='')=>`<div class="lin sp cab"><div><h1>${t}</h1>${s&&`<p class="m" style="margin-top:6px">${s}</p>`}</div><div class="lin">${b}</div></div>`;
const chk=(on,a,x,l)=>`<button class="ck" aria-pressed="${!!on}" aria-label="${esc(l)}" data-a="${a}" ${x}>${ic('ok')}</button>`;
const fil=(k,ops,v)=>`<div class="fil">${ops.map(o=>{const[a,b]=Array.isArray(o)?o:[o,o];return`<button data-a="ui" data-k="${k}" data-v="${esc(a)}" id="fi${k}${esc(a)}" aria-pressed="${a===v}">${esc(b)}</button>`}).join('')}</div>`;
const sele=(k,ops,v,l)=>`<select data-c="${k}" id="se${k}" aria-label="${l}" style="width:auto;max-width:100%">${ops.map(o=>{const[a,b]=Array.isArray(o)?o:[o,o];return`<option value="${esc(a)}" ${a===v?'selected':''}>${esc(b)}</option>`}).join('')}</select>`;
const navm=(k,m)=>`<div class="lin">${ac('ui','‹',`data-k="${k}" data-v="${mm(m,-1)}" id="n1${k}" aria-label="Mês anterior"`)}<input type="month" data-c="${k}" id="n2${k}" value="${m}" aria-label="Escolher mês" style="width:auto">${ac('ui','›',`data-k="${k}" data-v="${mm(m,1)}" id="n3${k}" aria-label="Próximo mês"`)}</div>`;

/* estado e gravação */
/* tudo é guardado no espaço particular de quem entrou */
const COLS=['metas','desejos','filmes','notas','dias','habs','lanc','contas','tarefas','poup','aportes','eventos','reviews','cfg','casa','compras'],S={},ok=new Set();COLS.forEach(c=>S[c]=new Map());
let ui={mes:'',cm:'',cd:'',rm:'',mf:'Todas',ma:'',mo:'prazo',df:'Todos',ff:'Todos',ft:'',fo:'data',hv:'dia',hq:'',lv:'lista',np:'',da:'',dp:'',dt:'mes',cv:'mes',cmp:'',gc:'',xb:'',xc:'',busca:''},db=null,uid=null,assets=null,downs=null,frm=null,nota=null;
const all=c=>[...S[c]].map(([id,v])=>({id,...v})),pronto=()=>COLS.every(c=>ok.has(c)),nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const cfg=()=>({nome:'Suyanne',ano:2027,poupMes:null,limite:null,saldo:0,acento:'lavanda',modo:'claro',cats:{},...S.cfg.get('app')}),setCfg=x=>put('cfg','app',{...S.cfg.get('app'),...x});
const pend=new Map(),busy=new Map(),falha=new Map(),cam=c=>`data/users/${uid}/lists/${c}`,ref=(c,id)=>db.doc(`${cam(c)}/${id}`);
async function flush(k){if(busy.has(k))return;const i=k.indexOf('/'),c=k.slice(0,i),id=k.slice(i+1);
  while(pend.has(k)){const v=pend.get(k);pend.delete(k);busy.set(k,v);
    try{v===null?await ref(c,id).delete():await ref(c,id).set(v);falha.delete(k)}
    catch(e){if(!pend.has(k))falha.set(k,v);toast(e?.code==='quota_exceeded'?'O espaço do app encheu. Apague algo e tente de novo.':'Não consegui salvar.','Tentar de novo',()=>{for(const[x,y]of[...falha]){falha.delete(x);if(!pend.has(x))pend.set(x,y);flush(x)}})}
    busy.delete(k)}
  if(nota&&k==='notas/'+nota.id)$('nst').textContent=falha.has(k)?'Não salvou':'Salvo'}
function put(c,id,v){if(v)v=JSON.parse(JSON.stringify(v));v===null?S[c].delete(id):S[c].set(id,v);pend.set(c+'/'+id,v);falha.delete(c+'/'+id);flush(c+'/'+id);draw()}
const upd=(c,id,x)=>{const o=S[c].get(id);if(o)put(c,id,{...o,...x})};
let tt;function toast(m,b,f){const t=$('toast');clearTimeout(tt);const fim=()=>{try{t.hidePopover()}catch{}t.hidden=true};fim();t.textContent=m;t.hidden=false;if(b){const x=document.createElement('button');x.textContent=b;x.onclick=()=>{fim();f()};t.append(x)}try{t.showPopover()}catch{}tt=setTimeout(fim,b?9000:4000)}
let cfn=null;function confirma(t,p,f,b='Apagar'){cfn=f;$('cft').textContent=t;$('cfp').textContent=p;$('cfok').textContent=b;$('cf').showModal()}
/* apaga com confirmação; o que tem arquivo ou foto sai de vez, o resto pode ser desfeito */
function apaga(t,itens,depois){const bk=itens.map(([c,id])=>[c,id,S[c].get(id)]).filter(b=>b[2]),fs=bk.flatMap(b=>[b[2].asset,b[2].img].filter(Boolean));
  confirma(t,(bk.length>1?`Isso apaga também ${pl(bk.length-1,'item ligado a ele','itens ligados a ele')}. `:'')+(fs.length?'Os arquivos não podem ser recuperados.':'Você ainda pode desfazer logo em seguida.'),async()=>{
    try{for(const f of fs)await assets.delete(f)}catch{return toast('Não consegui apagar o arquivo. Tente de novo.')}
    depois?.();bk.forEach(([c,id])=>put(c,id,null));fs.length?toast('Apagado.'):toast('Apagado.','Desfazer',()=>bk.forEach(b=>put(...b)))})}

/* categorias */
const CAT={metas:['Pessoal','Carreira','Educação','Financeiro','Saúde','Viagem','Experiências','Outros'],desejos:['Casa','Moda','Beleza','Tecnologia','Viagem','Experiências','Presentes','Outros'],gastos:['Alimentação','Mercado','Transporte','Moradia','Compras','Educação','Beleza','Lazer','Assinaturas','Contas','Viagem','Saúde','Outros'],entradas:['Salário','Extra','Reembolso','Presente','Outros'],eventos:['Pessoal','Família','Casa','Trabalho','Saúde','Viagem','Outros'],comodos:['Cozinha','Banheiro','Quartos','Sala','Área de serviço','Área externa','Casa toda'],setores:['Hortifruti','Padaria','Carnes e frios','Laticínios','Mercearia','Bebidas','Congelados','Limpeza','Higiene','Outros']};
const CNOME={metas:'Metas',desejos:'Desejos',gastos:'Gastos',entradas:'Entradas',eventos:'Calendário',comodos:'Cômodos',setores:'Setores do mercado'},cats=k=>cfg().cats?.[k]||CAT[k],corC=(k,v)=>'c'+Math.max(0,cats(k).indexOf(v))%4;
const PRI=['Alta','Média','Baixa'];

/* cálculos */
const ALIAS={Faculdade:'Educação',Dinheiro:'Financeiro'},area=m=>ALIAS[m.area]&&!cats('metas').includes(m.area)?ALIAS[m.area]:m.area||'Outros';
const medir=m=>m.medir||(m.alvo?'num':'etapas'),pc=m=>{if(m.feita)return 100;const k=medir(m),a=m.marcos||[];return k==='pct'?Math.min(100,m.pct||0):k==='num'?(m.alvo?Math.min(100,Math.round((m.atual||0)/m.alvo*100)):0):a.length?Math.round(a.filter(x=>x.ok).length/a.length*100):0};
const feita=m=>!!m.feita||pc(m)>=100,stat=m=>feita(m)?'Concluídas':m.prazo&&m.prazo<hoje()?'Atrasadas':pc(m)>0?'Em andamento':'Não iniciadas';
const dia=s=>({hab:{},...S.dias.get(s)}),setDia=(s,x)=>put('dias',s,{...S.dias.get(s),...x});
const habs=()=>all('habs').filter(h=>!h.arq).sort((a,b)=>a.id<b.id?-1:1);
const doAno=(a=cfg().ano)=>all('metas').filter(m=>(m.ano||2027)===a&&!m.arq);
const venc=(c,m)=>m+'-'+p2(Math.min(c.dia,ult(m)));
const contasDo=m=>all('contas').filter(c=>{const i=mdif(c.ini,m);return i>=0&&(!c.vezes||i<c.vezes)}).map(c=>({...c,tipo:c.tipo||'gasto',cat:c.cat||'Contas',m,data:venc(c,m),pg:c.pagas?.[m]})).sort((a,b)=>a.data<b.data?-1:1);
function tot(m){const l=all('lanc').filter(x=>x.data.startsWith(m)),c=contasDo(m),cat={},g=l.filter(x=>x.tipo==='gasto'),pg=c.filter(x=>x.pg);
  g.forEach(x=>cat[x.cat]=(cat[x.cat]||0)+x.val);pg.filter(x=>x.tipo==='gasto').forEach(x=>cat[x.cat]=(cat[x.cat]||0)+x.pg.val);
  return{l,c,cat,ent:som(l.filter(x=>x.tipo==='entrada'),x=>x.val)+som(pg.filter(x=>x.tipo==='entrada'),x=>x.pg.val),sai:som(Object.values(cat)),falta:som(c.filter(x=>!x.pg&&x.tipo==='gasto'),x=>x.val),guar:som(all('aportes').filter(x=>x.data.startsWith(m)),x=>x.val)}}
/* saldo acumulado até o fim do mês m */
function saldo(m){const f=x=>x.slice(0,7)<=m,l=som(all('lanc').filter(x=>f(x.data)),x=>x.tipo==='entrada'?x.val:-x.val),c=som(all('contas'),x=>som(Object.entries(x.pagas||{}).filter(p=>p[0]<=m),p=>x.tipo==='entrada'?p[1].val:-p[1].val)),g=som(all('aportes').filter(x=>f(x.data)),x=>x.val);return{guar:g,disp:(cfg().saldo||0)+l+c-g}}
const poupado=id=>som(all('aportes').filter(a=>a.poup===id),a=>a.val),juntoD=id=>som(all('poup').filter(p=>p.desejo===id),p=>poupado(p.id));
/* tudo o que tem data, para calendário e prazos */
function itens(de,ate){const r=[],e=d=>d&&d>=de&&d<=ate;
  all('eventos').filter(x=>e(x.data)).forEach(x=>r.push({data:x.data,hora:x.hora||'',t:x.titulo,s:[x.tipo,x.cat].filter(Boolean).join(', '),c:'c0',feito:x.feito,x:`data-a="form" data-n="evento" data-id="${esc(x.id)}"`}));
  for(let m=de.slice(0,7);m<=ate.slice(0,7);m=mm(m,1))contasDo(m).filter(c=>e(c.data)).forEach(c=>r.push({data:c.data,hora:'',t:c.nome,s:(c.tipo==='entrada'?'A receber: ':'Conta: ')+R(c.val),c:'c2',feito:!!c.pg,x:`data-a="irmes" data-v="${m}"`}));
  all('casa').filter(x=>e(x.prox)).forEach(x=>r.push({data:x.prox,hora:'',t:x.nome,s:[x.comodo,x.quem].filter(Boolean).join(', '),c:'c1',feito:false,x:`data-a="form" data-n="casa" data-id="${esc(x.id)}"`}));
  all('tarefas').filter(x=>e(x.data)).forEach(x=>r.push({data:x.data,hora:'',t:x.t,s:'Tarefa',c:'c0',feito:!!x.feita,x:`data-a="form" data-n="tarefa" data-id="${esc(x.id)}"`}));
  all('metas').filter(x=>!x.arq&&e(x.prazo)).forEach(x=>r.push({data:x.prazo,hora:'',t:x.titulo,s:'Prazo da meta',c:'c3',feito:feita(x),x:`data-a="ir" data-v="meta-${esc(x.id)}"`}));
  return r.sort((a,b)=>a.data+(a.hora||'99')<b.data+(b.hora||'99')?-1:1)}
const linItem=(x,i='')=>`<div class="li ${x.c}"><i class="pt" style="margin:0"></i><div class="g"><b ${x.feito?'style="text-decoration:line-through"':''}>${esc(x.t)}</b><p class="m">${x.hora?esc(x.hora)+', ':''}${esc(x.s)}</p></div>${x.pz?`<span class="m">${x.pz}</span>`:''}<button class="ln" ${x.x} id="it${i}">Abrir</button></div>`;

/* fotos */
async function foto(f){let b=f;try{const i=await createImageBitmap(f),k=Math.min(1,1400/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);b=await new Promise(r=>c.toBlob(r,'image/webp',.85))}catch{throw{message:'Use uma foto JPG, PNG ou WebP.'}}return(await assets.upload(b,{type:b.type})).id}
const img=(id,c,n,cl='')=>id?`<img class="foto ${cl}" src="${fotoUrl(id)}" alt="" loading="lazy">`:`<div class="foto semf ${c} ${cl}">${ic(n)}</div>`;

/* estrelas: só leitura e no formulário (0 a 5, ou sem nota) */
const EST='M12 3.500l2.600 5.400 5.900.800-4.300 4.100 1.100 5.900-5.300-2.900-5.300 2.900 1.100-5.900L3.500 9.700l5.900-.800z',est1=on=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" ${on?'style="fill:currentColor"':''}><path d="${EST}"/></svg>`;
const estV=n=>`<span class="est" role="img" aria-label="${n} de 5 estrelas">${[1,2,3,4,5].map(k=>est1(k<=n)).join('')}</span>`;
const estF=(i,v)=>`<span class="est">${[1,2,3,4,5].map(k=>`<button type="button" data-a="estrela" data-k="${i}" data-v="${k}" id="${i}${k}" aria-pressed="${v!==''&&+v>=k}" aria-label="${pl(k,'estrela','estrelas')}">${est1(v!==''&&+v>=k)}</button>`).join('')}</span><button type="button" class="b2" data-a="estrela" data-k="${i}" data-v="0" aria-pressed="${v!==''&&+v===0}">Zero</button><span class="m" aria-live="polite">${v===''?'Sem nota ainda':v+' de 5'}</span>`;

/* formulários: cada campo é [chave, rótulo, tipo, obrigatório, opções, ajuda] */
const FO={};let novas=[];
function campo([k,l,t,r,x,h],v){const i='f_'+k,val=v[k]??'',aj=h?`<small>${h}</small>`:'';
  if(t==='dias'||t==='cor')return`<div><p style="font-weight:500;font-size:15px;margin-bottom:6px">${l}</p><div class="ops">${(t==='cor'?[0,1,2,3]:[1,2,3,4,5,6]).map(d=>`<label><input type="${t==='cor'?'radio':'checkbox'}" name="${i}" id="${i+d}" ${t==='cor'?((+val||0)%4===d?'checked':''):v[k]?.includes(d)?'checked':''} aria-label="${DL[d]}"><span class="${t==='cor'?'cor c'+d:''}">${t==='cor'?'':DS[d]}</span></label>`).join('')}</div></div>`;
  if(t==='img')return assets?`<div><p style="font-weight:500;font-size:15px;margin-bottom:6px">${l}</p><div class="lin"><img class="prev" id="${i}p" alt="" ${val?`src="${fotoUrl(val)}"`:'hidden'}><input type="hidden" id="${i}" value="${esc(val)}"><label class="bt b2" style="display:inline-flex;position:relative">Escolher foto<input type="file" accept="image/*" data-img="${i}" style="position:absolute;inset:0;opacity:0;width:100%"></label><button type="button" class="ln" data-a="tiraimg" data-k="${i}" id="${i}x" ${val?'':'hidden'}>Tirar</button></div></div>`:'';
  if(t==='valor')return`<label class="valor" for="${i}"><span>R$</span><input id="${i}" inputmode="decimal" autocomplete="off" placeholder="0,00" aria-label="${l}" value="${esc(typeof val==='number'?String(val).replace('.',','):val)}"></label>`;
  if(t==='cat')return`<div><p style="font-weight:500;font-size:15px;margin-bottom:6px">${l}</p><input type="hidden" id="${i}" value="${esc(val)}"><div class="ops cats">${[...new Set([...x,...(val?[val]:[])])].map((c,n)=>`<label><input type="radio" name="${i}r" value="${esc(c)}" id="${i}${n}" ${c===val?'checked':''} onchange="this.closest('.cats').previousElementSibling.value=this.value"><span style="--k:${h==='entrada'?'var(--sag)':corG(c)}">${ic(icat(c,h))}${esc(c)}</span></label>`).join('')}</div></div>`;
  if(t==='est')return`<div><p style="font-weight:500;font-size:15px;margin-bottom:2px">${l}</p><input type="hidden" id="${i}" value="${esc(val)}"><div class="lin" id="${i}e">${estF(i,val)}</div></div>`;
  let c;if(t==='sel')c=`<select id="${i}">${(val!==''&&!x.some(o=>(Array.isArray(o)?o[0]:o)===val)?[val,...x]:x).map(o=>{const[a,b]=Array.isArray(o)?o:[o,o];return`<option value="${esc(a)}" ${a===val?'selected':''}>${esc(b)}</option>`}).join('')}</select>`;
  else if(t==='area')c=`<textarea id="${i}" rows="3">${esc(val)}</textarea>`;
  else if(t==='pct')c=`<input type="range" id="${i}" min="0" max="100" step="5" value="${+val||0}" oninput="this.nextElementSibling.textContent=this.value+'%'"><small>${+val||0}%</small>`;
  else c=`<input id="${i}" ${t==='num'?'inputmode="decimal"':`type="${t}"`} autocomplete="off" value="${esc(t==='num'&&typeof val==='number'?String(val).replace('.',','):val)}">`;
  return`<label for="${i}"><span>${l}</span>${c}${aj}</label>`}
function abre(n,id,p,vals){if($('menu').open)$('menu').close();const o=FO[n](id,p);frm={n,id,p,o};novas=[];
  $('frm').innerHTML=`<h2 id="dt">${esc(o.t)}</h2>`+o.f.map(c=>campo(c,vals||o.v||{})).join('')+`<p id="ferr" role="alert" style="color:var(--rosd);font-weight:500"></p><div class="lin sp">${o.del?'<button type="button" class="ln" data-a="formdel">Apagar</button>':'<span></span>'}<div class="lin"><button type="button" class="b2" data-a="formx">Cancelar</button><button class="b1" id="fsal">Salvar</button></div></div>`;
  if(!$('dlg').open)$('dlg').showModal()}
const cru=()=>Object.fromEntries(frm.o.f.map(([k,,t])=>[k,t==='dias'?[1,2,3,4,5,6].filter(d=>$('f_'+k+d).checked):t==='cor'?[0,1,2,3].find(d=>$('f_'+k+d).checked)||0:$('f_'+k)?.value??(t==='img'&&frm.o.v?.[k]||'')]));
$('frm').onsubmit=e=>{e.preventDefault();const r=cru(),v={},er=(m,k)=>{$('ferr').textContent=m;$('f_'+k)?.focus()};
  for(const[k,l,t,q]of frm.o.f){v[k]=t==='num'||t==='valor'?num(r[k]):t==='pct'?+r[k]:typeof r[k]==='string'?r[k].trim():r[k];
    if((t==='num'||t==='valor')&&r[k].trim()&&(v[k]==null||(v[k]<0&&q!=='neg')))return er(`Confira o número em "${l}".`,k);
    if(q&&q!=='neg'&&(v[k]===''||v[k]==null))return er(`Falta preencher "${l}".`,k);
    if(t==='url'&&v[k]&&!/^https:\/\/\S+\.\S+/.test(v[k]))return er('O endereço precisa começar com https://',k)}
  const velha=frm.o.f.some(c=>c[2]==='img')&&frm.o.v?.img,m=frm.o.ok(v);if(typeof m==='string')return $('ferr').textContent=m;
  const fora=novas.filter(x=>x!==v.img);if(velha&&velha!==v.img)fora.push(velha);novas=[];fora.forEach(x=>assets.delete(x).catch(()=>{}));$('dlg').close()};
$('frm').addEventListener('change',async e=>{const i=e.target.dataset.img,f=e.target.files?.[0];if(!i||!f)return;$('fsal').disabled=true;$('ferr').textContent='Enviando a foto';const dono=frm;
  try{const id=await foto(f);if(frm!==dono){assets.delete(id).catch(()=>{});return}novas.push(id);$(i).value=id;$(i+'p').src=fotoUrl(id);$(i+'p').hidden=$(i+'x').hidden=false;$('ferr').textContent=''}catch(x){if(frm===dono)$('ferr').textContent='Não consegui enviar a foto. '+(x?.message||'')}if(frm===dono)$('fsal').disabled=false});
$('dlg').onclose=()=>{frm=null;novas.forEach(x=>assets?.delete(x).catch(()=>{}));novas=[]};
