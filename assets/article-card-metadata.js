(function(){
  const cacheKey='bc-article-card-meta-v1';
  let cache={};try{cache=JSON.parse(sessionStorage.getItem(cacheKey)||'{}')}catch(_){}
  const cards=[...document.querySelectorAll('a[href*="/articles/"]')].filter(a=>a.querySelector('h2,h3')||a.classList.contains('text-link'));
  const style=document.createElement('style');
  style.textContent='.card-reading-meta{display:flex;flex-wrap:wrap;gap:6px 12px;margin-top:11px;color:#88724f;font:600 11px/1.5 system-ui,-apple-system,sans-serif;letter-spacing:.15px}.card-reading-meta span+span:before{content:"·";margin-right:12px;color:#b5a58b}.card-reading-meta [data-date-missing]{color:#8a8580;font-weight:500}';
  document.head.append(style);
  function getDate(doc){
    let value=doc.querySelector('meta[property="article:published_time"],meta[name="date"],meta[name="datePublished"],meta[itemprop="datePublished"]')?.content;
    if(!value)value=doc.querySelector('time[datetime]')?.getAttribute('datetime');
    if(!value){for(const node of doc.querySelectorAll('script[type="application/ld+json"]')){try{const data=JSON.parse(node.textContent);const items=Array.isArray(data)?data:[data];const found=items.map(x=>x.datePublished||x['@graph']?.find(y=>y.datePublished)?.datePublished).find(Boolean);if(found){value=found;break}}catch(_){}}}
    if(!value)return null;
    const date=new Date(value);return Number.isNaN(date.getTime())?null:new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(date);
  }
  function wordCount(doc){
    const root=doc.querySelector('main')||doc.querySelector('article')||doc.body;
    const copy=root.cloneNode(true);
    copy.querySelectorAll('nav,.toc,.refs,script,style,noscript,footer,button,[aria-hidden="true"]').forEach(n=>n.remove());
    return (copy.textContent||'').trim().split(/\s+/).filter(Boolean).length;
  }
  function addMeta(card,data){
    if(card.querySelector('.card-reading-meta'))return;
    const row=document.createElement('span');row.className='card-reading-meta';
    const read=document.createElement('span');read.textContent=data.words?Math.max(1,Math.ceil(data.words/225))+' min read':'Reading time unavailable';row.append(read);
    const date=document.createElement('span');date.textContent=data.date?'Published '+data.date:'Publication date not recorded';if(!data.date)date.dataset.dateMissing='true';row.append(date);
    const target=card.querySelector('h2,h3')?.parentElement||card;
    target.append(row);
  }
  let active=0;const queue=cards.slice();
  function next(){
    while(active<3&&queue.length){const card=queue.shift(),url=new URL(card.getAttribute('href'),location.href).pathname;
      if(cache[url]){addMeta(card,cache[url]);continue}
      active++;fetch(url,{credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error('fetch failed');return r.text()}).then(html=>{
        const doc=new DOMParser().parseFromString(html,'text/html');
        const data={words:wordCount(doc),date:getDate(doc)};cache[url]=data;
        try{sessionStorage.setItem(cacheKey,JSON.stringify(cache))}catch(_){}
        addMeta(card,data);
      }).catch(()=>addMeta(card,{})).finally(()=>{active--;next()});
    }
  }
  next();
})();