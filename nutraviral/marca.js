/* La mancha conectada: puntos unidos por cuellos cóncavos, geometría exacta (arcos tangentes a los dos círculos). Es la firma pop de Nutraviral. */
const Mancha={
 cuello(a,b,R){const dx=b.x-a.x,dy=b.y-a.y,D=Math.hypot(dx,dy),A=a.r+R,B=b.r+R;if(D>=A+B||D<=Math.abs(a.r-b.r))return'';
  const u=(A*A-B*B+D*D)/(2*D),h2=A*A-u*u;if(h2<=0)return'';const h=Math.sqrt(h2);if(h<=R+1)return'';
  const ex=dx/D,ey=dy/D,nx=-ey,ny=ex,c=s=>({x:a.x+ex*u+nx*h*s,y:a.y+ey*u+ny*h*s}),t=(p,q)=>({x:q.x+(p.x-q.x)*q.r/(q.r+R),y:q.y+(p.y-q.y)*q.r/(q.r+R)}),C=c(1),E=c(-1),f=p=>p.x.toFixed(1)+' '+p.y.toFixed(1),a1=t(C,a),b1=t(C,b),a2=t(E,a),b2=t(E,b);
  return`M${f(a1)}A${R} ${R} 0 0 1 ${f(b1)}L${f(b2)}A${R} ${R} 0 0 1 ${f(a2)}Z`},
 punto(p){const r=p.r;return`M${(p.x-r).toFixed(1)} ${p.y.toFixed(1)}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`},
 /* nodos [[x,y,r]…], uniones [[i,j,R]…] */
 trazo(N,U){const n=N.map(([x,y,r])=>({x,y,r}));return n.map(this.punto).join('')+U.map(([i,j,R])=>this.cuello(n[i],n[j],R||Math.min(n[i].r,n[j].r)*1.25)).join('')},
 /* familias de la lámina: una rama en X, una cadena y un racimo */
 F:{rama:[[[60,70,60],[250,150,58],[230,330,66],[420,360,58],[470,170,52],[80,300,46]],[[0,1,70],[1,2,56],[2,3,70],[1,4,86],[2,5,40]]],
    cadena:[[[70,240,70],[250,180,56],[400,290,78],[590,240,54],[690,90,66]],[[0,1,60],[1,2,70],[2,3,64],[3,4,60]]],
    racimo:[[[200,200,120],[430,130,78],[600,250,60],[330,420,86],[90,430,56],[520,440,50]],[[0,1,90],[1,2,60],[0,3,90],[0,4,90],[3,5,60]]]},
 poner(){document.querySelectorAll('svg[data-mancha]').forEach(s=>{const[k,c='currentColor']=s.dataset.mancha.split(',');s.setAttribute('viewBox',{hero:"0 0 760 660",rama:"0 0 530 430",cadena:'0 0 760 372',racimo:'0 0 665 510'}[k]);s.setAttribute('aria-hidden','true');s.innerHTML=`<path fill="${c}" d="${this.trazo(...this.F[k])}"/>`})}};
Mancha.F.hero=[[[250,300,196],[560,150,112],[600,470,128],[90,80,70],[60,520,84],[350,590,64]],[[0,1,110],[0,2,110],[0,3,80],[0,4,86],[4,5,70],[5,2,80]]];
/* Lo propio de Nutraviral: precio por porción y etiqueta con lupa */
T.comparar=K=>[['Precio',K.map(k=>clp(k.p))],['Cada porción',K.map(k=>una(k)&&clp(una(k)))],['Porciones',K.map(k=>k.por)],['Por porción',K.map(k=>k.cp)],['Contenido',K.map(k=>k.neto)],['Formato',K.map(k=>T.formas[k.forma])],['Opiniones',K.map(k=>k.op&&`${String(k.op[0].toFixed(1)).replace('.',',')} de 5 (${k.op[1]})`)]].filter(r=>r[1].filter(Boolean).length>1);
const LEY={creatina:'No recomendable para menores de 15 años, ni en embarazo o lactancia.',entreno:'No recomendable para menores de 15 años, ni en embarazo o lactancia.'},ley=p=>['proteina','snacks'].includes(p.cat)?'Alimento para deportistas. Revisa ingredientes y alérgenos en el envase.':LEY[p.cat]||'Suplemento alimentario. Su uso no es recomendable para menores de 8 años, embarazadas y nodrizas, salvo indicación profesional competente, y no reemplaza una alimentación balanceada.';
/* la lupa sigue al puntero y agranda la etiqueta de verdad */
function lupa(c,p){c.innerHTML=`<img src="p/${p.etq}" alt="Etiqueta en español de ${p.marca} ${p.n}"><i></i>`;const g=$('img',c),l=$('i',c),z=2.1,R=115,va=(x,y)=>{const a=g.getBoundingClientRect(),b=c.getBoundingClientRect(),k=Math.min((a.width-28)/g.naturalWidth,(a.height-28)/g.naturalHeight),w=g.naturalWidth*k,h=g.naturalHeight*k,ox=a.left-b.left+(a.width-w)/2,oy=a.top-b.top+(a.height-h)/2;l.style.cssText=`left:${x-R}px;top:${y-R}px;background-image:url(p/${p.etq});background-size:${w*z}px ${h*z}px;background-position:${R-9-(x-ox)*z}px ${R-9-(y-oy)*z}px`};
 const ini=()=>va(c.clientWidth*.5,c.clientHeight*.38);g.complete?ini():g.onload=ini;c.onpointermove=c.onpointerdown=e=>{const b=c.getBoundingClientRect();va(e.clientX-b.left,e.clientY-b.top)}}
function barras(){const o=$('#barras');if(!o)return;let k='un';const L=suelto.filter(p=>p.cat==='creatina').map(p=>({...p,un:una(p)}));
 const dib=()=>{const antes=Object.fromEntries($$('li',o).map(l=>[l.dataset.i,l.getBoundingClientRect().top])),mx=Math.max(...L.map(p=>p[k]));L.sort((a,b)=>a[k]-b[k]);
  if(!o.children.length)o.innerHTML=L.map(p=>`<li data-i="${p.id}"><img src="p/${p.id}-r.webp" alt="" loading="lazy"><p><a href="${p.u}.html"><b>${p.marca}</b>${p.n}</a><br><small>${p.por} porciones, ${p.neto}</small></p><div class="v"><i style="width:0"></i><span></span></div><button class="btn ch" data-mas="${p.id}" aria-label="Agregar ${p.marca} ${p.n}">Agregar</button></li>`).join('');
  L.forEach((p,n)=>{const l=$(`[data-i="${p.id}"]`,o);o.append(l);l.classList.toggle('m',!n);$('span',l).textContent=clp(p[k]);requestAnimationFrame(()=>$('.v i',l).style.width=p[k]/mx*82+'%');const d=antes[p.id]-l.getBoundingClientRect().top;if(d){l.style.transition='none';l.style.transform=`translateY(${d}px)`;l.offsetWidth;l.style.transition='';l.style.transform=''}})};
 $$('[data-cp]').forEach(b=>b.onclick=()=>{k=b.dataset.cp;$$('[data-cp]').forEach(x=>x.setAttribute('aria-pressed',x===b));dib()});
 dib()}
function marca(){Mancha.poner();barras();const e=$('#ech');if(e){const L=['now-creatina','kirkland-omega','ghost-whey','now-magnesio','foodtech-multi'].map(por),va=p=>{lupa($('#lente'),p);$$('button',e).forEach(b=>b.setAttribute('aria-pressed',b.dataset.e===p.id));$('#ebt').textContent='Ver '+p.marca+' '+p.n.toLowerCase();$('#ebt').href=p.u+'.html'};e.innerHTML=L.map(p=>`<button data-e="${p.id}">${CAT[p.cat].n==='Proteína'?'Proteína':p.n.split(' ').slice(0,3).join(' ')}</button>`).join('');e.onclick=x=>{const b=x.target.closest('button');if(b)va(por(b.dataset.e))};va(L[0])}
 /* el brote celebra cuando entra algo al carro */
 const f=$('#d-carro .ft');let n=C.n();addEventListener('carro',()=>{const m=C.n();$$('.brote').forEach(x=>x.remove());if(m>n&&f){const i=new Image;i.src='img/pose-caja.png';i.alt='';i.className='brote';f.append(i)}n=m})}
window.fichaMarca=p=>p.etq?`<section class="f-et"><div class="w"><div><h2>La etiqueta completa</h2><p class="avi">${ley(p)}</p><img class="lup" src="img/pose-lupa.png" alt=""></div><div class="lente" id="fl"></div></div></section>`:`<section><div class="w"><p class="avi" style="margin:0">${ley(p)}</p></div></section>`;
window.trasFicha=p=>{if(p.etq)lupa($('#fl'),p)};
