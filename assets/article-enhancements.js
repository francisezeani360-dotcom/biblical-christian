(function(){const main=document.querySelector('main');if(!main)return;
/* Shared site navigation: keep the article's own title banner directly beneath it. */
if(!document.querySelector('.bc-site-header')){
 const chrome=document.createElement('link');chrome.rel='stylesheet';chrome.href='/assets/site-chrome.css';document.head.append(chrome);
 const header=document.createElement('header');header.className='bc-site-header';
 header.innerHTML='<div class="bc-shell bc-nav"><a class="bc-brand" href="/" aria-label="Biblical Christian home"><span><strong>Biblical Christian</strong><small>Rooted in Scripture · Grounded in truth</small></span></a><nav aria-label="Main navigation"><a href="/start-here.html">Start here</a><a href="/#articles">Articles</a><a href="/#subjects">Study topics</a><a href="/search.html">Search</a><a href="/resources.html">Resources</a><details><summary>About</summary><div class="bc-menu"><a href="/about.html">What we believe</a><a href="/author/francis-ezeani.html">Author</a><a href="/contact.html">Contact</a></div></details></nav></div>';
 const hero=document.querySelector('header.hero');if(hero)hero.insertAdjacentElement('beforebegin',header);else document.body.insertBefore(header,document.body.firstChild);
}
const toc=document.querySelector('.toc');if(toc){toc.setAttribute('aria-label','Article contents');toc.classList.add('article-contents')}
/* Use the same footer as the homepage and secondary pages. */
const foot=document.querySelector('footer');
if(foot&&!foot.classList.contains('bc-site-footer')){
 const shared=document.createElement('footer');shared.className='bc-site-footer';
 shared.innerHTML='<div class="bc-shell"><a class="bc-footer-brand" href="/">Biblical Christian</a><nav aria-label="Footer navigation"><a href="/start-here.html">Start here</a><a href="/about.html">What we believe</a><a href="/author/francis-ezeani.html">Author</a><a href="/search.html">Search</a><a href="/scripture-index.html">Scripture index</a><a href="/resources.html">Resources</a><a href="/contact.html">Contact</a><a href="/scripture-copyright.html">Scripture copyright</a></nav><div class="bc-footer-bottom"><span>Rooted in Scripture. Grounded in truth.</span><span>© <span class="bc-current-year">2026</span> Biblical Christian · <a href="#top" class="bc-back-top">Back to top ↑</a></span></div></div>';
 foot.replaceWith(shared);shared.querySelector('.bc-current-year').textContent=new Date().getFullYear();
}function addAuthorByline(){
 const hero=document.querySelector('.hero');
 if(!hero||hero.querySelector('.author-byline'))return;
 const line=document.createElement('div');
 line.className='author-byline';
 line.innerHTML='<span>By <a href="/author/francis-ezeani.html">Francis Ezeani</a></span><span>Founder &amp; Author, Biblical Christian</span>';
 const meta=hero.querySelector('.meta');
 if(meta)meta.insertAdjacentElement('afterend',line);
 else {const subtitle=hero.querySelector('.subtitle');if(subtitle)subtitle.insertAdjacentElement('afterend',line);else hero.append(line);}
}
addAuthorByline();
const style=document.createElement('style');style.textContent='.reading-tools{margin:25px 0;padding:18px 22px;background:#fff;border:1px solid #e5e2da}.reading-tools summary{cursor:pointer;font-weight:700;color:#806238}.reading-tools ol{columns:2;margin:14px 0 0;padding-left:20px}.reading-tools li{break-inside:avoid;margin:5px 0;font-size:13px}.reading-tools a,.site-links a{color:#d8bd8d}.site-links{margin-top:14px;font-size:12px}@media(max-width:620px){.reading-tools ol{columns:1}}';style.textContent+=".article-navigation{margin:54px 0 30px;padding-top:28px;border-top:1px solid #e4e5e3}.article-sequence,.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.sequence-card,.related-card{display:flex;flex-direction:column;gap:8px;padding:19px 20px;background:#fff;border:1px solid #e4e5e3;border-radius:10px;text-decoration:none;color:#253746;min-width:0;transition:border-color .18s,transform .18s}.sequence-card:hover,.related-card:hover{border-color:#a77b4e;transform:translateY(-2px)}.sequence-card span,.related-card span{font:700 11px/1.4 system-ui,Arial,sans-serif;letter-spacing:.09em;text-transform:uppercase;color:#93663e}.sequence-card strong,.related-card strong{font:700 16px/1.45 system-ui,Arial,sans-serif}.sequence-card.next{text-align:right}.article-navigation>h2{font-size:1.65rem;margin:34px 0 16px}.related-card p{font:14px/1.6 system-ui,Arial,sans-serif;color:#5e6c78;margin:0}.related-grid{grid-template-columns:repeat(3,minmax(0,1fr))}@media(max-width:680px){.related-grid{grid-template-columns:1fr}.article-sequence{gap:9px}.sequence-card{padding:14px}.sequence-card strong{font-size:14px}}";document.head.append(style)
function addArticleNavigation(){
 const main=document.querySelector('main');
 if(!main||document.querySelector('.article-navigation'))return;
 const load=()=>{if(!Array.isArray(window.LIBRARY))return;
 const current=location.pathname;
 const index=window.LIBRARY.findIndex(item=>item.url===current);
 if(index<0)return;
 const entries=window.LIBRARY;
 const previous=entries[index-1],next=entries[index+1];
 const section=document.createElement('section');
 section.className='article-navigation';
 section.setAttribute('aria-label','Article navigation');
 const nav=document.createElement('div');nav.className='article-sequence';
 const make=(item,label,side)=>{const a=document.createElement('a');a.className='sequence-card '+side;a.href=item?item.url:'/resources.html';const small=document.createElement('span');small.textContent=label;const title=document.createElement('strong');title.textContent=item?item.title:(side==='previous'?'Browse study resources':'Browse study resources');a.append(small,title);return a};
 nav.append(make(previous,'← Previous article','previous'),make(next,'Next article →','next'));
 section.append(nav);
 const words=s=>new Set((s||'').toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>3));
 const own=entries[index], ownTags=words(own.tags+' '+own.passages);
 const related=entries.map((item,i)=>({item,i,score:(item.category===own.category?3:0)+[...words(item.tags+' '+item.passages)].filter(w=>ownTags.has(w)).length})).filter(x=>x.i!==index).sort((a,b)=>b.score-a.score).slice(0,3);
 const heading=document.createElement('h2');heading.textContent='Continue studying';section.append(heading);
 const grid=document.createElement('div');grid.className='related-grid';
 related.forEach(({item})=>{const a=document.createElement('a');a.className='related-card';a.href=item.url;const category=document.createElement('span');category.textContent=item.category;const title=document.createElement('strong');title.textContent=item.title;const desc=document.createElement('p');desc.textContent=item.description;a.append(category,title,desc);grid.append(a)});
 section.append(grid);
 const refs=main.querySelector('.refs');
 if(refs)refs.insertAdjacentElement('afterend',section);else main.append(section);
 };
 if(Array.isArray(window.LIBRARY)){load();return}
 const script=document.createElement('script');script.src='/assets/library.js';script.onload=load;document.head.append(script);
}
addArticleNavigation();

function addShareTools(){
 const main=document.querySelector('main');
 if(!main||document.querySelector('.article-share'))return;
 const title=document.querySelector('h1')?.textContent?.trim()||document.title;
 const url=location.href.split('#')[0];
 const encodedUrl=encodeURIComponent(url),encodedTitle=encodeURIComponent(title);
 const section=document.createElement('section');section.className='article-share';section.setAttribute('aria-label','Share this article');
 const heading=document.createElement('strong');heading.textContent='Found this helpful? Share it.';
 const copy=document.createElement('button');copy.type='button';copy.textContent='Copy link';
 const native=document.createElement('button');native.type='button';native.textContent='Share';
 const whatsapp=document.createElement('a');whatsapp.href='https://wa.me/?text='+encodedTitle+'%20'+encodedUrl;whatsapp.target='_blank';whatsapp.rel='noopener noreferrer';whatsapp.textContent='WhatsApp';
 const facebook=document.createElement('a');facebook.href='https://www.facebook.com/sharer/sharer.php?u='+encodedUrl;facebook.target='_blank';facebook.rel='noopener noreferrer';facebook.textContent='Facebook';
 const status=document.createElement('span');status.className='share-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(url);status.textContent='Link copied.'}catch(e){const field=document.createElement('textarea');field.value=url;field.setAttribute('readonly','');field.style.position='absolute';field.style.left='-9999px';document.body.append(field);field.select();const ok=document.execCommand('copy');field.remove();status.textContent=ok?'Link copied.':'Copy unavailable — use your browser address bar.'}});
 native.addEventListener('click',async()=>{if(navigator.share){try{await navigator.share({title,text:'Read this article from Biblical Christian:',url})}catch(e){if(e.name!=='AbortError')status.textContent='Sharing was not completed.'}}else{copy.click()}});
 section.append(heading,native,copy,whatsapp,facebook,status);
 const refs=main.querySelector('.refs');
 if(refs)refs.insertAdjacentElement('afterend',section);else main.append(section);
 const style=document.createElement('style');style.textContent='.article-share{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin:34px 0 22px;padding:19px 21px;background:#f0ece5;border:1px solid #e1d9cc;border-radius:10px;font:13px/1.5 system-ui,-apple-system,Segoe UI,Arial,sans-serif}.article-share strong{width:100%;font:600 16px Georgia,serif;color:#253746}.article-share button,.article-share a{appearance:none;border:1px solid #cfc5b5;border-radius:5px;background:#fff;color:#344454;padding:8px 12px;font:600 12px system-ui,sans-serif;text-decoration:none;cursor:pointer}.article-share button:hover,.article-share a:hover{border-color:#93663e;color:#80532e}.article-share button:focus-visible,.article-share a:focus-visible{outline:2px solid #bd8b56;outline-offset:3px}.share-status{font-size:12px;color:#536273}@media(max-width:480px){.article-share{gap:8px}.article-share button,.article-share a{padding:8px 10px}}';document.head.append(style);
}
addShareTools();

function addNewsletterSignup(){
 const main=document.querySelector('main');
 if(!main||document.querySelector('.article-newsletter'))return;
 const section=document.createElement('section');
 section.className='article-newsletter';
 section.setAttribute('aria-labelledby','article-newsletter-title');
 section.innerHTML='<div class="article-newsletter-copy"><span class="newsletter-kicker">Stay in touch</span><h2 id="article-newsletter-title">Keep up with new studies.</h2><p>Receive new biblical studies, articles and apologetics resources from Biblical Christian in your inbox.</p></div><form class="article-newsletter-form" action="https://buttondown.com/api/emails/embed-subscribe/biblicalchristian" method="post"><label for="article-bd-email">Your email address</label><div class="article-newsletter-fields"><input type="email" name="email" id="article-bd-email" placeholder="you@example.com" autocomplete="email" required><input type="hidden" name="embed" value="1"><button type="submit">Subscribe</button></div><p class="article-newsletter-note">Please check your inbox to confirm your subscription. You can unsubscribe at any time.</p></form>';
 main.append(section);
 const style=document.createElement('style');
 style.textContent='.article-newsletter{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,.85fr);gap:28px;align-items:center;margin:48px 0 28px;padding:27px 29px;background:#172b3a;color:#fff;border-radius:12px;border-bottom:4px solid #a77b4e}.article-newsletter .newsletter-kicker{display:block;margin-bottom:9px;color:#d8bd9b;font:750 10px/1.5 system-ui,-apple-system,Segoe UI,Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase}.article-newsletter h2{margin:0 0 10px;color:#fff;font:400 clamp(1.45rem,3vw,1.9rem)/1.2 Georgia,serif}.article-newsletter-copy p{margin:0;color:#dbe3e8;font:14px/1.7 system-ui,-apple-system,Segoe UI,Arial,sans-serif}.article-newsletter-form label{display:block;margin-bottom:8px;color:#fff;font:600 12px/1.5 system-ui,-apple-system,Segoe UI,Arial,sans-serif}.article-newsletter-fields{display:flex;gap:8px}.article-newsletter-fields input[type=email]{min-width:0;flex:1;padding:12px;border:1px solid #71818d;border-radius:5px;background:#fff;color:#18232d;font:14px system-ui,Arial,sans-serif}.article-newsletter-fields button{padding:11px 15px;border:0;border-radius:5px;background:#d8bd9b;color:#172b3a;font:700 13px system-ui,Arial,sans-serif;cursor:pointer}.article-newsletter-fields button:hover{background:#ead6bb}.article-newsletter-note{margin:9px 0 0;color:#c3cdd3;font:11px/1.6 system-ui,-apple-system,Segoe UI,Arial,sans-serif}.article-newsletter input:focus-visible,.article-newsletter button:focus-visible{outline:3px solid #d8bd9b;outline-offset:3px}@media(max-width:680px){.article-newsletter{grid-template-columns:1fr;gap:20px;padding:22px}.article-newsletter-fields{flex-direction:column}.article-newsletter-fields button{width:100%}}';
 /* Site-wide reader contrast: cover article-specific panels as well as shared components. */
 style.textContent+=`
 /* Light mode: enforce readable foregrounds even when individual articles contain legacy inline styles. */
 body:not(.reader-dark) main{color:#18232d!important}
 body:not(.reader-dark) main :is(p,li,blockquote,h2,h3,h4,h5,figcaption,dt,dd,small,strong,em,cite,label){color:#263746}
 body:not(.reader-dark) main :is(.opening,.response,.prayer,.intro,.toc,.callout,.note,.reading-tools,.reader-settings,.article-share,.article-navigation,.sequence-card,.related-card,.verse,pre,table){color:#263746}
 body:not(.reader-dark) main :is(.opening,.intro,.toc,.reading-tools,.reader-settings,.article-share,.sequence-card,.related-card){background:#fff;border-color:#e1e3e3}
 body:not(.reader-dark) main :is(.response,.callout,.note,blockquote){background:#f0ece5;color:#344454}
 body:not(.reader-dark) main .prayer{background:#172b3a;color:#f5f3ed}
 body:not(.reader-dark) main .prayer :is(h2,h3,p,li,strong,em){color:#f5f3ed}
 body:not(.reader-dark) main a{color:#80532e}
 /* Newsletter is a deliberately dark panel: protect its text from broad article colour rules. */
 body main .article-newsletter,
 body main .article-newsletter :is(.newsletter-kicker,h2,p,label,.article-newsletter-note){color:#f3f5f6!important}
 body main .article-newsletter .newsletter-kicker{color:#e4c99f!important}
 body main .article-newsletter h2{color:#fff!important}
 body main .article-newsletter-copy p,
 body main .article-newsletter-note{color:#dbe3e8!important}
 body main .article-newsletter-form label{color:#f3f5f6!important}
 body main .article-newsletter-fields input[type=email]{background:#fff!important;color:#18232d!important}
 body main .article-newsletter-fields button{background:#d8bd9b!important;color:#172b3a!important}
 /* Dark mode: every common article panel receives a dark surface and matching text. */
 body.reader-dark main :is(.opening,.response,.intro,.toc,.callout,.note,.reading-tools,.reader-settings,.article-share,.article-navigation,.sequence-card,.related-card,.verse,pre,table){background:#1c2934!important;border-color:#40515e!important;color:#e4e8eb!important}
 body.reader-dark main :is(.opening,.response,.intro,.toc,.callout,.note,.reading-tools,.reader-settings,.article-share,.article-navigation,.sequence-card,.related-card,.verse,pre,table) :is(p,li,blockquote,h2,h3,h4,h5,figcaption,dt,dd,small,strong,em,cite,label){color:#dce4e9!important}
 body.reader-dark main :is(.opening,.response,.intro,.toc,.reading-tools,.reader-settings,.article-share,.article-navigation,.sequence-card,.related-card) a{color:#e7c79e!important}
 body.reader-dark main .prayer{background:#172b3a!important;color:#f5f3ed!important}
 body.reader-dark main .prayer :is(h2,h3,p,li,strong,em){color:#f5f3ed!important}
 body.reader-dark main :is(.response,.callout,.note,blockquote){background:#26333d!important;color:#dce4e9!important}
 body.reader-dark main :is(.refs,.questions){border-color:#40515e!important}
 `;;
 document.head.append(style);
}
addNewsletterSignup();

function addReaderSettings(){
 const main=document.querySelector('main');
 if(!main||document.querySelector('.reader-settings'))return;
 const bar=document.createElement('section');
 bar.className='reader-settings';
 bar.setAttribute('aria-label','Reader settings');
 bar.innerHTML='<span class="reader-settings-title">Reader settings</span><div class="reader-settings-controls"><button type="button" class="reader-dark-toggle" aria-pressed="false">Dark mode</button><div class="reader-font-controls" aria-label="Text size"><span>Text size</span><button type="button" class="reader-font-down" aria-label="Decrease text size">A−</button><button type="button" class="reader-font-up" aria-label="Increase text size">A+</button></div><button type="button" class="reader-reset">Reset</button></div><span class="reader-settings-status" role="status" aria-live="polite"></span>';
 main.insertBefore(bar,main.firstElementChild);
 const dark=bar.querySelector('.reader-dark-toggle');
 const down=bar.querySelector('.reader-font-down');
 const up=bar.querySelector('.reader-font-up');
 const reset=bar.querySelector('.reader-reset');
 const status=bar.querySelector('.reader-settings-status');
 const defaults={dark:false,size:17};
 let prefs={...defaults};
 try{const saved=JSON.parse(localStorage.getItem('bc-reader-settings')||'null');if(saved&&typeof saved==='object'){prefs.dark=saved.dark===true;prefs.size=Math.min(22,Math.max(15,Number(saved.size)||defaults.size));}}catch(e){}
 const save=()=>{try{localStorage.setItem('bc-reader-settings',JSON.stringify(prefs));}catch(e){}};
 const apply=(message)=>{
  document.body.classList.toggle('reader-dark',prefs.dark);
  document.documentElement.style.setProperty('--reader-font-size',prefs.size+'px');
  dark.setAttribute('aria-pressed',String(prefs.dark));
  dark.textContent=prefs.dark?'Light mode':'Dark mode';
  status.textContent=message||'';
 };
 dark.addEventListener('click',()=>{prefs.dark=!prefs.dark;save();apply(prefs.dark?'Dark reading mode enabled.':'Light reading mode enabled.');});
 down.addEventListener('click',()=>{prefs.size=Math.max(15,prefs.size-1);save();apply('Text size: '+prefs.size+' pixels.');});
 up.addEventListener('click',()=>{prefs.size=Math.min(22,prefs.size+1);save();apply('Text size: '+prefs.size+' pixels.');});
 reset.addEventListener('click',()=>{prefs={...defaults};save();apply('Reader settings reset.');});
 apply();
 const style=document.createElement('style');
 style.textContent='.reader-settings{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin:0 0 25px;padding:13px 16px;background:#fff;border:1px solid #e1e3e3;border-radius:9px;font:13px/1.5 system-ui,-apple-system,Segoe UI,Arial,sans-serif}.reader-settings-title{font-weight:750;color:#253746}.reader-settings-controls{display:flex;align-items:center;flex-wrap:wrap;gap:8px}.reader-settings button{border:1px solid #cfd4d7;border-radius:6px;background:#f7f6f2;color:#253746;padding:7px 11px;font:650 12px system-ui,-apple-system,Segoe UI,Arial,sans-serif;cursor:pointer}.reader-settings button:hover{border-color:#93663e;color:#80532e}.reader-font-controls{display:flex;align-items:center;gap:5px}.reader-font-controls>span{margin-right:3px;color:#5e6c78}.reader-settings-status{flex-basis:100%;font-size:11px;color:#5e6c78}.reader-settings button:focus-visible{outline:3px solid #bd8b56;outline-offset:2px}body main p,body main li,body main blockquote,body main .verse{font-size:var(--reader-font-size,17px)}body.reader-dark{background:#111a22;color:#e4e8eb}body.reader-dark main{color:#e4e8eb}body.reader-dark main .intro,body.reader-dark main .toc,body.reader-dark main .callout,body.reader-dark main .note,body.reader-dark main .reading-tools,body.reader-dark main .reader-settings{background:#1c2934;border-color:#354552;color:#e4e8eb}body.reader-dark main h2,body.reader-dark main h3,body.reader-dark main .reader-settings-title{color:#edf1f4}body.reader-dark main p,body.reader-dark main li,body.reader-dark main blockquote,body.reader-dark main .endnote{color:#d6dee4}body.reader-dark main a{color:#e0bd91}body.reader-dark main blockquote,body.reader-dark main .callout,body.reader-dark main .note{background:#26333d;border-left-color:#b18a5e}body.reader-dark main .verse{background:#263743;border-left-color:#8da5b4;color:#e5edf2}body.reader-dark main .verse cite{color:#bdcbd4}body.reader-dark main .reader-settings button{background:#263743;border-color:#52616d;color:#edf1f4}body.reader-dark main .reader-settings-status,body.reader-dark main .reader-font-controls>span{color:#bdcbd4}@media(max-width:600px){.reader-settings{align-items:flex-start}.reader-settings-controls{width:100%;gap:6px}.reader-settings button{padding:8px 10px}}';
 style.textContent+="body.reader-dark{color-scheme:dark;--ink:#e4e8eb;--muted:#bdcbd4;--paper:#111a22;--card:#1c2934;--line:#354552;--article-ink:#e4e8eb;--article-muted:#bdcbd4;--article-paper:#111a22;--article-card:#1c2934;--article-line:#354552;background:#111a22;color:#e4e8eb}body.reader-dark main{background:transparent;color:#e4e8eb}body.reader-dark main :is(p,li,blockquote,h2,h3,h4,h5,figcaption,dt,dd,small,strong,em,cite,label){color:#dce4e9!important}body.reader-dark main :is(h2,h3,h4,h5){color:#f0f3f5!important}body.reader-dark main a{color:#e7c79e!important}body.reader-dark main :is(.intro,.toc,.callout,.note,.reading-tools,.reader-settings,.article-share,.article-navigation,.sequence-card,.related-card,.verse,pre,table){background:#1c2934!important;border-color:#40515e!important;color:#e4e8eb!important}body.reader-dark main :is(.callout,.note,blockquote){background:#26333d!important;border-left-color:#bd9568!important}body.reader-dark main blockquote{color:#dce4e9!important}body.reader-dark main :is(.refs,.article-navigation){border-color:#40515e!important}body.reader-dark main :is(.sequence-card,.related-card){color:#e4e8eb!important}body.reader-dark main .article-share strong{color:#f0f3f5!important}body.reader-dark main .article-share :is(button,a){background:#263743!important;border-color:#52616d!important;color:#edf1f4!important}body.reader-dark main .article-share .share-status{color:#bdcbd4!important}body.reader-dark main .article-newsletter{background:#172b3a!important;color:#fff!important}body.reader-dark main .article-newsletter :is(h2,p,label,.newsletter-kicker,.article-newsletter-note){color:inherit!important}body.reader-dark main .article-newsletter input[type=email]{background:#fff!important;color:#18232d!important;border-color:#71818d!important}body.reader-dark main .article-newsletter button{background:#d8bd9b!important;color:#172b3a!important}body.reader-dark main :is(code,kbd){background:#263743!important;color:#f0f3f5!important;border-color:#52616d!important}body.reader-dark main hr{border-color:#40515e!important}
/* Newsletter is a dark card in both reader themes: keep every text element bright. */
body:not(.reader-dark) main .article-newsletter{background:#172b3a!important;color:#f5f3ed!important}
body:not(.reader-dark) main .article-newsletter h2,
body:not(.reader-dark) main .article-newsletter p,
body:not(.reader-dark) main .article-newsletter label{color:#f1f4f6!important}
body:not(.reader-dark) main .article-newsletter .newsletter-kicker{color:#e5c99f!important}
body:not(.reader-dark) main .article-newsletter .article-newsletter-note{color:#cbd6dd!important}
body.reader-dark main .article-newsletter h2,
body.reader-dark main .article-newsletter p,
body.reader-dark main .article-newsletter label{color:#f1f4f6!important}
body.reader-dark main .article-newsletter .newsletter-kicker{color:#e5c99f!important}
body.reader-dark main .article-newsletter .article-newsletter-note{color:#cbd6dd!important}
body main .article-newsletter input[type=email]{background:#fff!important;color:#18232d!important}
body main .article-newsletter button{background:#d8bd9b!important;color:#172b3a!important}";
 document.head.append(style);
}
addReaderSettings();

})();