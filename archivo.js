const searchInput=document.querySelector('#archive-search');
const sortSelect=document.querySelector('#archive-sort');
const filterButtons=[...document.querySelectorAll('[data-category]')];
const resetButton=document.querySelector('#archive-reset');
const results=document.querySelector('#archive-results');
let selectedCategory='all';
const archiveKeys=Object.keys(articleDetails);
const normalize=text=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es');
document.querySelector('#archive-total').textContent=archiveKeys.length+' ASUNTOS DEBIDAMENTE ARCHIVADOS';
function renderArchive(){
  const query=normalize(searchInput.value.trim());
  const terms=query.split(/\s+/).filter(Boolean);
  const matches=archiveKeys.filter(key=>{
    const article=articles[key],details=articleDetails[key];
    const haystack=normalize(['asunto '+details.number,article.title,article.category,details.dek,...article.body].join(' '));
    return (selectedCategory==='all'||article.category===selectedCategory)&&terms.every(term=>haystack.includes(term));
  }).sort((a,b)=>sortSelect.value==='oldest'?articleDetails[a].date.localeCompare(articleDetails[b].date):articleDetails[b].date.localeCompare(articleDetails[a].date));
  const fragment=document.createDocumentFragment();
  let month='',list;
  matches.forEach(key=>{
    const article=articles[key],details=articleDetails[key];
    const monthKey=details.date.slice(0,7);
    if(monthKey!==month){
      month=monthKey;
      const section=document.createElement('section');section.className='archive-month';
      const heading=document.createElement('h2');
      const date=new Date(details.date+'T12:00:00');
      heading.append(new Intl.DateTimeFormat('es',{month:'long'}).format(date));
      const year=document.createElement('span');year.textContent=String(date.getFullYear());heading.append(year);
      list=document.createElement('ul');list.className='archive-list';
      section.append(heading,list);fragment.append(section);
    }
    const item=document.createElement('li');item.className='archive-item';
    const link=document.createElement('a');link.href='articulo.html?asunto='+key;
    const copy=document.createElement('div');
    const category=document.createElement('span');category.className='archive-item-category';
    const number=document.createElement('strong');number.className='issue-number';number.textContent='ASUNTO '+details.number;
    category.append(number,' '+article.category);
    const title=document.createElement('h3');title.textContent=article.title;
    const dek=document.createElement('p');dek.textContent=details.dek;
    copy.append(category,title,dek);
    const meta=document.createElement('div');meta.className='archive-item-meta';
    const date=document.createElement('time');date.dateTime=details.date;date.textContent=details.label;
    const time=document.createElement('span');time.textContent=Math.max(1,Math.ceil(article.body.join(' ').split(/\s+/).length/180))+' min de lectura';
    meta.append(date,time);link.append(copy,meta);item.append(link);list.append(item);
  });
  results.replaceChildren(fragment);
  document.querySelector('#archive-status').textContent=matches.length===archiveKeys.length&&!query&&selectedCategory==='all'?(archiveKeys.length?'Todo el fondo. Sin omisiones deliberadas.':'Todavía no hay asuntos publicados.'):matches.length+' '+(matches.length===1?'asunto encontrado.':'asuntos encontrados.');
  document.querySelector('#archive-empty').hidden=matches.length!==0;
  resetButton.hidden=!query&&selectedCategory==='all';
  filterButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.category===selectedCategory)));
}
searchInput.addEventListener('input',renderArchive);
sortSelect.addEventListener('change',renderArchive);
filterButtons.forEach(button=>button.addEventListener('click',()=>{selectedCategory=button.dataset.category;renderArchive()}));
resetButton.addEventListener('click',()=>{searchInput.value='';selectedCategory='all';renderArchive();searchInput.focus()});
renderArchive();
