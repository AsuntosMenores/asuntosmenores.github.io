const articles = {};
const articleDetails = {};
function renderArticle(){
  const key=new URLSearchParams(location.search).get('asunto')||'';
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
  document.querySelector('#article-photo').hidden=true;
  const body=document.querySelector('#article-body');
  article.body.forEach((text,index)=>{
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

