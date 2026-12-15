(function(){
'use strict';
const book='(?:Genesis|Gen\\.?|Exodus|Exod?\\.?|Leviticus|Lev\\.?|Numbers|Num\\.?|Deuteronomy|Deut?\\.?|Joshua|Josh\\.?|Judges|Judg?\\.?|Ruth|1\\s*Samuel|1\\s*Sam\\.?|2\\s*Samuel|2\\s*Sam\\.?|1\\s*Kings|1\\s*Kgs?\\.?|2\\s*Kings|2\\s*Kgs?\\.?|1\\s*Chronicles|1\\s*Chron\\.?|2\\s*Chronicles|2\\s*Chron\\.?|Ezra|Neh?\\.?|Nehemiah|Esther|Esth?\\.?|Job|Psalms?|Ps\\.?|Proverbs|Prov\\.?|Ecclesiastes|Eccl\\.?|Song of Solomon|Song of Songs|Song\\.?|Isaiah|Isa\\.?|Jeremiah|Jer\\.?|Lamentations|Lam\\.?|Ezekiel|Ezek\\.?|Daniel|Dan\\.?|Hosea|Hos\\.?|Joel|Amos|Obadiah|Obad\\.?|Jonah|Micah|Nahum|Habakkuk|Hab\\.?|Zephaniah|Zeph\\.?|Haggai|Hag\\.?|Zechariah|Zech\\.?|Malachi|Mal\\.?|Matthew|Matt?\\.?|Mark|Mk\\.?|Luke|Lk\\.?|John|Jn\\.?|Acts|Romans|Rom\\.?|1\\s*Corinthians|1\\s*Cor\\.?|2\\s*Corinthians|2\\s*Cor\\.?|Galatians|Gal\\.?|Ephesians|Eph\\.?|Philippians|Phil\\.?|Colossians|Col\\.?|1\\s*Thessalonians|1\\s*Thess?\\.?|2\\s*Thessalonians|2\\s*Thess?\\.?|1\\s*Timothy|1\\s*Tim\\.?|2\\s*Timothy|2\\s*Tim\\.?|Titus|Tit\\.?|Philemon|Philem?\\.?|Hebrews|Heb\\.?|James|Jas?\\.?|1\\s*Peter|1\\s*Pet\\.?|2\\s*Peter|2\\s*Pet\\.?|1\\s*John|1\\s*Jn\\.?|2\\s*John|2\\s*Jn\\.?|3\\s*John|3\\s*Jn\\.?|Jude|Revelation|Rev\\.?)';
const refPattern=new RegExp('\\b('+book+')\\s+\\d{1,3}(?:\\s*:\\s*\\d{1,3}(?:\\s*[-–—]\\s*(?:\\d{1,3}\\s*:\\s*)?\\d{1,3})?(?:\\s*,\\s*\\d{1,3}(?:\\s*[-–—]\\s*\\d{1,3})?)*)?(?:\\s*[-–—]\\s*\\d{1,3}(?:\\s*:\\s*\\d{1,3})?)?','gi');
const excluded='SCRIPT, STYLE, NOSCRIPT, TEXTAREA, INPUT, BUTTON, A, .scripture-modal, .scripture-link';
function makeModal(){
 let modal=document.createElement('div');modal.className='scripture-modal';modal.setAttribute('aria-hidden','true');
 modal.innerHTML='<section class="scripture-dialog" role="dialog" aria-modal="true" aria-labelledby="scripture-title"><button class="scripture-close" type="button" aria-label="Close Scripture popup">×</button><h2 id="scripture-title">Bible passage</h2><div class="scripture-version">English Standard Version (ESV)</div><div class="scripture-content"><p class="scripture-loading">Loading passage…</p></div><div class="scripture-hint">Tap outside this window or press Escape to close.</div></section>';
 document.body.appendChild(modal);const close=()=>{if(modal.__requestController)modal.__requestController.abort();modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=modal.__previousOverflow||'';const trigger=modal.__trigger;if(trigger&&trigger.isConnected)trigger.focus()};
 modal.querySelector('.scripture-close').addEventListener('click',close);
 modal.addEventListener('click',e=>{if(e.target===modal)close()});
 document.addEventListener('keydown',e=>{if(!modal.classList.contains('is-open'))return;if(e.key==='Escape'){close();return}if(e.key==='Tab'){const items=[...modal.querySelectorAll('button:not([disabled]),a[href], [tabindex]:not([tabindex="-1"])')].filter(el=>el.offsetParent!==null);if(!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
 return {modal,close};
}
function normalize(ref){
 const clean=ref.replace(/[–—]/g,'-').replace(/\s+/g,' ').trim().replace(/\.$/,'');
 const match=clean.match(/^(.+?)\s+(\d.*)$/);if(!match)return clean;
 const key=match[1].toLowerCase().replace(/\./g,'').replace(/\s+/g,' ');
 const aliases={'gen':'Genesis','ex':'Exodus','exo':'Exodus','exod':'Exodus','lev':'Leviticus','num':'Numbers','deu':'Deuteronomy','deut':'Deuteronomy','josh':'Joshua','jud':'Judges','judg':'Judges','1 sam':'1 Samuel','2 sam':'2 Samuel','1 kg':'1 Kings','1 kgs':'1 Kings','2 kg':'2 Kings','2 kgs':'2 Kings','1 chron':'1 Chronicles','2 chron':'2 Chronicles','neh':'Nehemiah','est':'Esther','ps':'Psalms','prov':'Proverbs','eccl':'Ecclesiastes','song':'Song of Solomon','isa':'Isaiah','jer':'Jeremiah','lam':'Lamentations','ezek':'Ezekiel','dan':'Daniel','hos':'Hosea','obad':'Obadiah','hab':'Habakkuk','zeph':'Zephaniah','hag':'Haggai','zech':'Zechariah','mal':'Malachi','matt':'Matthew','mat':'Matthew','mt':'Matthew','mk':'Mark','lk':'Luke','jn':'John','rom':'Romans','1 cor':'1 Corinthians','2 cor':'2 Corinthians','gal':'Galatians','eph':'Ephesians','phil':'Philippians','col':'Colossians','1 thess':'1 Thessalonians','2 thess':'2 Thessalonians','1 tim':'1 Timothy','2 tim':'2 Timothy','tit':'Titus','philem':'Philemon','heb':'Hebrews','jas':'James','1 pet':'1 Peter','2 pet':'2 Peter','1 jn':'1 John','2 jn':'2 John','3 jn':'3 John','rev':'Revelation'};
 return (aliases[key]||match[1].replace(/\./g,''))+' '+match[2];
}
function openPassage(ref){
 const {modal}=window.__scripturePopup;
 if(modal.__requestController)modal.__requestController.abort();
 const controller=new AbortController();modal.__requestController=controller;const title=modal.querySelector('#scripture-title');const content=modal.querySelector('.scripture-content');
 modal.__trigger=document.activeElement;modal.__previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';title.textContent=ref;content.innerHTML='<p class="scripture-loading">Loading the ESV passage…</p>';modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');modal.querySelector('.scripture-close').focus();
 const query=encodeURIComponent(normalize(ref));
 fetch('https://biblical-christian-esv.onrender.com/api/passage?reference='+query,{signal:controller.signal})
 .then(async r=>{const data=await r.json();if(!r.ok)throw new Error(data.error||'Passage could not be loaded');return data})
 .then(data=>{
  if(controller.signal.aborted||modal.__requestController!==controller)return;
  const fragment=document.createDocumentFragment();
  (data.passages||[]).forEach(text=>{const p=document.createElement('p');p.className='scripture-text';p.textContent=text.trim();fragment.appendChild(p)});
  content.replaceChildren(fragment);
  const credit=document.createElement('p');credit.className='scripture-hint';credit.textContent='Scripture quotations are from the ESV® Bible (The Holy Bible, English Standard Version®), © 2001 by Crossway, a publishing ministry of Good News Publishers. Used by permission. All rights reserved.';
  content.appendChild(credit);
  const link=document.createElement('a');link.className='scripture-source';link.href='https://www.esv.org/'+encodeURIComponent(normalize(ref)).replace(/%20/g,'+')+'/';link.target='_blank';link.rel='noopener';link.textContent='Open '+(data.reference||ref)+' on ESV.org ↗';content.appendChild(link);
 })
 .catch(error=>{
  if(error.name==='AbortError'||modal.__requestController!==controller)return;
  const p=document.createElement('p');p.className='scripture-error';p.textContent=error.message||'The ESV passage could not be loaded right now.';
  const link=document.createElement('a');link.className='scripture-source';link.href='https://www.esv.org/'+query+'/';link.target='_blank';link.rel='noopener';link.textContent='Read '+ref+' on ESV.org ↗';content.replaceChildren(p,link);
 });
}
function linkReferences(root){
 const containers=[...root.querySelectorAll('p,li,h1,h2,h3,h4,h5,h6,blockquote,figcaption,td,th')];
 const covered=new Set();
 containers.forEach(container=>{
  const walker=document.createTreeWalker(container,NodeFilter.SHOW_TEXT);
  const nodes=[];let combined='';
  while(walker.nextNode()){
   const node=walker.currentNode,parent=node.parentElement;
   if(!node.nodeValue||!parent)continue;
   if(parent.closest(excluded)){combined+='\u0000';continue}
   const begin=combined.length;combined+=node.nodeValue;
   nodes.push({node,start:begin,end:combined.length});
  }
  refPattern.lastIndex=0;const matches=[];let m;
  while((m=refPattern.exec(combined))){
   if(combined.slice(m.index,m.index+m[0].length).includes('\u0000'))continue;
   matches.push({start:m.index,end:m.index+m[0].length,reference:m[0]});
  }
  matches.reverse().forEach(item=>{
   const first=nodes.find(x=>x.start<=item.start&&x.end>item.start);
   const last=nodes.find(x=>x.start<item.end&&x.end>=item.end);
   if(!first||!last)return;
   const range=document.createRange();
   range.setStart(first.node,item.start-first.start);
   range.setEnd(last.node,item.end-last.start);
   const btn=document.createElement('button');btn.type='button';btn.className='scripture-link';
   btn.setAttribute('aria-label','Read '+item.reference+' in a popup');
   btn.addEventListener('click',()=>openPassage(item.reference));
   btn.appendChild(range.extractContents());range.insertNode(btn);
  });
  nodes.forEach(x=>covered.add(x.node));
 });
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){
  if(covered.has(node)||!node.nodeValue||!node.nodeValue.trim())return NodeFilter.FILTER_REJECT;
  const parent=node.parentElement;if(!parent||parent.closest(excluded))return NodeFilter.FILTER_REJECT;
  refPattern.lastIndex=0;return refPattern.test(node.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
 }});
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(node=>{
  const value=node.nodeValue;refPattern.lastIndex=0;let match,last=0;const frag=document.createDocumentFragment();
  while((match=refPattern.exec(value))){
   frag.append(document.createTextNode(value.slice(last,match.index)));
   const reference=match[0],btn=document.createElement('button');btn.type='button';btn.className='scripture-link';
   btn.textContent=reference;btn.setAttribute('aria-label','Read '+reference+' in a popup');
   btn.addEventListener('click',()=>openPassage(reference));frag.append(btn);last=match.index+reference.length;
  }
  frag.append(document.createTextNode(value.slice(last)));node.parentNode.replaceChild(frag,node);
 });
}

function setupHoverPopovers(){
 const style=document.createElement('style');
 style.textContent='.scripture-preview{position:fixed;z-index:10001;width:min(390px,calc(100vw - 28px));max-height:min(330px,55vh);overflow:auto;padding:15px 17px;background:#fffefa;color:#253746;border:1px solid #cdbb9d;border-top:3px solid #a77b4e;box-shadow:0 12px 34px #14233335;border-radius:7px;font:14px/1.65 Georgia,serif}.scripture-preview[hidden]{display:none}.scripture-preview-title{margin:0 0 8px;color:#806238;font:700 11px/1.4 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase}.scripture-preview p{margin:0 0 9px}.scripture-preview .preview-note{margin:8px 0 0;color:#78818a;font:10px/1.5 system-ui,sans-serif}.scripture-link{cursor:pointer}.scripture-link:focus-visible{outline:2px solid #a77b4e;outline-offset:3px}';
 document.head.append(style);
 const preview=document.createElement('div');preview.className='scripture-preview';preview.hidden=true;preview.setAttribute('role','tooltip');preview.id='scripture-preview-popover';document.body.append(preview);
 const cache=new Map();let timer=null,active=null,controller=null;
 function place(anchor){
  const rect=anchor.getBoundingClientRect(),width=Math.min(390,window.innerWidth-28);
  const left=Math.max(14,Math.min(rect.left,window.innerWidth-width-14));
  preview.style.left=left+'px';preview.style.top='0px';preview.style.width=width+'px';
  const height=preview.offsetHeight;
  let top=rect.bottom+9;
  if(top+height>window.innerHeight-12)top=Math.max(12,rect.top-height-9);
  preview.style.top=top+'px';
 }
 function hide(){
  clearTimeout(timer);preview.hidden=true;active=null;
  if(controller){controller.abort();controller=null}
 }
 function scheduleHide(){clearTimeout(timer);timer=setTimeout(()=>{if(!preview.matches(':hover'))hide()},180)}
 function show(anchor){
  clearTimeout(timer);active=anchor;
  const ref=anchor.getAttribute('data-verse')||anchor.textContent.trim();
  preview.replaceChildren();
  const heading=document.createElement('div');heading.className='scripture-preview-title';heading.textContent=ref;
  const body=document.createElement('div');body.textContent='Loading ESV text…';
  preview.append(heading,body);preview.hidden=false;anchor.setAttribute('aria-describedby',preview.id);place(anchor);
  if(cache.has(normalize(ref))){render(cache.get(normalize(ref)));return}
  if(controller)controller.abort();controller=new AbortController();const current=controller;
  fetch('https://biblical-christian-esv.onrender.com/api/passage?reference='+encodeURIComponent(normalize(ref)),{signal:current.signal})
   .then(async response=>{const data=await response.json();if(!response.ok)throw new Error(data.error||'Passage unavailable');return data})
   .then(data=>{if(active!==anchor||controller!==current)return;cache.set(normalize(ref),data);render(data)})
   .catch(error=>{if(error.name==='AbortError'||active!==anchor)return;body.textContent='The passage preview could not be loaded. Select the reference to try again.'});
  function render(data){
   if(active!==anchor)return;
   const passages=data.passages||[];
   body.replaceChildren(...passages.map(text=>{const p=document.createElement('p');p.textContent=text.trim();return p}));
   const note=document.createElement('p');note.className='preview-note';note.textContent='English Standard Version (ESV) · Select the reference for the full passage.';body.append(note);
   place(anchor);
  }
 }
 document.addEventListener('pointerover',event=>{
  if(!window.matchMedia('(hover: hover) and (pointer: fine)').matches)return;
  const anchor=event.target.closest('.scripture-link');if(!anchor||anchor===active)return;
  if(event.relatedTarget&&anchor.contains(event.relatedTarget))return;
  timer=setTimeout(()=>show(anchor),220);
 });
 document.addEventListener('pointerout',event=>{
  const anchor=event.target.closest('.scripture-link');if(!anchor)return;
  if(event.relatedTarget&&(anchor.contains(event.relatedTarget)||preview.contains(event.relatedTarget)))return;
  scheduleHide();
 });
 preview.addEventListener('pointerenter',()=>clearTimeout(timer));
 preview.addEventListener('pointerleave',scheduleHide);
 document.addEventListener('focusin',event=>{const anchor=event.target.closest('.scripture-link');if(anchor)show(anchor)});
 document.addEventListener('focusout',event=>{if(event.target.closest('.scripture-link'))scheduleHide()});
 document.addEventListener('keydown',event=>{if(event.key==='Escape')hide()});
 window.addEventListener('scroll',()=>{if(active)place(active)},{passive:true});
 window.addEventListener('resize',()=>{if(active)place(active)});
}

function init(){
 if(!document.body)return;
 window.__scripturePopup=makeModal();
 setupHoverPopovers();
 window.openScripturePassage=openPassage;
 linkReferences(document.body);
 document.addEventListener('click',event=>{
  const anchor=event.target.closest('a[data-verse],a[href="#"]');
  if(!anchor)return;
  const ref=(anchor.getAttribute('data-verse')||anchor.textContent||'').trim();
  if(!ref)return;
  const match=refPattern.exec(ref); refPattern.lastIndex=0;
  if(anchor.hasAttribute('data-verse')||(match&&match.index===0&&match[0].length===ref.length)){
   event.preventDefault();
   openPassage(ref);
  }
 });
}
const structuredData=document.createElement('script');structuredData.src='/assets/structured-data.js';structuredData.defer=true;document.head.appendChild(structuredData);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();