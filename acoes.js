/* Navegação, ações, arquivos e conexão com os dados */
const SEC=[['inicio','Início'],['casa','Casa'],['compras','Compras'],['calendario','Calendário'],['dinheiro','Dinheiro'],['metas','Metas'],['desejos','Desejos'],['filmes','Filmes e séries'],['notas','Anotações'],['ajustes','Ajustes']];
function rota(){const h=location.hash.slice(1),m=h.match(/^meta-(.+)$/);return m?{a:'metas',id:m[1]}:{a:T[h]?h:'inicio'}}
const escuro=()=>{const m=cfg().modo,t=document.documentElement.dataset.theme;return m==='escuro'||m!=='claro'&&(t==='dark'||t!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches)};
let antes='';
function draw(){const g=cfg(),r=rota(),t=$('tela'),f=document.activeElement,fi=f?.id,E=document.documentElement;E.dataset.acento=g.acento;E.dataset.modo=g.modo;
  const L=(k,n)=>`<a href="#${k}" ${r.a===k?'aria-current="page"':''}>${ic(k)}${n}</a>`;
  $('lado').innerHTML=`<div class="marca">Casa da Suyanne</div>${SEC.map(s=>L(...s)).join('')}<button class="b1" data-a="menu" data-v="add">${ic('mais')}Registrar</button><div class="eu">${avatar(g)}<div class="g"><b>${esc(g.nome)}</b><p class="m">${g.ano}</p></div><button data-a="troca" id="troca" aria-label="${escuro()?'Usar modo claro':'Usar modo escuro'}">${ic(escuro()?'sol':'lua')}</button></div>`;
  $('baixo').innerHTML=L('inicio','Início')+L('casa','Casa')+`<button class="mais" data-a="menu" data-v="add">${ic('mais')}Registrar</button>`+L('compras','Compras')+`<button data-a="menu" data-v="nav" ${['inicio','casa','compras'].includes(r.a)?'':'aria-current="page"'}>${ic('menu')}Mais</button>`;
  if(!pronto())return;
  const k=location.hash,iv=k===antes?[...t.querySelectorAll('[data-k][id]')].filter(x=>x.tagName==='INPUT').map(x=>[x.id,x.value]):[],sel=fi&&f.matches?.('input:not([type=date]):not([type=month])')?[f.selectionStart,f.selectionEnd]:null,rol=[...t.querySelectorAll('.fil')].map(x=>x.scrollLeft);
  t.innerHTML=T[r.a](r.id);if(k!==antes){t.classList.remove('entra');void t.offsetWidth;t.classList.add('entra');antes=k}else t.querySelectorAll('.fil').forEach((x,i)=>x.scrollLeft=rol[i]||0);
  iv.forEach(([i,v])=>{if($(i))$(i).value=v});if(fi&&document.activeElement?.id!==fi&&$(fi)&&t.contains($(fi))){$(fi).focus({preventScroll:true});if(sel)try{$(fi).setSelectionRange(...sel)}catch{}}
  mostraFr();}
const ir=h=>{if(location.hash==='#'+h)draw();else location.hash=h};

/* anotações */
let nt;const salvaN=()=>{clearTimeout(nt);if(!nota)return;const n={titulo:$('ntit').value,txt:$('ntxt').value,topico:$('ntop').value.trim(),data:$('ndat').value||hoje()},o=S.notas.get(nota.id);if(!o&&!n.titulo.trim()&&!n.txt.trim())return;if(o&&Object.keys(n).every(k=>(o[k]||'')===n[k]))return;
  if(new Blob([n.txt]).size>24e4){$('nst').textContent='Muito longa. Continue em outra anotação.';return false}$('nst').textContent='Salvando';put('notas',nota.id,{...o,cad:nota.cad,...n,em:Date.now()})};
function abreN(id,cad,v){const o=v||S.notas.get(id)||{};nota={id:id||nid(),cad:cad||o.cad};$('ntit').value=o.titulo||'';$('ntxt').value=o.txt||'';$('ntop').value=o.topico||'';$('ndat').value=o.data||(o.em?ymd(new Date(o.em)):hoje());$('nst').textContent='';$('tops').innerHTML=[...new Set(all('notas').filter(n=>n.topico).map(n=>n.topico))].map(t=>`<option value="${esc(t)}">`).join('');if(!$('ed').open)$('ed').showModal();$(id?'ntxt':'ntit').focus()}
for(const i of['ntit','ntxt','ntop','ndat'])$(i).oninput=()=>{clearTimeout(nt);nt=setTimeout(salvaN,900)};
$('ed').oncancel=e=>{if(salvaN()===false)e.preventDefault()};$('ed').onclose=()=>{salvaN();nota=null;draw()};

const salva=async(n,d)=>{try{await downs.save({filename:n,data:d})}catch(e){if(e?.code!=='declined')toast('Não consegui baixar.')}};

const tog=(l,v)=>l.map(x=>x.id===v?{...x,ok:!x.ok}:x);
/* quando todas as etapas fecham, guarda a data da conquista */
function marcos(id,l){const m={...S.metas.get(id),marcos:l};m.feitaEm=feita(m)?m.feitaEm||hoje():'';put('metas',id,m)}
const A={
form:d=>abre(d.n,d.id,d.p),formx:()=>$('dlg').close(),formdel:()=>{const f=frm.o.del;$('dlg').close();f()},tiraimg:d=>{$(d.k).value='';$(d.k+'p').hidden=$(d.k+'x').hidden=true},
estrela:d=>{$(d.k).value=d.v;$(d.k+'e').innerHTML=estF(d.k,d.v);$(d.k+d.v)?.focus()},lerf:d=>{const l=S.filmes.get(d.id),p=document.createElement('pre');p.textContent=l.txt;p.style.font='inherit';$('vt').textContent=l.titulo;$('vc').replaceChildren(p);$('ver').showModal()},
cfx:()=>$('cf').close(),cfok:()=>{$('cf').close();cfn?.();cfn=null},verx:()=>$('ver').close(),
ir:d=>{if($('menu').open)$('menu').close();ir(d.v)},irmes:d=>{ui.mes=d.v===mAt()?'':d.v;ui.dt='mes';ir('dinheiro')},ui:d=>{ui[d.k]=d.k==='mes'&&d.v===mAt()?'':d.v;draw()},
cdia:d=>{ui.cd=d.v;ui.cv='dia';draw()},
menu:d=>{$('menu').innerHTML=`<div class="ed"><div class="lin sp"><h2>${d.v==='nav'?'Casa da Suyanne':'Registrar'}</h2>${ac('menux','Fechar','','ln')}</div><div class="atl">${d.v==='nav'?SEC.map((s,i)=>ac('ir',ic(s[0])+s[1],`data-v="${s[0]}"`,'c'+i%4)).join('')+ac('troca',ic(escuro()?'sol':'lua')+(escuro()?'Modo claro':'Modo escuro'),'','c0'):[bt('tarefa',ic('lista')+'Tarefa','','c0'),bt('casa',ic('casa')+'Cuidado da casa','','c1'),bt('compra',ic('compras')+'Item de compra','','c2'),bt('evento',ic('calendario')+'Evento','','c3'),bt('lanc',ic('dinheiro')+'Gasto','data-p="gasto"','c0'),bt('lanc',ic('entrada')+'Entrada','data-p="entrada"','c1'),bt('desejo',ic('desejos')+'Desejo','','c2'),bt('meta',ic('metas')+'Meta','','c3'),bt('filme',ic('filmes')+'Filme ou série','','c0'),ac('nota',ic('notas')+'Anotação','','c1')].join('')}</div></div>`;$('menu').showModal()},
menux:()=>$('menu').close(),
hab:d=>{const h={...dia(d.d).hab};h[d.id]?delete h[d.id]:h[d.id]=true;setDia(d.d,{hab:h})},
metaok:d=>{const m=S.metas.get(d.id);upd('metas',d.id,m.feita?{feita:false,feitaEm:''}:{feita:true,feitaEm:hoje()});if(!m.feita)toast('Meta concluída. Parabéns!')},arqm:d=>{const m=S.metas.get(d.id);upd('metas',d.id,{arq:!m.arq});toast(m.arq?'Meta de volta à lista.':'Meta arquivada.')},
delmeta:d=>apaga('Apagar esta meta?',[['metas',d.id]],()=>{if(rota().id===d.id)location.hash='metas'}),
marco:d=>marcos(d.id,tog(S.metas.get(d.id).marcos,d.v)),mpct:d=>{const m={...S.metas.get(d.id)};m.pct=Math.max(0,Math.min(100,(m.pct||0)+ +d.v));m.feitaEm=feita(m)?m.feitaEm||hoje():'';put('metas',d.id,m)},mauto:d=>upd('metas',d.id,{medir:'etapas'}),mman:d=>upd('metas',d.id,{medir:'pct',pct:pc(S.metas.get(d.id))}),
compra:d=>{const x=S.desejos.get(d.id);upd('desejos',d.id,{status:'comprado',data:hoje()});toast('Desejo realizado.','Lançar como gasto',()=>abre('lanc',null,d.id))},
pok:d=>{const f=()=>A[d.f2]({id:d.id,m:d.m});f();toast('Feito.','Desfazer',f)},tfeita:d=>upd('tarefas',d.id,{feita:S.tarefas.get(d.id).feita?'':hoje()}),evfeito:d=>upd('eventos',d.id,{feito:S.eventos.get(d.id).feito?'':'sim'}),
sugh:d=>put('habs',nid(),{nome:d.v}),chip:d=>{const i=$('frase');i.value=d.v+' ';i.focus();mostraFr()},vcat:d=>{ui.xc=d.v;ui.xb='';ui.dt='ext';draw()},ircontas:d=>{ui.mes=d.m===mAt()?'':d.m;ui.dt='mes';draw();$('contas')?.scrollIntoView({block:'start'})},ircal:d=>{ui.cd=d.v===mAt()?'':d.v+'-01';ui.cv='mes';ir('calendario')},
cfeita:d=>{const x=S.casa.get(d.id),h=hoje();if(x.ult===h&&x.ant)return put('casa',d.id,{...x,...x.ant,ant:null,feitas:(x.feitas||[]).filter(s=>s!==h)});put('casa',d.id,{...x,ant:{ult:x.ult||'',prox:x.prox},ult:h,prox:proxC(x,h),feitas:[...(x.feitas||[]).filter(s=>s!==h),h].slice(-60)})},
pronta:d=>{const h=hoje(),l=SUGC[d.v].map(([nome,freq],i)=>{const id=nid();put('casa',id,{nome,comodo:d.v,freq,dia:'',quem:'',obs:'',ult:'',feitas:[],prox:freq==='d1'?h:mais(h,freq[0]==='m'?6+i*3:1+(i+S.casa.size)%5)});return['casa',id]});toast(`${pl(l.length,'cuidado adicionado','cuidados adicionados')} em ${d.v}.`,'Desfazer',()=>tira2(l))},
pego:d=>upd('compras',d.id,{pego:!S.compras.get(d.id).pego}),acabou:d=>{upd('compras',d.id,{lista:true,pego:false});toast('Foi para a lista.','Desfazer',()=>upd('compras',d.id,{lista:false}))},poeum:d=>poeLista(d.v),
ep:d=>{const x=S.filmes.get(d.id);upd('filmes',d.id,{ep:(x.ep||0)+1})},
paga:d=>{const c=S.contas.get(d.id),g={...c.pagas};if(g[d.m])delete g[d.m];else g[d.m]={em:hoje(),val:c.val};upd('contas',d.id,{pagas:g})},
nota:d=>{if($('menu').open)$('menu').close();abreN(d.id)},fechanota:()=>{if(salvaN()!==false)$('ed').close()},delnota:()=>{clearTimeout(nt);const id=nota.id;nota=null;$('ed').close();if(S.notas.has(id))apaga('Apagar esta anotação?',[['notas',id]])},
acento:d=>setCfg({acento:d.v}),modo:d=>setCfg({modo:d.v}),troca:()=>{const v=escuro()?'claro':'escuro';if($('menu').open)$('menu').close();setCfg({modo:v})},
backup:async()=>{const fotos={};for(const[k,f]of FOTOS)fotos[k]=await b64(f.b);salva(`casa-da-suyanne-${hoje()}.json`,JSON.stringify({app:'casa-suyanne',em:hoje(),fotos,dados:Object.fromEntries(COLS.map(c=>[c,Object.fromEntries(S[c])]))}))},
csv:()=>{const q=s=>{s=String(s??'');if(/^[=+\-@]/.test(s)&&isNaN(s.replace(',','.')))s="'"+s;return'"'+s.replace(/"/g,'""')+'"'},v=n=>n.toFixed(2).replace('.',','),l=[...all('lanc').map(x=>[x.data,x.tipo==='entrada'?'Entrada':'Gasto',x.cat,x.desc,v(x.val)]),...all('contas').flatMap(c=>Object.entries(c.pagas||{}).map(([m,p])=>[venc(c,m),c.tipo==='entrada'?'Entrada':'Gasto',c.cat||'Contas',c.nome,v(p.val)])),...all('aportes').map(a=>[a.data,a.val<0?'Retirada':'Guardado','Economias',S.poup.get(a.poup)?.nome||'Reserva geral',v(Math.abs(a.val))])].sort((a,b)=>a[0]<b[0]?-1:1).map(x=>[dt(x[0]),...x.slice(1)]);salva(`casa-da-suyanne-dinheiro-${hoje()}.csv`,'\ufeff'+[['Data','Tipo','Categoria','Descrição','Valor'],...l].map(r=>r.map(q).join(';')).join('\r\n'))},
restaura:()=>$('upj').click()};
$('upj').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let o;try{o=JSON.parse(await f.text())}catch{}
  const it=o?.app==='casa-suyanne'&&o.dados?COLS.flatMap(c=>Object.entries(o.dados[c]||{}).filter(([i,v])=>/^[\w-]{1,80}$/.test(i)&&v&&typeof v==='object'&&!Array.isArray(v)).map(([i,v])=>[c,i,v])):[];if(!it.length)return toast('Esse arquivo não é uma cópia da Casa da Suyanne.');
  confirma('Restaurar esta cópia?',`${pl(it.length,'registro volta','registros voltam')} como estavam em ${esc(dt(String(o.em)))}. O que você criou depois continua.`,()=>{it.forEach(([c,i,v])=>{S[c].set(i,v);pend.set(c+'/'+i,v)});draw();(async()=>{for(const[k,v]of Object.entries(o.fotos||{}))if(/^\w+$/.test(k)&&/^data:image\//.test(v)&&!FOTOS.has(k))try{const[h,d]=v.split(',');await assets.upload(new Blob([Uint8Array.from(atob(d),c=>c.charCodeAt(0))],{type:h.slice(5,h.indexOf(';'))}),{},k)}catch{}draw();for(const[c,i]of it)await flush(c+'/'+i);toast(falha.size?'Parte da cópia não foi salva.':'Cópia restaurada.')})()},'Restaurar')};

const LIVRE=['ir','menu','menux','formx','fechanota','cfx','verx'];
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b){if(e.target.matches?.('#menu,#ver'))e.target.close();return}if(!pronto()&&!LIVRE.includes(b.dataset.a))return toast('Ainda carregando seus dados. Tente em alguns segundos.');A[b.dataset.a](b.dataset,b)});
document.addEventListener('submit',e=>{const f=e.target.dataset.f;if(!f)return;e.preventDefault();const i=e.target.querySelector('input'),v=i.value.trim(),id=e.target.dataset.id;if(!v)return i.focus();
  if(!pronto())return toast('Ainda carregando seus dados. Tente em alguns segundos.');
  if(f==='compra'){i.value='';return poeLista(v)}
  if(f==='tarefa'){i.value='';return put('tarefas',nid(),{t:v,data:hoje(),feita:''})}
  if(f==='frase'){const x=entende(v);if(!(x.val>0)){i.focus();return toast('Escreva também o valor, como em "mercado 84,90".')}if(x.val*100<x.parc)return toast('O valor é pequeno demais para tantas parcelas.');i.value='';const m=x.data.slice(0,7);ui.mes=m===mAt()?'':m;const ids=lanca({...x,desc:x.desc===x.cat?'':x.desc});draw();return toast('Anotado: '+previa(x)+'.','Desfazer',()=>tira2(ids))}
  if(f==='matual'){const n=num(v);if(n==null||n<0)return toast('Confira a quantidade.');i.value='';{const m={...S.metas.get(id),atual:n};m.feitaEm=feita(m)?m.feitaEm||hoje():'';put('metas',id,m)}}
  else{i.value='';const x={id:nid(),t:v,ok:false};marcos(id,[...(S.metas.get(id).marcos||[]),x])}});
document.addEventListener('change',e=>{const k=e.target.dataset?.c,v=e.target.value;if(!k)return;if(k==='ano')return setCfg({ano:+v});if(k==='mano'){const m=v+(ui.mes||mAt()).slice(4);ui.mes=m===mAt()?'':m;return draw()}if(['mes','rm','cmp'].includes(k)&&!/^\d{4}-\d{2}$/.test(v))return draw();A.ui({k,v})});
document.addEventListener('input',e=>{if(e.target.id==='frase')return mostraFr();if('b'in(e.target.dataset||{})){ui[e.target.dataset.b||'busca']=e.target.value;draw()}});
addEventListener('hashchange',()=>{for(const i of['dlg','ed','ver','menu','cf'])if($(i).open)$(i).close();draw();scrollTo(0,0)});
let vd=hoje();document.addEventListener('visibilitychange',()=>{if(document.hidden)salvaN();else draw()});setInterval(()=>{if(vd!==hoje()){vd=hoje();draw()}},30000);


/* conexão */
const aviso=t=>{$('aviso').textContent=t||'';$('aviso').hidden=!t};let volta=null;
const hot=window.claude?.hot;hot?.snapshot?.(()=>({ui,form:frm&&{n:frm.n,id:frm.id,p:frm.p,v:cru()},nota:nota&&{...nota,titulo:$('ntit').value,txt:$('ntxt').value,topico:$('ntop').value,data:$('ndat').value}}));
const reabre=()=>{const v=volta;volta=null;if(v?.form)try{abre(v.form.n,v.form.id,v.form.p,v.form.v)}catch{}if(v?.nota)abreN(v.nota.id,v.nota.cad,v.nota)};
async function liga(){const tm=setTimeout(()=>aviso('Está demorando para carregar seus dados. Continuo tentando.'),10000),use=n=>window.claude?.use?window.claude.use(n).catch(()=>null):Promise.resolve(null);
  use('assets').then(x=>{assets=x;if(x)draw()});use('downloads').then(x=>{downs=x;if(x)draw()});
  const[d,u]=await Promise.all([use('db'),use('user')]);uid=await u?.id();if(!d||!uid){clearTimeout(tm);$('tela').innerHTML=vaz('Para ver e salvar seus dados, abra o Casa da Suyanne no claude.ai com a sua conta.');return}db=d;
  for(const c of COLS)db.collection(cam(c)).onSnapshot(s=>{const m=new Map(s.docs.map(x=>[x.id,x.data()]));for(const src of[falha,busy,pend])for(const[k,v]of src){const i=k.indexOf('/');if(k.slice(0,i)===c)v===null?m.delete(k.slice(i+1)):m.set(k.slice(i+1),v)}S[c]=m;
    const eu=s.docs.some(x=>x.metadata?.hasPendingWrites)||s.metadata.hasPendingWrites;if(!s.metadata.fromCache&&!ok.has(c)){ok.add(c);if(pronto()){clearTimeout(tm);aviso();draw();reabre();return}}if(!eu)draw()},()=>{clearTimeout(tm);ok.delete(c);aviso('Perdi a conexão com seus dados. Feche e abra o app de novo.')})}
const start=x=>{if(x?.ui){ui={...ui,...x.ui};volta=x}draw();liga()};
hot?.ready?hot.ready(start):start(hot?.data);
