(function(){
 const meta=name=>document.querySelector('meta[name="'+name+'"]')?.content?.trim()||'';
 const published=meta('article:published'),modified=meta('article:modified'),note=meta('article:history-note'),source=meta('article:history-url');
 if(!published&&!modified&&!note)return;
 const main=document.querySelector('main');if(!main||document.querySelector('.article-history'))return;
 const parse=value=>{const d=new Date(value+'T00:00:00Z');return Number.isNaN(d.getTime())?null:d};
 const fmt=value=>{const d=parse(value);return d?new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(d):''};
 const section=document.createElement('section');section.className='article-history';section.setAttribute('aria-label','Article publication and revision history');
 const heading=document.createElement('h2');heading.textContent='Publication & revision history';
 const details=document.createElement('dl');
 const add=(label,value)=>{if(!value)return;const wrap=document.createElement('div');const dt=document.createElement('dt');dt.textContent=label;const dd=document.createElement('dd');dd.textContent=fmt(value)||value;wrap.append(dt,dd);details.append(wrap)};
 add('First published',published);add('Last substantially revised',modified);
 section.append(heading,details);
 if(note){const p=document.createElement('p');p.className='article-history-note';p.textContent=note;section.append(p)}
 if(source){const a=document.createElement('a');a.href=source;a.target='_blank';a.rel='noopener noreferrer';a.textContent='View the publication record on GitHub';section.append(a)}
 const style=document.createElement('style');style.textContent='.article-history{margin:30px 0;padding:20px 23px;background:#f0ece5;border:1px solid #e1d9cc;border-left:4px solid #93663e;border-radius:5px;color:#344454;font:13px/1.65 system-ui,-apple-system,Segoe UI,Arial,sans-serif}.article-history h2{margin:0 0 13px;color:#253746;font:700 16px/1.4 system-ui,Arial,sans-serif}.article-history dl{display:flex;flex-wrap:wrap;gap:10px 28px;margin:0}.article-history dl div{min-width:145px}.article-history dt{font-weight:700;color:#344454}.article-history dd{margin:2px 0 0;color:#536273}.article-history-note{margin:12px 0 0!important;font:13px/1.65 system-ui,Arial,sans-serif!important;color:#536273!important}.article-history a{display:inline-block;margin-top:9px;color:#80532e;font-weight:650;text-decoration:underline;text-underline-offset:3px}body.reader-dark .article-history{background:#1c2934;border-color:#40515e;color:#dce4e9}body.reader-dark .article-history h2,body.reader-dark .article-history dt,body.reader-dark .article-history dd,body.reader-dark .article-history .article-history-note{color:#dce4e9!important}body.reader-dark .article-history a{color:#e7c79e!important}@media(max-width:520px){.article-history dl{display:grid;grid-template-columns:1fr}}';document.head.append(style);
 const intro=main.querySelector('.intro');if(intro)intro.insertAdjacentElement('afterend',section);else{const toc=main.querySelector('.toc');if(toc)toc.insertAdjacentElement('afterend',section);else main.insertBefore(section,main.firstChild)}
})();