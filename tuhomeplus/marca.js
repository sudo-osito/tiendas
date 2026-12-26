/* Lo propio de Tuhomeplus: qué se compara en cada ficha */
T.comparar=K=>[['Precio',K.map(k=>clp(k.p))],['Capacidad',K.map(k=>k.sp?.Capacidad||k.sp?.['Capacidad de lavado']||k.sp?.Jarra||k.sp?.Pantalla)],['Potencia',K.map(k=>k.sp?.Potencia)],['Ancho',K.map(k=>k.med&&cms(k.med[0]))],['Alto',K.map(k=>k.med&&cms(k.med[2]))],['Fondo',K.map(k=>k.med&&cms(k.med[1]))],['Opiniones',K.map(k=>k.op&&`${String(k.op[0].toFixed(1)).replace('.',',')} de 5`)]].filter(r=>r[1].filter(Boolean).length>1);
const cms=n=>String(Math.round(n*10)/10).replace('.',',')+' cm';
