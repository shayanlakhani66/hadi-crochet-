'use strict';
/* ===== EDIT ME ===== */
const CFG={wa:'923178900455',ig:''}; // ig: paste Hadiqa's real Instagram profile URL (left empty on purpose)
const PHOTOS={}; // add real photos, e.g. 'pink-bouquet':'images/pink-bouquet.webp' (ids: hero, about, cat-*, g0-g5 and each product id)
/* =================== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const CATS=[['bouquets','Crochet Flower Bouquets','bouquet','#F3BFD1'],['teddies','Teddy Bears & Plushies','teddy','#E8D5B9'],['bags','Crochet Handbags','bag','#F3BFD1'],['keychains','Cute Keychains','key','#E9DFF7'],['accessories','Crochet Accessories','scrunchie','#DCE8D8'],['gifts','Custom Gifts','gift','#E9DFF7'],['decor','Decorative Crochet Pieces','hang','#F6DCE5'],['seasonal','Seasonal Collections','snow','#DCE8D8']];
const CL=Object.fromEntries(CATS);
const P=[
{id:'pink-bouquet',n:'Pink Crochet Flower Bouquet',c:'bouquets',p:2500,k:'bouquet',col:'#F3BFD1',d:'Soft pink crochet tulips and roses that never wilt.'},
{id:'sunflower-bouquet',n:'Sunflower Crochet Bouquet',c:'bouquets',p:2200,k:'sun',col:'#F2C94C',d:'Sunny crochet sunflowers wrapped in a pretty ribbon.'},
{id:'teddy',n:'Handmade Teddy Bear',c:'teddies',p:3200,k:'teddy',col:'#E8D5B9',d:'A cuddly amigurumi teddy with a little pink bow.'},
{id:'mini-bag',n:'Crochet Mini Handbag',c:'bags',p:3800,k:'bag',col:'#F3BFD1',d:'A dainty crochet bag with a flower clasp.'},
{id:'keychain',n:'Cute Crochet Keychain',c:'keychains',p:700,k:'key',col:'#E9DFF7',d:'A tiny crochet charm for your keys or bag.'},
{id:'accessories',n:'Handmade Crochet Accessories',c:'accessories',p:900,k:'scrunchie',col:'#DCE8D8',d:'Scrunchies and hair accessories in pastel shades.'},
{id:'custom-gift',n:'Custom Crochet Gift',c:'gifts',p:4500,k:'gift',col:'#E9DFF7',d:'Made to order in your colors, for someone special.'},
{id:'decor',n:'Decorative Crochet Creation',c:'decor',p:2800,k:'hang',col:'#F6DCE5',d:'A floral crochet wall hanging to brighten any corner.'},
{id:'snowflake',n:'Seasonal Crochet Ornament',c:'seasonal',p:1200,k:'snow',col:'#DCE8D8',d:'A festive crochet snowflake ornament for the season.'}];
const FAQ=[['Are all products handmade?','Yes. Every piece is crocheted by hand by Hadiqa.'],['Can I request a custom crochet design?','Yes. Use the custom order form and describe your idea. Hadiqa will reply on WhatsApp.'],['How can I place an order?','Add items to your cart and choose Checkout on WhatsApp, or message Hadiqa directly. Orders are confirmed by Hadiqa herself.'],['How long does a custom order take?','It depends on the size and detail of the design. Hadiqa will give you an estimate on WhatsApp before you commit.'],['Can I choose my preferred colors?','Yes. Mention your colors in the custom order form or in your WhatsApp message.'],['How can I contact Hadiqa?','Message her on WhatsApp at 0317 8900455 (+92 317 8900455).']];
const TEST=[['“The sample card layout for a lovely review will appear here.”','Demo customer'],['“Real words from Hadiqa’s customers will replace this text.”','Demo customer'],['“Placeholder feedback to preview the design.”','Demo customer']];
/* placeholder crochet-style artwork (used until real photos are added) */
const fl=(x,y,r,p,c,n=5)=>{let s='';for(let i=0;i<n;i++){const a=i*6.2832/n;s+=`<circle cx="${(x+r*Math.cos(a)).toFixed(1)}" cy="${(y+r*Math.sin(a)).toFixed(1)}" r="${(r*.72).toFixed(1)}" fill="${p}"/>`}return s+`<circle cx="${x}" cy="${y}" r="${(r*.55).toFixed(1)}" fill="${c}"/>`};
const bq=(p,c,n)=>`<g stroke="#9DB89A" stroke-width="6" stroke-linecap="round"><path d="M160 190V100M160 190L104 116M160 190L216 116"/></g>${fl(160,94,28,p,c,n)}${fl(102,112,22,p,c,n)}${fl(218,112,22,p,c,n)}<path d="M92 175H228L192 292H128Z" fill="#E8D5B9"/><rect x="138" y="215" width="44" height="10" rx="5" fill="#C9899F"/>`;
const A={
bouquet:()=>bq('#F3BFD1','#FFF9F5',5),sun:()=>bq('#F2C94C','#6B4A2F',9),
teddy:c=>`<circle cx="104" cy="92" r="28" fill="${c}"/><circle cx="216" cy="92" r="28" fill="${c}"/><circle cx="104" cy="92" r="14" fill="#fff" opacity=".5"/><circle cx="216" cy="92" r="14" fill="#fff" opacity=".5"/><ellipse cx="160" cy="245" rx="62" ry="56" fill="${c}"/><circle cx="98" cy="232" r="22" fill="${c}"/><circle cx="222" cy="232" r="22" fill="${c}"/><circle cx="160" cy="135" r="68" fill="${c}"/><ellipse cx="160" cy="160" rx="28" ry="21" fill="#FFF9F5"/><ellipse cx="160" cy="151" rx="9" ry="6" fill="#493A3A"/><circle cx="136" cy="124" r="6" fill="#493A3A"/><circle cx="184" cy="124" r="6" fill="#493A3A"/><path d="M138 200L160 212L182 200V222L160 212L138 222Z" fill="#C9899F"/>`,
bag:c=>`<path d="M105 135Q160 30 215 135" stroke="#C9899F" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="70" y="125" width="180" height="150" rx="30" fill="${c}"/><path d="M80 170H240M80 235H240" stroke="#fff" stroke-width="3" stroke-dasharray="4 7" opacity=".8"/>${fl(160,200,15,'#FFF9F5','#C9899F')}`,
key:c=>`<circle cx="160" cy="60" r="30" fill="none" stroke="#C9A66B" stroke-width="6"/><path d="M160 90V130" stroke="#C9A66B" stroke-width="5"/><circle cx="122" cy="150" r="18" fill="${c}"/><circle cx="198" cy="150" r="18" fill="${c}"/><circle cx="160" cy="195" r="58" fill="${c}"/><ellipse cx="160" cy="212" rx="22" ry="16" fill="#FFF9F5"/><ellipse cx="160" cy="205" rx="7" ry="5" fill="#493A3A"/><circle cx="140" cy="182" r="5" fill="#493A3A"/><circle cx="180" cy="182" r="5" fill="#493A3A"/>`,
scrunchie:c=>`<ellipse cx="160" cy="170" rx="100" ry="76" fill="${c}"/><ellipse cx="160" cy="170" rx="46" ry="30" fill="#FFF9F5"/><ellipse cx="160" cy="170" rx="74" ry="52" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 8" opacity=".9"/>${fl(250,115,13,'#F3BFD1','#C9899F')}`,
gift:c=>`<rect x="80" y="155" width="160" height="120" rx="12" fill="${c}"/><rect x="70" y="125" width="180" height="42" rx="10" fill="#F3BFD1"/><rect x="150" y="125" width="20" height="150" fill="#C9899F"/><ellipse cx="132" cy="108" rx="30" ry="18" fill="#C9899F" transform="rotate(-20 132 108)"/><ellipse cx="188" cy="108" rx="30" ry="18" fill="#C9899F" transform="rotate(20 188 108)"/><circle cx="160" cy="116" r="10" fill="#F6DCE5"/>`,
hang:()=>`<rect x="50" y="40" width="220" height="9" rx="4" fill="#B58E6A"/><path d="M90 49V120M160 49V160M230 49V135" stroke="#C9899F" stroke-width="3"/>${fl(90,138,20,'#F3BFD1','#FFF9F5')}${fl(160,184,26,'#E9DFF7','#C9899F')}${fl(230,153,20,'#DCE8D8','#FFF9F5')}`,
snow:c=>`<path d="M160 30V72" stroke="#C9899F" stroke-width="4"/><circle cx="160" cy="175" r="98" fill="${c}"/><rect x="144" y="62" width="32" height="20" rx="6" fill="#C9899F"/><g stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M160 105V245M99 140L221 210M99 210L221 140"/></g>`};
const art=(k,c='#F3BFD1')=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFF9F5"/><stop offset="1" stop-color="${c}" stop-opacity=".55"/></linearGradient></defs><rect width="320" height="320" fill="url(#g)"/>${A[k](c)}</svg>`);
const img=(id,k,c,alt,eager)=>`<img src="${PHOTOS[id]||art(k,c)}" data-k="${k}" data-c="${c}" alt="${alt}" width="320" height="320"${eager?'':' loading="lazy"'} decoding="async">`;
const im=(p,e)=>img(p.id,p.k,p.col,p.n,e);
addEventListener('error',e=>{const i=e.target;if(i.dataset&&i.dataset.k&&!i.dataset.f){i.dataset.f=1;i.src=art(i.dataset.k,i.dataset.c)}},true);
/* state */
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const pr=id=>P.find(p=>p.id===id),m=n=>'PKR '+n.toLocaleString('en-US');
let cart=ld('hc_cart',{}),wish=ld('hc_wish',[]),cat='all',cur=null,last=null,tt;
if(typeof cart!=='object'||Array.isArray(cart))cart={};
Object.keys(cart).forEach(k=>{if(!pr(k)||!(cart[k]>0))delete cart[k]});
wish=Array.isArray(wish)?wish.filter(pr):[];
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),2400)};
const wa=t=>{const u='https://wa.me/'+CFG.wa+'?text='+encodeURIComponent(t),w=window.open(u,'_blank');if(w)w.opener=null;else location.href=u};
/* panels */
const op=id=>{cp(true);cur=$(id);last=document.activeElement;cur.classList.add('open');cur.setAttribute('aria-hidden','false');$('#ov').classList.add('on');document.body.classList.add('lock');cur.querySelector('.x').focus()};
const cp=keep=>{if(!cur)return;cur.classList.remove('open');cur.setAttribute('aria-hidden','true');cur=null;if(!keep){$('#ov').classList.remove('on');document.body.classList.remove('lock');if(last&&last.focus)last.focus()}};
/* render */
function grid(){
 const q=$('#q').value.trim().toLowerCase(),s=$('#sort').value;
 const l=P.filter(p=>(cat==='all'||p.c===cat)&&(!q||p.n.toLowerCase().includes(q)));
 if(s)l.sort((a,b)=>s==='lo'?a.p-b.p:b.p-a.p);
 $('#grid').innerHTML=l.map(p=>`<article class="card" data-id="${p.id}"><div class="ph"><button class="wl" data-a="w" aria-label="Toggle wishlist: ${p.n}" aria-pressed="${wish.includes(p.id)}">${wish.includes(p.id)?'♥':'♡'}</button>${im(p)}</div><div class="ci"><span class="tag">${CL[p.c]}</span><h3>${p.n}</h3><p>${p.d}</p><div class="pb"><strong>${m(p.p)}</strong><small>demo price</small></div><div class="ca"><button class="btn sm" data-a="c">Add to Cart</button><button class="btn sm ghost" data-a="q">Quick View</button><button class="btn sm ghost" data-a="i">WhatsApp</button></div></div></article>`).join('');
 $('#empty').hidden=l.length>0;
 $$('#chips .chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.cat===cat));
}
const none=(t,l)=>`<div class="empty"><div class="big">🧶</div><p>${t}</p><br><a class="btn" href="#shop" data-a="cl">${l}</a></div>`;
function upd(){
 const n=Object.values(cart).reduce((a,b)=>a+b,0),ids=Object.keys(cart);
 [['#cN',n],['#wN',wish.length]].forEach(([s,v])=>{$(s).textContent=v;$(s).hidden=!v});
 sv('hc_cart',cart);sv('hc_wish',wish);
 $('#cBody').innerHTML=ids.length?ids.map(id=>{const p=pr(id);return `<div class="li" data-id="${id}">${im(p)}<div><h4>${p.n}</h4><small>${m(p.p)} each</small><div class="qty"><button data-a="-" aria-label="Decrease quantity">−</button><span aria-live="polite">${cart[id]}</span><button data-a="+" aria-label="Increase quantity">+</button></div></div><div class="r"><b>${m(p.p*cart[id])}</b><button class="rm" data-a="x">Remove</button></div></div>`}).join(''):none('Your cart is empty. Find something to fall in love with.','Browse the shop');
 $('#cTot').textContent=m(ids.reduce((s,i)=>s+pr(i).p*cart[i],0));$('#cFt').hidden=!ids.length;
 $('#wBody').innerHTML=wish.length?wish.map(id=>{const p=pr(id);return `<div class="li" data-id="${id}">${im(p)}<div><h4>${p.n}</h4><small>${m(p.p)}</small></div><div class="r"><button class="btn sm" data-a="c">Add</button><button class="rm" data-a="w">Remove</button></div></div>`}).join(''):none('Nothing saved yet. Tap the heart on any creation.','Browse the shop');
 $$('#grid .card').forEach(c=>{const b=c.querySelector('.wl'),on=wish.includes(c.dataset.id);b.textContent=on?'♥':'♡';b.setAttribute('aria-pressed',on)});
 const qb=$('#qvB [data-a=w]');if(qb)qb.textContent=wish.includes($('#qvB').dataset.id)?'♥ Saved':'♡ Wishlist';
}
function qv(id){const p=pr(id),b=$('#qvB');b.dataset.id=id;b.innerHTML=`<div>${im(p,1)}</div><div data-id="${id}"><span class="tag">${CL[p.c]}</span><h3>${p.n}</h3><p>${p.d}</p><div class="pb"><strong>${m(p.p)}</strong><small>demo price</small></div><div class="ca"><button class="btn" data-a="c">Add to Cart</button><button class="btn ghost" data-a="w"></button><button class="btn ghost" data-a="i">WhatsApp</button></div></div>`;upd();op('#qv')}
const add=id=>{cart[id]=Math.min((cart[id]||0)+1,99);upd();toast('Added to cart 🧶')};
const chg=(id,d)=>{cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];upd()};
const tw=id=>{const i=wish.indexOf(id);i<0?wish.push(id):wish.splice(i,1);upd();toast(i<0?'Saved to wishlist ♡':'Removed from wishlist')};
const checkout=()=>{const ids=Object.keys(cart);if(!ids.length)return toast('Your cart is empty');
 wa(`Hello Hadiqa's Crochet! 🌸 I'd like to order:\n\n`+ids.map((id,i)=>{const p=pr(id);return `${i+1}. ${p.n} × ${cart[id]} — ${m(p.p*cart[id])} (${m(p.p)} each)`}).join('\n')+`\n\n*Total: ${m(ids.reduce((s,i)=>s+pr(i).p*cart[i],0))}*\n\nPlease confirm availability, final price and delivery. Thank you!`)};
const act={w:tw,c:add,q:qv,i:id=>{const p=pr(id);wa(`Hello Hadiqa! 🌸 I'm interested in "${p.n}" (${m(p.p)}). Is it available?`)},'+':id=>chg(id,1),'-':id=>chg(id,-1),x:id=>{delete cart[id];upd()},oc:()=>op('#cart'),ow:()=>op('#wish'),cl:()=>cp(),co:checkout};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const h=t.closest('[data-id]');if(act[t.dataset.a])act[t.dataset.a](h&&h.dataset.id)});
/* categories & filters */
const setCat=c=>{cat=c;grid();$('#shop').scrollIntoView({behavior:'smooth'})};
$('#cats').innerHTML=CATS.map(c=>`<button class="cc" data-cat="${c[0]}">${img('cat-'+c[0],c[2],c[3],'')}<span>${c[1]}</span></button>`).join('');
$('#chips').innerHTML=[['all','All']].concat(CATS).map(c=>`<button class="chip" data-cat="${c[0]}" aria-pressed="false">${c[1]}</button>`).join('');
$('#fcats').innerHTML=CATS.map(c=>`<a href="#shop" data-cat="${c[0]}">${c[1]}</a>`).join('');
$('#ptype').innerHTML='<option value="">Choose a product type</option>'+CATS.map(c=>`<option>${c[1]}</option>`).join('');
document.addEventListener('click',e=>{const t=e.target.closest('[data-cat]');if(!t)return;e.preventDefault();cp();setCat(t.dataset.cat)});
$('#q').addEventListener('input',grid);$('#sort').addEventListener('change',grid);
$('#reset').onclick=()=>{$('#q').value='';$('#sort').value='';cat='all';grid()};
/* static sections */
$('#heroArt').innerHTML=img('hero','bouquet','#F3BFD1','Sample crochet bouquet artwork (placeholder)',1);
$('#aboutArt').insertAdjacentHTML('afterbegin',img('about','hang','#E9DFF7','Placeholder crochet decorations'));
$('#gg').innerHTML=[['bouquet','#F3BFD1'],['teddy','#E8D5B9'],['bag','#F3BFD1'],['key','#E9DFF7'],['gift','#E9DFF7'],['hang','#F6DCE5']].map((g,i)=>`<div>${img('g'+i,g[0],g[1],'Sample crochet artwork '+(i+1))}</div>`).join('');
$('#tg').innerHTML=TEST.map(t=>`<figure class="tc"><span class="demo">Demonstration only</span><q>${t[0].replace(/[“”]/g,'')}</q><figcaption>${t[1]}</figcaption></figure>`).join('');
$('#faqs').innerHTML=FAQ.map((f,i)=>`<div class="fq"><button id="fb${i}" aria-expanded="false" aria-controls="fa${i}">${f[0]}<i aria-hidden="true">+</i></button><div class="fa" id="fa${i}" role="region" aria-labelledby="fb${i}"><div><p>${f[1]}</p></div></div></div>`).join('');
$('#faqs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!o);b.parentElement.classList.toggle('on',!o)});
$('#yr').textContent=new Date().getFullYear();
$$('.ig').forEach(a=>{if(CFG.ig){a.href=CFG.ig;a.target='_blank';a.rel='noopener'}else a.addEventListener('click',e=>{e.preventDefault();toast('Instagram link coming soon')})});
/* custom order */
$('#cf').addEventListener('submit',e=>{e.preventDefault();const f=e.target,g=n=>f.elements[n].value.trim();
 const R={name:v=>v?'':'Enter your name.',phone:v=>{const d=v.replace(/\D/g,'').length;return d>=10&&d<=15?'':'Enter a valid WhatsApp number.'},type:v=>v?'':'Choose a product type.',qty:v=>v>=1&&v<=100?'':'Enter a quantity from 1 to 100.'};
 let first=null;
 Object.keys(R).forEach(n=>{const el=f.elements[n],msg=R[n](g(n));el.setAttribute('aria-invalid',!!msg);el.closest('label').querySelector('.err').textContent=msg;if(msg&&!first)first=el});
 if(first)return first.focus();
 wa(`Hello Hadiqa! 🌸 I'd like to request a custom crochet creation.\n\n*Name:* ${g('name')}\n*WhatsApp:* ${g('phone')}\n*Product type:* ${g('type')}\n*Preferred color:* ${g('color')||'Not specified'}\n*Size:* ${g('size')}\n*Quantity:* ${g('qty')}\n*Budget:* ${g('budget')?m(+g('budget')):'Not specified'}\n*Notes:* ${g('notes')||'None'}\n\nPlease let me know if this is possible and the final price. Thank you!`);
 toast('Opening WhatsApp. Hadiqa will confirm your order personally.')});
/* nav, panels, motion */
const nb=$('#burger'),menu=o=>{document.body.classList.toggle('menu',o);nb.setAttribute('aria-expanded',o);nb.textContent=o?'✕':'☰'};
nb.onclick=()=>menu(!document.body.classList.contains('menu'));
$$('#nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
$('#bSearch').onclick=()=>{cp();menu(false);$('#shop').scrollIntoView({behavior:'smooth'});setTimeout(()=>$('#q').focus({preventScroll:true}),600)};
$('#ov').onclick=()=>cp();
addEventListener('keydown',e=>{if(e.key==='Escape'){cp();menu(false)}});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!calm&&matchMedia('(hover:hover) and (min-width:900px)').matches){const h=$('#home');h.addEventListener('mousemove',e=>{h.style.setProperty('--mx',(e.clientX/innerWidth-.5).toFixed(3));h.style.setProperty('--my',(e.clientY/innerHeight-.5).toFixed(3))})}
$$('.sh,.cats,.ab,.fm,.tg,.gg,.cbox').forEach(e=>e.classList.add('rv'));
if('IntersectionObserver' in window&&!calm){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});$$('.rv').forEach(e=>io.observe(e))}else $$('.rv').forEach(e=>e.classList.add('in'));
grid();upd();
