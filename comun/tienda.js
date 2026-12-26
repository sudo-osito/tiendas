/* Motor de las dos tiendas. Datos en window.T (catalogo.js). Maqueta: no cobra ni envía datos. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clp=n=>'$'+Math.round(n).toLocaleString('es-CL'),nor=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem(T.pre+k))??d}catch(e){return d}},pon=(k,v)=>{try{localStorage.setItem(T.pre+k,JSON.stringify(v))}catch(e){}};
const U=new URLSearchParams(location.search),P=T.P,por=id=>P.find(p=>p.id===id),CAT=Object.fromEntries(T.cats.map(c=>[c.id,c]));
const mUrl=m=>T.mu[m]?T.mu[m]+'.html':'productos.html?marca='+encodeURIComponent(m),BD=document.body.dataset;
const suelto=P.filter(p=>!p.pack),dcto=p=>p.antes?Math.round((1-p.p/p.antes)*100):0,una=p=>p.por>1?p.p/p.por:0;
let zona=T.envio.find(z=>z.r===lee('zona'))||null,items=lee('items',{});
Object.keys(items).forEach(k=>{if(!por(k)||!(items[k]>0))delete items[k]});
if(U.has('ejemplo')&&!Object.keys(items).length)T.ejemplo.forEach(i=>items[i]=1);

/* fotos */
const img=(id,t='m',c='')=>`<img src="p/${id}-${T.foto||t}.webp" alt="" loading="lazy" class="${c}">`;
const foto=p=>p.pack?`<span class="pf n${p.pack.length}">${p.pack.map(i=>`<img src="p/${i}-r.webp" alt="" loading="lazy">`).join('')}</span>`:img(p.id);
const estr=n=>`<span class="es" style="--n:${n/5*100}%" aria-hidden="true"></span>`;
/* trofeos: [clase, corto, explicación, enlace]. Salen de prueba.py */
const TI={t:'<svg viewBox="0 0 24 24"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 5.500H4V7a3 3 0 0 0 3 3M17 5.500h3V7a3 3 0 0 1-3 3M12 14v3.500M8.500 20.500h7M10 17.500h4v3h-4z"/></svg>',e:'<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="5.500"/><path d="M8.500 13.500 7 21l5-2.700L17 21l-1.500-7.500M9.800 9l1.600 1.600 2.900-3"/></svg>',p:'<svg viewBox="0 0 24 24"><path d="M4 4h8l8.500 8.500-8 8L4 12z"/><circle cx="8.300" cy="8.300" r="1.300"/></svg>'},trof=p=>p.tr?`<span class="tro ${p.tr[0]}">${TI[p.tr[0]]}${p.tr[1]}</span>`:'';
const nota=p=>p.op?`<p class="op">${estr(p.op[0])}<span>${String(p.op[0].toFixed(1)).replace('.',',')} <small>(${p.op[1].toLocaleString('es-CL')})</small></span></p>`:'';
const precio=p=>`<p class="pr"><b>${clp(p.p)}</b>${p.antes?`<s>${clp(p.antes)}</s>`:''}</p>`;
const card=p=>`<article class="card${p.pack?' pk':''}${p.tr?' ct':''}"><div class="ph">${trof(p)}<a href="${p.u}.html" tabindex="-1" aria-hidden="true">${foto(p)}</a>${dcto(p)?`<i class="dc">${p.pack?'Ahorras '+clp(p.antes-p.p):'-'+dcto(p)+'%'}</i>`:''}<button class="mas" data-mas="${p.id}" aria-label="Agregar ${p.n} al carro"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div><div class="tx"><span class="mk">${p.marca}</span><h3><a href="${p.u}.html">${p.n}</a></h3><p class="d">${p.d}</p>${precio(p)}${una(p)?`<p class="un">${clp(una(p))} la porción</p>`:''}${nota(p)}</div>${T.boton?`<button class="btn ag" data-mas="${p.id}">Agregar</button>`:''}</article>`;

/* carro */
const C={n:()=>Object.values(items).reduce((a,b)=>a+b,0),L:()=>Object.keys(items).map(i=>({p:por(i),n:items[i]})),sub(){return this.L().reduce((a,l)=>a+l.p.p*l.n,0)},
 ahorro(){return this.L().reduce((a,l)=>a+((l.p.antes||l.p.p)-l.p.p)*l.n,0)},grande(){return this.L().some(l=>l.p.grande||(l.p.pack||[]).some(i=>por(i).grande))},
 env(){return this.n()&&zona?this.grande()?zona.g:zona.v:0},tot(){return this.sub()+this.env()},
 pone(i,n){n=Math.max(0,Math.min(9,n));if(n)items[i]=n;else delete items[i];pon('items',items);pinta()}};
const linea=({p,n})=>`<li class="lin" data-id="${p.id}"><a class="lf" href="${p.u}.html" tabindex="-1" aria-hidden="true">${foto(p)}</a><div><span class="mk">${p.marca}</span><a href="${p.u}.html">${p.n}</a><div class="cant"><button data-d="-1" aria-label="Quitar uno">−</button><output>${n}</output><button data-d="1" aria-label="Agregar uno">+</button></div></div><div class="lp"><b>${clp(p.p*n)}</b>${p.antes?`<s>${clp(p.antes*n)}</s>`:''}<button class="qui" data-q>Quitar</button></div></li>`;
/* el despacho se calcula solo en el pago (Max, 26-dic) */
const cuenta=pago=>`<dl class="cta"><div><dt>${C.n()===1?'1 producto':C.n()+' productos'}</dt><dd>${clp(C.sub()+C.ahorro())}</dd></div>${C.ahorro()?`<div class="aho"><dt>Descuentos</dt><dd>-${clp(C.ahorro())}</dd></div>`:''}${pago?`<div><dt>Despacho${zona?` a ${zona.r}<small>${zona.d} días hábiles${C.grande()?', producto grande':''}</small>`:''}</dt><dd>${zona?clp(C.env()):'Elige tu región'}</dd></div>`:''}<div class="tt"><dt>${pago&&zona?'Total':'Subtotal'}</dt><dd data-total>${clp(pago?C.tot():C.sub())}</dd></div></dl>${pago?'':'<p class="dsp">El despacho se calcula al pagar.</p>'}`;
const cruza=()=>{const L=C.L().map(l=>l.p.id);const c=[...new Set(L.flatMap(i=>T.cruce[i]||T.cruce[por(i).cat]||[]))].filter(i=>!L.includes(i)&&por(i)).slice(0,2);return c.length?`<div class="cru"><h3>${T.crut}</h3>${c.map(i=>{const p=por(i);return`<div>${foto(p)}<p><a href="${por(i).u}.html">${p.marca} ${p.n}</a><b>${clp(p.p)}</b></p><button class="btn b2 ch" data-mas="${i}">Agregar</button></div>`}).join('')}</div>`:''};
function pinta(){$$('[data-carro]').forEach(e=>{e.textContent=C.n();e.hidden=!C.n()});
 const c=$('#d-carro .cu');if(c)c.innerHTML=C.n()?`<ul class="lins">${C.L().map(linea).join('')}</ul>${cruza()}`:T.vacio;const f=$('#d-carro .ft');if(f){f.innerHTML=C.n()?cuenta()+'<a class="btn" href="pago.html">Ir a pagar</a><a class="lk" href="carro.html">Ver el carro completo</a>':'<a class="btn" href="productos.html">Ver productos</a>'}
 dispatchEvent(new Event('carro'))}
const agrega=(i,n=1,abre=1)=>{C.pone(i,(items[i]||0)+n);if(abre)abrir('carro');const b=$('.top .car');b.classList.remove('salta');void b.offsetWidth;b.classList.add('salta')};

/* ventanas: carro, menú, envío, filtros, etiqueta */
const abrir=i=>{const d=$('#d-'+i);if(d&&!d.open){$$('dialog[open]').forEach(x=>x.close());d.showModal()}};
document.addEventListener('click',e=>{const t=e.target;let x;
 if(t.nodeName==='DIALOG')return t.close();
 if(t.closest('[data-cierra]'))return t.closest('dialog').close();
 if(x=t.closest('[data-abre]')){e.preventDefault();return abrir(x.dataset.abre)}
 if(x=t.closest('[data-mas]')){agrega(x.dataset.mas,1);return}
 if(x=t.closest('.lin button')){const i=x.closest('.lin').dataset.id;C.pone(i,'q'in x.dataset?0:items[i]+ +x.dataset.d);return}
 if(x=t.closest('.fl')){const r=$('.riel',x.closest('.rz'));r.scrollBy({left:+x.dataset.f*r.clientWidth*.86,behavior:'smooth'})}
 const m=$('.mega');if(m&&!m.hidden&&!t.closest('.mega')&&!t.closest('.bcat'))mega(false);if(!t.closest('.busca'))sug(false)});
const ir=r=>{zona=T.envio.find(z=>z.r===r)||null;pon('zona',r);pinta()};
const mega=v=>{const m=$('.mega'),b=$('.bcat');m.hidden=!v;b.setAttribute('aria-expanded',v);document.body.classList.toggle('mg',v)};
if($('.bcat')){$('.bcat').onclick=()=>mega($('.mega').hidden);addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('.mega').hidden){mega(false);$('.bcat').focus()}})}

/* buscador */
const busca=t=>{const w=nor(t).split(/\s+/).filter(Boolean).map(x=>T.sin[x]||x.replace(/s$/,''));return P.filter(p=>{const s=nor([p.marca,p.n,p.d,CAT[p.cat]?.n,p.forma,p.pal].join(' '));return w.every(x=>s.includes(x))})};
const sg=$('.sug'),bi=$('.busca input');let act=-1;
const sug=v=>{if(sg){sg.hidden=!v;bi.setAttribute('aria-expanded',v);act=-1}};
if(bi){bi.value=U.get('q')||'';const dib=()=>{const t=bi.value.trim();if(!t){sg.innerHTML=`<p class="sh">Lo más buscado en la tienda</p><div class="chs">${T.pop.map(x=>`<a href="productos.html?q=${encodeURIComponent(x)}">${x}</a>`).join('')}</div>`;return sug(true)}
 const R=busca(t),c=T.cats.filter(c=>nor(c.n).includes(nor(t))),m=[...new Set(suelto.map(p=>p.marca))].filter(x=>nor(x).includes(nor(t)));
 sg.innerHTML=(c.length||m.length?`<div class="chs">${c.map(x=>`<a role="option" href="${x.u}.html">${x.n}</a>`).join('')}${m.map(x=>`<a role="option" href="${mUrl(x)}">Todo ${x}</a>`).join('')}</div>`:'')+(R.length?R.slice(0,5).map(p=>`<a class="so" role="option" href="${p.u}.html">${foto(p)}<span><small>${p.marca}</small>${p.n}</span><b>${clp(p.p)}</b></a>`).join('')+(R.length>5?`<a class="st" role="option" href="productos.html?q=${encodeURIComponent(t)}">Ver los ${R.length} resultados</a>`:''):`<p class="sh">No tenemos resultados para ${esc(t)}. Prueba con una marca o una categoría.</p>`);sug(true)};
 bi.oninput=dib;bi.onfocus=dib;bi.onkeydown=e=>{const O=$$('a',sg);if(e.key==='Escape')sug(false);if(sg.hidden||!['ArrowDown','ArrowUp','Enter'].includes(e.key))return;if(e.key==='Enter'){if(act>=0){e.preventDefault();O[act].click()}return}e.preventDefault();act=(act+(e.key==='ArrowDown'?1:-1)+O.length)%O.length;O.forEach((o,i)=>o.classList.toggle('on',i===act))}}

/* rieles: data-riel="ofertas" | "cat:cafe" | "bajo:30000" | "packs" | "ids:a,b" | "marca:Sony" */
const elige=q=>{const[k,v]=q.split(':');return k==='ofertas'?suelto.filter(p=>p.antes).sort((a,b)=>dcto(b)-dcto(a)):k==='cat'?suelto.filter(p=>v.split(',').includes(p.cat)):k==='bajo'?suelto.filter(p=>p.p<=+v).sort((a,b)=>b.p-a.p):k==='packs'?P.filter(p=>p.pack):k==='marca'?suelto.filter(p=>p.marca===v):v.split(',').map(por)};
$$('[data-riel]').forEach(r=>{r.innerHTML=elige(r.dataset.riel).slice(0,+(r.dataset.max||12)).map(card).join('')});
const flechas=()=>$$('.rz').forEach(z=>{const r=$('.riel',z),a=$$('.fl',z);if(!r||!a.length)return;const f=()=>{const s=r.scrollWidth-r.clientWidth;a[0].disabled=r.scrollLeft<8;a[1].disabled=r.scrollLeft>s-8;a.forEach(x=>x.hidden=s<8)};r.onscroll=f;f()});flechas();addEventListener('resize',flechas);
$$('select[data-regs]').forEach(s=>{s.value=zona?.r||'';s.onchange=()=>ir(s.value)});

/* listado */
if($('#lista')){const S={cat:BD.cat||'',marca:BD.marca?[BD.marca]:U.getAll('marca'),forma:U.getAll('forma'),q:(U.get('q')||'').trim(),max:+U.get('max')||0,of:U.get('of')||'',o:U.get('o')||''};
 const tope=Math.max(...suelto.map(p=>p.p)),base=()=>S.q?busca(S.q):S.cat==='packs'?P.filter(p=>p.pack):suelto;
 const pasa=(p,sin)=>(sin==='cat'||!S.cat||S.cat==='packs'||p.cat===S.cat)&&(sin==='marca'||!S.marca.length||S.marca.includes(p.marca))&&(sin==='forma'||!S.forma.length||S.forma.includes(p.forma))&&(!S.max||p.p<=S.max)&&(!S.of||p.antes);
 const orden={menor:(a,b)=>a.p-b.p,mayor:(a,b)=>b.p-a.p,dcto:(a,b)=>dcto(b)-dcto(a),nota:(a,b)=>(b.op?.[1]||0)-(a.op?.[1]||0),porcion:(a,b)=>(una(a)||1e9)-(una(b)||1e9)};
 const caja=(k,L,rot=x=>x)=>L.length>1?`<fieldset><legend>${k==='marca'?'Marca':'Formato'}</legend>${L.map(m=>{const n=base().filter(p=>pasa(p,k)&&p[k]===m).length;return`<label class="${n?'':'cero'}"><input type="checkbox" name="${k}" value="${m}"${S[k].includes(m)?' checked':''}>${rot(m)}<small>${n}</small></label>`}).join('')}</fieldset>`:'';
 const filtros=()=>`<fieldset><legend>Categoría</legend><a class="fc" href="productos.html"${S.cat?'':' aria-current="page"'}>Todo<small>${suelto.length}</small></a>${T.cats.map(c=>`<a class="fc" href="${c.u}.html"${S.cat===c.id?' aria-current="page"':''}>${c.n}<small>${(c.id==='packs'?P.filter(p=>p.pack):suelto.filter(p=>p.cat===c.id)).length}</small></a>`).join('')}</fieldset>${caja('marca',[...new Set(base().filter(p=>pasa(p,'marca')||S.marca.includes(p.marca)).map(p=>p.marca))].sort())}${caja('forma',[...new Set(base().filter(p=>p.forma&&(pasa(p,'forma')||S.forma.includes(p.forma))).map(p=>p.forma))],x=>T.formas?.[x]||x)}<fieldset><legend>Precio</legend><div class="chs">${T.topes.map(t=>`<button data-x="${t}" aria-pressed="${S.max===t}">Hasta ${clp(t)}</button>`).join('')}</div><label><input type="checkbox" name="of"${S.of?' checked':''}>Solo con descuento</label></fieldset>`;
 const dib=()=>{const L=base().filter(p=>pasa(p));if(orden[S.o])L.sort(orden[S.o]);const c=CAT[S.cat];$('#h').textContent=S.q?`Resultados para ${S.q}`:S.of&&!c?'Con descuento':S.marca.length===1&&!c?S.marca[0]:c?c.n:T.todo;if(!BD.marca)$('#sub').textContent=S.q||(S.marca.length&&!c)||S.of?'':c?c.d:T.todod;$('#miga').textContent=$('#h').textContent;$('#cuantos').textContent=L.length===1?'1 producto':L.length+' productos';
  $('#lista').innerHTML=L.map(card).join('')||`<div class="nada"><h2>No encontramos productos así</h2><p>Quita algún filtro o busca por marca.</p><button class="btn" data-limpia>Quitar filtros</button></div>`;$$('.fil').forEach(f=>f.innerHTML=filtros());
  const A=[...S.marca.map(m=>['marca',m,m]),...S.forma.map(m=>['forma',m,T.formas?.[m]||m]),...(S.max?[['max','','Hasta '+clp(S.max)]]:[]),...(S.of?[['of','','Con descuento']]:[]),...(S.q?[['q','',S.q]]:[])];$('#act').innerHTML=A.map(a=>`<button data-s="${a[0]}" data-v="${esc(a[1])}">${esc(a[2])} <span aria-hidden="true">×</span><span class="so-l">, quitar</span></button>`).join('')+(A.length>1?'<button class="lk" data-limpia>Quitar todo</button>':'');
  const cb=$('#cinta');if(cb)cb.innerHTML=T.cinta?.[S.cat]||'';if(window.alListar)alListar(S,L);
  const u=new URLSearchParams();Object.entries(S).forEach(([k,v])=>[].concat(v).forEach(x=>x&&!(k==='cat')&&!(k==='marca'&&x===BD.marca)&&u.append(k,x)));history.replaceState(null,'',location.pathname+(String(u)?'?'+u:''))};
 $('#or').onchange=e=>{S.o=e.target.value;dib()};$('#or').value=S.o;
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('x'in d){S.max=S.max===+d.x?0:+d.x;dib()}else if('limpia'in d){Object.assign(S,{marca:BD.marca?[BD.marca]:[],forma:[],q:'',max:0,of:''});dib()}else if('s'in d){const k=d.s;if(Array.isArray(S[k]))S[k]=S[k].filter(x=>x!==d.v);else S[k]=k==='max'?0:'';if(k==='q'&&bi)bi.value='';dib()}});
 document.addEventListener('change',e=>{const t=e.target;if(!t.closest('.fil'))return;if(t.name==='of')S.of=t.checked?'1':'';else S[t.name]=t.checked?[...S[t.name],t.value]:S[t.name].filter(x=>x!==t.value);dib()});dib()}

/* ficha */
if($('#ficha')){const p=por(BD.p),c=CAT[p.cat]||{};let n=1,sab=p.sab?.[0];
 const F=p.pack?p.pack.map(i=>[`${i}-1.webp`,1]):p.f;
 $('#miga').innerHTML=`<a href="index.html">Inicio</a><a href="${c.u}.html">${c.n||'Productos'}</a><span>${p.n}</span>`;
 $('#ficha').innerHTML=`<div class="gal"><div class="gr" id="gr" tabindex="0" aria-label="Fotos de ${p.n}">${F.map((f,i)=>`<img src="p/${f[0]}" alt="${p.marca} ${p.n}, foto ${i+1}"${i?' loading="lazy"':''} class="${f[1]?'':'lleno'}">`).join('')}</div>${F.length>1?`<div class="mi">${F.map((f,i)=>`<button data-g="${i}" aria-label="Ver foto ${i+1}" aria-pressed="${!i}"><img src="p/${f[0]}" alt=""></button>`).join('')}</div>`:''}</div>
 <div class="comp"><a class="mk" href="${p.pack?'packs.html':mUrl(p.marca)}">${p.marca}</a><h1>${p.n}</h1><p class="d">${p.d}</p>${p.op?`<p class="op">${estr(p.op[0])}<span>${p.op[0].toFixed(1).replace('.',',')} de 5, según ${p.op[1].toLocaleString('es-CL')} opiniones en ${p.op[2]}</span></p>`:''}${p.tr?`<p class="trf ${p.tr[0]}">${TI[p.tr[0]]}<span>${p.tr[3]?`<a href="${p.tr[3]}" target="_blank" rel="noopener">${p.tr[2]}</a>`:p.tr[2]}</span></p>`:''}
 <div class="pre">${precio(p)}${p.antes?`<i class="dc">Ahorras ${clp(p.antes-p.p)}</i>`:''}</div>${una(p)?`<p class="un">${clp(una(p))} la porción. ${p.por.toLocaleString('es-CL')} porciones por envase${p.cp?', con '+p.cp+' cada una':''}.</p>`:p.cp?`<p class="un">${p.cp} por porción.</p>`:''}
 ${p.pack?`<ul class="tra">${[...new Set(p.pack)].map(i=>{const q=por(i),k=p.pack.filter(x=>x===i).length;return`<li>${foto(q)}<a href="${por(i).u}.html">${k>1?k+' x ':''}${q.marca} ${q.n}</a><span>${clp(q.p*k)}</span></li>`}).join('')}</ul>`:''}
 ${p.sab?`<fieldset class="sab"><legend>Sabor</legend><div class="chs">${p.sab.map((s,i)=>`<label><input type="radio" name="sab" value="${s}"${i?'':' checked'}><span>${s}</span></label>`).join('')}</div></fieldset>`:''}
 <div class="add"><div class="cant"><button data-n="-1" aria-label="Uno menos">−</button><output id="nn">1</output><button data-n="1" aria-label="Uno más">+</button></div><button class="btn" id="add"></button></div>
 <ul class="gar">${T.gar.map(g=>`<li><b>${g[0]}</b> ${g[1]}</li>`).join('')}</ul></div>`;
 const tot=()=>{$('#nn').textContent=n;$('#add').textContent=`Agregar al carro, ${clp(p.p*n)}`;};
 addEventListener('carro',tot);tot();
 $('#add').onclick=()=>agrega(p.id,n);$$('[data-n]').forEach(b=>b.onclick=()=>{n=Math.max(1,Math.min(9,n+ +b.dataset.n));tot()});
 const gr=$('#gr'),G=$$('[data-g]');G.forEach(b=>b.onclick=()=>gr.scrollTo({left:gr.clientWidth*b.dataset.g,behavior:'smooth'}));gr.onscroll=()=>{const k=Math.round(gr.scrollLeft/gr.clientWidth);G.forEach((b,i)=>b.setAttribute('aria-pressed',i===k))};
 const fj=document.createElement('div');fj.className='fija';fj.innerHTML=`<div class="w">${foto(p)}<p><b>${p.n}</b><span>${clp(p.p)}</span></p><button class="btn">Agregar al carro</button></div>`;document.body.append(fj);$('.btn',fj).onclick=()=>$('#add').click();new IntersectionObserver(([e])=>fj.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<200),{rootMargin:'0px 0px 100000px 0px'}).observe($('#add'));
 /* más abajo */
 const h=[];if(p.sp)h.push(`<section class="b-esp"><div class="w dos"><h2>Especificaciones</h2><table class="tab"><tbody>${Object.entries(p.sp).map(([a,b])=>`<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table></div></section>`);
 if(p.rs)h.push(`<section class="f-op" id="opiniones"><div class="w dos"><div><h2>Qué dicen quienes lo compraron</h2>${p.op?`<p class="gn"><b>${p.op[0].toFixed(1).replace('.',',')}</b>${estr(p.op[0])}</p>`:''}<p>${p.op?`${p.op[1].toLocaleString('es-CL')} opiniones en ${p.op[2]}. `:''}Las de nuestra tienda se suman con los primeros pedidos.</p></div><div class="lop">${p.rs.map(r=>`<figure>${estr(r[0])}<blockquote>${r[3]}</blockquote><figcaption>En ${r[2]}, ${r[1]}</figcaption></figure>`).join('')}</div></div></section>`);
 $('#mas').innerHTML=h.join('')+(window.fichaMarca?fichaMarca(p):'');if(window.trasFicha)trasFicha(p);
 const her=suelto.filter(x=>x.cat===p.cat&&x.id!==p.id),cz=(T.cruce[p.id]||T.cruce[p.cat]||[]).filter(i=>i!==p.id&&por(i));
 if(her.length>1&&!p.pack){const K=[p,...her.sort((a,b)=>Math.abs(a.p-p.p)-Math.abs(b.p-p.p)).slice(0,3)];$('#comparar').innerHTML=`<div class="w"><h2>Compáralo con los parecidos</h2><div class="cmp" tabindex="0" aria-label="Tabla para comparar"><table><thead><tr><td></td>${K.map((k,i)=>`<th scope="col"><a href="${k.u}.html">${foto(k)}<small>${i?k.marca:'Estás viendo este'}</small>${k.n}</a></th>`).join('')}</tr></thead><tbody>${T.comparar(K).map(r=>`<tr><th scope="row">${r[0]}</th>${r[1].map(x=>`<td>${x||'No informado'}</td>`).join('')}</tr>`).join('')}<tr><td></td>${K.map(k=>`<td><button class="btn b2 ch" data-mas="${k.id}">Agregar</button></td>`).join('')}</tr></tbody></table></div></div>`}else $('#comparar').remove();
 $('#otros [data-riel]').innerHTML=[...new Set([...cz.map(por),...her.slice(p.pack?0:3),...elige('ofertas'),...elige('bajo:30000')])].filter(x=>x!==p&&!x.grande).slice(0,8).map(card).join('');flechas()}

/* carro completo */
if($('#carro')){const dib=()=>{$('#carro').innerHTML=C.n()?`<h1>Tu carro</h1><div class="col2"><div><ul class="lins g">${C.L().map(linea).join('')}</ul>${cruza()}</div><aside class="res"><h2>Resumen</h2>${cuenta()}<a class="btn" href="pago.html">Ir a pagar</a></aside></div>`:`<div class="nada"><h1>Tu carro está vacío</h1><p>${T.nada}</p><a class="btn" href="productos.html">Ver productos</a></div>`};addEventListener('carro',dib)}
/* pago */
if($('#pago')){if(!C.n())location.replace('carro.html');const f=$('#pago'),dib=()=>{$('#mini').innerHTML=C.L().map(({p,n})=>`<li>${foto(p)}<span>${p.marca} ${p.n}${n>1?`<small>${n} unidades</small>`:''}</span><b>${clp(p.p*n)}</b></li>`).join('');$('#cta').innerHTML=cuenta(1);$('#pa').textContent=zona?'Pagar '+clp(C.tot()):'Pagar'};addEventListener('carro',dib);
 const rev=i=>{const m=!i.checkValidity();i.closest('.cam').classList.toggle('mal',m);i.setAttribute('aria-invalid',m);return!m},R=$$('input[required],select[required]',f);R.forEach(i=>{i.onblur=()=>i.value&&rev(i);i.oninput=()=>i.closest('.cam').classList.contains('mal')&&rev(i)});
 f.onsubmit=e=>{e.preventDefault();const M=R.filter(i=>!rev(i));if(M.length)return M[0].focus();location.href='gracias.html?medio='+encodeURIComponent(f.medio.value)}}
if($('#gracias')){zona=zona||T.envio[0];if(!C.n())T.ejemplo.forEach(i=>items[i]=1);$('#mini').innerHTML=C.L().map(({p,n})=>`<li>${foto(p)}<span>${p.marca} ${p.n}${n>1?`<small>${n} unidades</small>`:''}</span><b>${clp(p.p*n)}</b></li>`).join('');$('#cta').innerHTML=cuenta(1);$('#gp').textContent=U.get('medio')==='Transferencia'?`Falta la transferencia por ${clp(C.tot())}. Los datos van en el correo, y despachamos cuando llegue.`:'Te mandamos la boleta y el número de pedido por correo.';items={};pon('items',{})}
$$('form[data-msg]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const M=$$('[required]',f).filter(i=>{const m=!i.checkValidity();i.closest('.cam').classList.toggle('mal',m);return m});if(M.length)return M[0].focus();$('[role=status]',f).textContent=f.dataset.msg});
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
pinta();if(window.marca)marca();
if(parent!==window)parent.postMessage({vista:location.pathname.split('/').pop().replace('.html','')||'index'},'*');
