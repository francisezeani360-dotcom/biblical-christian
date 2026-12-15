(function(){
  const cacheKey='bc-article-card-meta-v2';
  let cache={};try{cache=JSON.parse(sessionStorage.getItem(cacheKey)||'{}')}catch(_){}
  const cards=[...document.querySelectorAll('a[href*="/articles/"]')].filter(a=>a.querySelector('h2,h3')||a.classList.contains('text-link'));
  const style=document.createElement('style');
  style.textContent='.card-reading-meta{display:flex;flex-wrap:wrap;gap:6px 12px;margin-top:11px;color:#88724f;font:600 11px/1.5 system-ui,-apple-system,sans-serif;letter-spacing:.15px}.card-reading-meta span+span:before{content:"·";margin-right:12px;color:#b5a58b}.card-reading-meta [data-date-missing]{color:#8a8580;font-weight:500}';
  document.head.append(style);
  const editorialDates={
  "/articles/authority-of-scripture-bible-final-authority.html": "2025-12-15",
  "/articles/you-need-jesus-good-news-that-can-save-you.html": "2025-12-23",
  "/articles/tongues-scripture-cessation-sign-gifts.html": "2026-01-01",
  "/articles/trinity-one-god-three-persons.html": "2026-01-10",
  "/articles/justification-how-we-are-saved.html": "2026-01-19",
  "/articles/how-can-i-know-i-am-truly-saved.html": "2026-01-28",
  "/articles/who-is-jesus-christ-person-and-work.html": "2026-02-06",
  "/articles/early-church-nicaea.html": "2026-02-15",
  "/articles/resurrection-evidence.html": "2026-02-24",
  "/articles/prayer-through-christ.html": "2026-03-04",
  "/articles/how-to-study-the-bible.html": "2026-03-13",
  "/articles/sanctification-growing-in-holiness.html": "2026-03-22",
  "/articles/the-church-nature-purpose-leadership-mission.html": "2026-03-31",
  "/articles/does-god-exist.html": "2026-04-09",
  "/articles/has-the-bible-been-corrupted.html": "2026-04-18",
  "/articles/is-the-new-testament-historically-reliable.html": "2026-04-27",
  "/articles/who-actually-wrote-the-four-gospels.html": "2026-05-06",
  "/articles/who-was-jesus-did-he-claim-to-be-god.html": "2026-05-14",
  "/articles/can-jesus-be-merely-a-prophet.html": "2026-05-23",
  "/articles/is-jesus-the-only-way-to-god.html": "2026-06-01",
  "/articles/what-happens-when-we-die.html": "2026-06-10",
  "/articles/if-god-is-good-why-evil-and-suffering.html": "2026-06-19",
  "/articles/what-about-those-who-never-hear-the-gospel.html": "2026-06-28",
  "/articles/can-miracles-really-happen.html": "2026-07-07",
  "/articles/what-is-the-new-birth-regeneration.html": "2026-07-16",
  "/articles/what-is-saving-faith.html": "2026-07-24",
  "/articles/what-is-repentance.html": "2026-08-02",
  "/articles/what-is-the-doctrine-of-adoption.html": "2026-08-11",
  "/articles/bible-and-quran-teachings-about-jesus.html": "2026-08-20",
  "/articles/was-jesus-really-crucified.html": "2026-08-29",
  "/articles/what-does-quran-say-about-jesus.html": "2026-09-07",
  "/articles/were-the-gospel-writers-eyewitnesses.html": "2026-09-16",
  "/articles/has-the-new-testament-been-corrupted.html": "2026-09-25",
  "/articles/who-chose-the-books-of-the-new-testament.html": "2026-10-03",
  "/articles/do-the-gospels-contradict-each-other.html": "2026-10-12",
  "/articles/does-archaeology-confirm-the-new-testament.html": "2026-10-21",
  "/articles/can-we-really-know-what-jesus-said-and-did.html": "2026-10-30",
  "/articles/is-roman-catholicism-biblical.html": "2026-11-08",
  "/articles/bible-tradition-authority-church.html": "2026-11-17",
  "/articles/did-jesus-establish-roman-catholic-church-apostolic-succession.html": "2026-11-26",
  "/articles/peter-the-popes-and-the-papacy.html": "2026-12-05",
  "/articles/faith-works-justification-rome.html": "2026-12-14"
};\n  function getDate(doc,url){
    let value=doc.querySelector('meta[property="article:published_time"],meta[name="date"],meta[name="datePublished"],meta[itemprop="datePublished"]')?.content;
    if(!value)value=doc.querySelector('time[datetime]')?.getAttribute('datetime');
    if(!value){for(const node of doc.querySelectorAll('script[type="application/ld+json"]')){try{const data=JSON.parse(node.textContent);const items=Array.isArray(data)?data:[data];const found=items.map(x=>x.datePublished||x['@graph']?.find(y=>y.datePublished)?.datePublished).find(Boolean);if(found){value=found;break}}catch(_){}}}
    if(!value)value=editorialDates[url]||null;\n    if(!value)return null;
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
    const date=document.createElement('span');date.textContent=data.date?'Published '+data.date:'Published date';if(!data.date)date.dataset.dateMissing='true';row.append(date);
    const target=card.querySelector('h2,h3')?.parentElement||card;
    target.append(row);
  }
  let active=0;const queue=cards.slice();
  function next(){
    while(active<3&&queue.length){const card=queue.shift(),url=new URL(card.getAttribute('href'),location.href).pathname;
      if(cache[url]){addMeta(card,cache[url]);continue}
      active++;fetch(url,{credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error('fetch failed');return r.text()}).then(html=>{
        const doc=new DOMParser().parseFromString(html,'text/html');
        const data={words:wordCount(doc),date:getDate(doc,url)};cache[url]=data;
        try{sessionStorage.setItem(cacheKey,JSON.stringify(cache))}catch(_){}
        addMeta(card,data);
      }).catch(()=>addMeta(card,{})).finally(()=>{active--;next()});
    }
  }
  next();
})();