const articles = {
  "el-proximo-sueldo-invita": {
    "category": "VIDA COTIDIANA",
    "title": "El próximo sueldo invita",
    "body": [
      "Hay una forma de administrar la economía que se parece bastante a jugar al Monopoly. Se compra una compañía eléctrica, se reserva una habitación en un hotel en Serrano y se confía en llegar a la siguiente vuelta con algún billete. Al pasar por la casilla de final de mes, el banco vuelve a repartir. Hasta entonces, suerte con los dados.",
      "La partida se complica cuando el próximo sueldo ya está invitando antes de haber llegado. Una cena por aquí, una escapada por allá y alguna responsabilidad, que también tiene la fea costumbre de costar dinero. Este mes se compensará con el siguiente. El siguiente, de momento, no ha presentado objeciones.",
      "Detrás de esas cuentas puede haber algo más que poco control del gasto. Está la sospecha de que los buenos momentos tienen fecha de caducidad y conviene aprovecharlos antes de que alguien venga a recogerlos.",
      "Un día las rodillas se darán de baja de los domingos de fútbol, las resacas ya darán pena y la improvisación quedará reservada para los viernes de 19 a 23. Con semejante pronóstico, quedarse en casa empieza a parecer una oportunidad perdida. Aunque apetezca quedarse en casa.",
      "Cada plan trae su pequeño argumento de urgencia: ahora que se puede, ahora que están todos, ahora que todavía aguantan las rodillas. Y entre el miedo a perderse algo y el de decepcionar a alguien, el próximo mes acaba pagando decisiones que apenas parecían decisiones.",
      "Con los primeros sueldos llegó cierta semisuficiencia. Desde entonces ha habido tiempo para descubrir que aquel final anunciado se retrasa. Siguen apareciendo experiencias y las rodillas continúan renovando su contrato. Algunas cosas se quedan por el camino, sí, pero la vida también sigue proponiendo otras.",
      "Eso permite mirar con algo de sospecha tanta despedida anticipada. A los 33 años, ¿ha pasado ya el último empalme antes de atender las responsabilidades, el último Almirante con Coca-Cola, el último entreno sin calentar? Esos últimos días, ¿llegan o a veces los decidimos nosotros? Tampoco hace falta comprobarlo todo este fin de semana.",
      "Si todavía quedan planes por llegar, quizá no sea necesario aceptar cada uno como si fuese el último. Se puede gastar en lo que apetece y dejar pasar lo que no, incluso cuando venga acompañado de un «venga, que nunca te apuntas». También se puede guardar dinero para esos planes de ser un poco menos semisuficiente, sin sentir que la vida está ocurriendo en otra parte.",
      "Al final, ir tranquilo y haber elegido también forman parte del placer. Que invite el próximo sueldo, si le toca. Pero que al menos pueda elegir la mesa."
    ]
  }
};
const articleDetails = {
  "el-proximo-sueldo-invita": {
    "number": "000",
    "date": "2026-12-08",
    "label": "8 DIC 2026",
    "dek": "Hay meses que se gastan antes de empezar. Basta con una cena, otra ronda y la tranquilidad de que ese problema lo tendrá una persona que todavía no eres.",
    "note": "",
    "image": "assets/el-proximo-sueldo-invita.png",
    "imageAlt": "Un descapotable rojo con la puerta abierta y una larga tira de recibos que cae desde el asiento hasta la acera, junto a la mesa de una terraza.",
    "imageCaption": "El mes que viene aún no lo sabe.",
    "imageWidth": 1264,
    "imageHeight": 843
  }
};
function articleUrl(key){
  return 'asunto-'+articleDetails[key].number+'-'+key+'.html';
}
function renderArticle(){
  const pageKey=document.body.dataset.article;
  const key=pageKey||new URLSearchParams(location.search).get('asunto')||'el-proximo-sueldo-invita';
  if(!Object.hasOwn(articleDetails,key)){
    document.title='Asunto no encontrado — ASUNTOS MENORES';
    document.querySelector('#article-title').textContent='Este asunto se nos ha traspapelado.';
    document.querySelector('#article-dek').textContent='Este artículo no está disponible. Puedes volver a la portada o consultar el archivo.';
    document.querySelector('.article-kicker').hidden=true;
    document.querySelector('.article-meta').hidden=true;
    document.querySelector('#article-photo').hidden=true;
    document.querySelector('.reading-layout').hidden=true;
    document.querySelector('.more-reading').hidden=true;
    document.querySelector('.article-end').hidden=true;
    return;
  }
  // Keep shared links working; measure only the destination, once it loads.
  if(!pageKey){
    location.replace(articleUrl(key)+location.hash);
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
  document.querySelector('.margin-note').hidden=!details.note;
  document.querySelector('#article-photo').hidden=true;
  const body=document.querySelector('#article-body');
  article.body.forEach((text,index)=>{
    const p=document.createElement('p');p.textContent=text;body.append(p);
    if(index===0&&details.image){
      const figure=document.createElement('figure');figure.className='article-photo article-photo-inline';
      const image=document.createElement('img');image.src=details.image;image.alt=details.imageAlt;
      image.width=details.imageWidth;image.height=details.imageHeight;image.style.filter='none';
      const caption=document.createElement('figcaption');caption.textContent=details.imageCaption;
      figure.append(image,caption);body.append(figure);
    }
  });
  const related=document.querySelector('#related-articles');
  document.querySelector('.more-reading').hidden=Object.keys(articleDetails).length<2;
  Object.keys(articleDetails).filter(id=>id!==key).slice(0,2).forEach(id=>{
    const link=document.createElement('a');link.href=articleUrl(id);link.className='related-article';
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

