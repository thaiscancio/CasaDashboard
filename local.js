/* Guarda tudo neste aparelho: textos no localStorage, fotos no IndexedDB */
const CHAVE='casa-suyanne',FOTOS=new Map(),fotoUrl=id=>FOTOS.get(id)?.url||'';
(()=>{let dados={};try{dados=JSON.parse(localStorage.getItem(CHAVE)||'{}')}catch{}
const ouve=[],pai=p=>p.slice(0,p.lastIndexOf('/')),foto_=c=>({metadata:{fromCache:false,hasPendingWrites:false},docs:Object.keys(dados).filter(k=>pai(k)===c).map(k=>({id:k.slice(c.length+1),metadata:{},data:()=>dados[k]}))});
const muda=(p,v)=>{const a=dados[p];v===null?delete dados[p]:dados[p]=v;try{localStorage.setItem(CHAVE,JSON.stringify(dados))}catch{a===undefined?delete dados[p]:dados[p]=a;throw{code:'quota_exceeded'}}ouve.filter(o=>o[0]===pai(p)).forEach(o=>o[1](foto_(o[0])))};
const db={doc:p=>({set:async v=>muda(p,v),delete:async()=>muda(p,null)}),collection:c=>({onSnapshot:f=>{ouve.push([c,f]);setTimeout(()=>f(foto_(c)))}})};
const bd=new Promise(r=>{try{const q=indexedDB.open(CHAVE,1);q.onupgradeneeded=()=>q.result.createObjectStore('fotos');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch{r(null)}});
const fx=async(m,f)=>{const b=await bd;return new Promise((r,j)=>{const t=b.transaction('fotos',m),q=f(t.objectStore('fotos'));t.oncomplete=()=>r(q.result);t.onerror=t.onabort=()=>j({message:'O espaço do aparelho pode ter acabado.'})})};
const guarda=(id,b)=>{const buf=b;FOTOS.set(id,{b:buf,url:URL.createObjectURL(b)})};
const assets={upload:async(b,o,id)=>{id=id||Date.now().toString(36)+Math.random().toString(36).slice(2,8);const buf=await b.arrayBuffer();await fx('readwrite',s=>s.put({buf,type:b.type},id));guarda(id,b);return{id,sizeBytes:b.size}},delete:async id=>{await fx('readwrite',s=>s.delete(id));const f=FOTOS.get(id);if(f)URL.revokeObjectURL(f.url);FOTOS.delete(id)}};
const abreF=(async()=>{if(!await bd)return null;const k=await fx('readonly',s=>s.getAllKeys()),v=await fx('readonly',s=>s.getAll());k.forEach((x,i)=>guarda(x,new Blob([v[i].buf],{type:v[i].type})));return assets})().catch(()=>null);
const downs={save:async({filename,data})=>{const tp=filename.endsWith('.csv')?'text/csv':'application/json',f=new File([data],filename,{type:tp});if(/iPhone|iPad/.test(navigator.userAgent)&&navigator.canShare?.({files:[f]})){try{return await navigator.share({files:[f]})}catch(e){if(e.name==='AbortError')throw{code:'declined'}}}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}};
window.claude={use:async n=>n==='db'?db:n==='user'?{id:async()=>'eu'}:n==='assets'?abreF:n==='downloads'?downs:null};
navigator.storage?.persist?.().catch(()=>{});if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{})})();
const b64=b=>new Promise((r,j)=>{const l=new FileReader();l.onload=()=>r(l.result);l.onerror=j;l.readAsDataURL(b)});
