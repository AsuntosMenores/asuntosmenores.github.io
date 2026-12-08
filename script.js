const articles={
  nada:{category:'VIDA COTIDIANA',title:'Elogio de no hacer absolutamente nada.',body:['La tarde empezó sin grandes expectativas y, por una vez, estuvo a la altura. Había una silla libre, una sombra razonable y ninguna necesidad de convertir aquello en una experiencia.','Nos hemos acostumbrado a pedirle resultados incluso al descanso. Que si desconectar para volver con más fuerza. Que si aprovechar el tiempo libre. A lo mejor el tiempo libre podría, sencillamente, quedar libre.','Me senté. Alguien movió una tumbona al otro lado de la piscina. Durante unos minutos, ese fue todo el argumento. No hizo falta otro.']},
  silla:{category:'OBJETOS',title:'La silla de plástico tiene un plan.',body:['Nadie recuerda haberla comprado. Un verano apareció en la terraza y, desde entonces, ha presidido todas las conversaciones importantes y la mayoría de las otras.','Tiene una pata un poco torcida y una confianza absoluta en el porvenir. Cuando cae la tarde, alguien la acerca a la puerta. La calle hace el resto.','Quizá su plan sea ese: estar disponible. No parece una mala manera de pasar por el mundo.']},
  pan:{category:'COSTUMBRES',title:'Bajar a por pan también es un viaje.',body:['Son doscientos metros, pero nunca son los mismos. El escaparate cambia, el perro de la esquina envejece y alguien ha decidido pintar una puerta de un azul muy valiente.','Uno sale con una moneda y vuelve con una barra de pan y tres noticias del barrio que no aparecerán en ningún periódico.','Hay viajes que no necesitan maleta. A veces basta con acordarse de las llaves.']},
  domingo:{category:'OBSERVACIONES',title:'El domingo a las seis y media.',body:['La luz sigue ahí, pero ya está recogiendo sus cosas. En la cocina queda una taza y en la calle suena una persiana que alguien baja demasiado pronto.','El domingo a las seis y media tiene algo de sala de espera. Aún no es lunes, aunque el lunes haya empezado a dejar el abrigo en una silla.','Pongo café. No resuelve nada, pero le da a la tarde un pequeño trámite que cumplir.']},
  informacion:{category:'INFORMACIÓN INNECESARIA',title:'Nada urgente. Algo que contar.',body:['ASUNTOS MENORES nace como un blog personal para observar lo cotidiano con curiosidad, algo de humor y ninguna obligación de llegar a una gran conclusión.','Una revista de una sola mesa de redacción. Objetos, paseos, costumbres y esos detalles que se quedan dando vueltas cuando lo importante ya se ha ido.','Esta primera portada es una maqueta: los artículos son textos de muestra para probar el diseño y la experiencia de lectura. El negociado sigue en obras.']}
};
const articleDetails={
  nada:{number:'003',date:'2026-12-07',label:'7 DIC 2026',dek:'Hay tardes que no necesitan una conclusión. Basta con una silla, algo de sombra y la firme decisión de no mejorar como persona.',note:'Esta lectura no cuenta como una tarea pendiente.'},
  silla:{number:'002',date:'2026-12-06',label:'6 DIC 2026',dek:'Una pequeña investigación sobre el mueble que siempre acaba mirando a la calle.',note:'Se recomienda leer sentado. El material de la silla es indiferente.'},
  pan:{number:'001',date:'2026-12-03',label:'3 DIC 2026',dek:'Geografía sentimental de los doscientos metros de siempre.',note:'Para este viaje no hace falta activar la ubicación.'},
  domingo:{number:'000',date:'2026-11-29',label:'29 NOV 2026',dek:'Esa hora que no sabe muy bien a qué día pertenece.',note:'Puede leerse cualquier día. El domingo no se ofende.'}
};
articles.nada.body=[
  'La tarde empezó sin grandes expectativas y, por una vez, estuvo a la altura. Había una silla libre, una sombra razonable y ninguna necesidad de convertir aquello en una experiencia.',
  'Me senté sin llevarme un libro. Esto merece una aclaración: me gustan los libros. Pero aquella tarde no quería tener que responder, ni siquiera en silencio, a la pregunta de por dónde iba. Quería estar en un sitio sin ir por ninguna parte.',
  'Al otro lado de la piscina, alguien arrastró una tumbona unos centímetros. Comprobó la sombra, se volvió a levantar y la arrastró otros pocos. La operación le llevó un buen rato. Cuando terminó, todo parecía exactamente igual, aunque seguramente estaba mucho mejor.',
  'Nos hemos acostumbrado a pedirle resultados incluso al descanso. Que si desconectar para volver con más fuerza. Que si aprovechar el tiempo libre. A lo mejor el tiempo libre podría, sencillamente, quedar libre.',
  'Pensé en buscar el teléfono para mirar la hora. Estaba dentro de la bolsa, debajo de la toalla, y la toalla estaba cumpliendo una función estructural bastante delicada: impedía que la bolsa se cayera de la otra silla. Decidí no intervenir.',
  'El vaso dejó un círculo húmedo en el suelo. Una hormiga llegó hasta el borde, cambió de dirección y siguió con lo suyo. Se oyó una puerta. Después, durante un rato, solo el agua.',
  'No voy a decir que entonces comprendí algo. Sería cargarle a aquella tarde una responsabilidad que no había solicitado. Tampoco salí de allí convertido en una persona más serena. Al levantarme, me molestó encontrar una chancla debajo de la tumbona.',
  'Pero se hizo tarde sin que yo lo ayudara. Recogí la toalla, rescaté el teléfono y volví a casa. Cuando me preguntaron qué había hecho, dije que nada. Por una vez, la respuesta estaba completa.'
];
function renderArticle(){
  const key=new URLSearchParams(location.search).get('asunto')||'nada';
  if(!Object.hasOwn(articleDetails,key)){
    document.title='Asunto no encontrado — ASUNTOS MENORES';
    document.querySelector('#article-title').textContent='Este asunto se nos ha traspapelado.';
    document.querySelector('#article-dek').textContent='No encontramos ese artículo. En el archivo hay otros asuntos esperando su turno.';
    document.querySelector('.article-kicker').hidden=true;
    document.querySelector('.article-meta').hidden=true;
    document.querySelector('#article-photo').hidden=true;
    document.querySelector('.reading-layout').hidden=true;
    document.querySelector('.more-reading').hidden=true;
    return;
  }
  const article=articles[key],details=articleDetails[key];
  document.title='Asunto '+details.number+' · '+article.title+' — ASUNTOS MENORES';
  document.querySelector('#article-number').textContent='ASUNTO '+details.number;
  document.querySelector('meta[name="description"]').content=details.dek;
  document.querySelector('#article-category').textContent=article.category;
  document.querySelector('#article-title').textContent=article.title;
  document.querySelector('#article-dek').textContent=details.dek;
  const date=document.querySelector('#article-date');date.dateTime=details.date;date.textContent=details.label;
  const words=article.body.join(' ').split(/\s+/).length;
  document.querySelector('#article-time').textContent=Math.max(1,Math.ceil(words/180))+' MIN DE LECTURA';
  document.querySelector('#margin-note').textContent=details.note;
  document.querySelector('#article-photo').hidden=key!=='nada';
  const body=document.querySelector('#article-body');
  article.body.forEach((text,index)=>{
    if(key==='nada'&&index===4){const quote=document.createElement('blockquote');quote.textContent='A lo mejor el tiempo libre podría, sencillamente, quedar libre.';body.append(quote);}
    const p=document.createElement('p');p.textContent=text;body.append(p);
  });
  const related=document.querySelector('#related-articles');
  Object.keys(articleDetails).filter(id=>id!==key).slice(0,2).forEach(id=>{
    const link=document.createElement('a');link.href='articulo.html?asunto='+id;link.className='related-article';
    const category=document.createElement('span');category.className='related-category';
    const number=document.createElement('strong');number.className='issue-number';number.textContent='ASUNTO '+articleDetails[id].number;
    category.append(number,' '+articles[id].category);
    const title=document.createElement('h3');title.textContent=articles[id].title;
    const dek=document.createElement('p');dek.textContent=articleDetails[id].dek;
    link.append(category,title,dek);related.append(link);
  });
}
if(document.querySelector('#article-content')) renderArticle();
document.querySelectorAll('[data-asunto]').forEach(label=>{
  const details=articleDetails[label.dataset.asunto];
  if(details) label.textContent='ASUNTO '+details.number;
});

