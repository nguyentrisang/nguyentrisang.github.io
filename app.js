const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],R=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(hover:none)').matches;
const L=()=>R.dataset.l==='en'?1:0,esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function lang(l){R.dataset.l=R.lang=l;try{localStorage.setItem('l',l)}catch(e){}const u=l.toUpperCase();$$('[data-cv]').forEach(a=>a.href=`file/Nguyen_Tri_Sang_CV_${u}.pdf`);$$('[data-pf]').forEach(a=>a.href=`file/Nguyen_Tri_Sang_Portfolio_${u}.pdf`);$$('.lg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));$$('.card').forEach(c=>{$('img',c).alt=W.find(w=>w.id===c.dataset.id).t[L()]});if(cur)show(cur)}
let cur=null,back=null;const dg=$('#dg'),db=$('#db');
/* menu, header */
const mn=$('#mn'),nav=$('#nav'),menu=o=>{nav.classList.toggle('on',o);mn.setAttribute('aria-expanded',o)};mn.onclick=()=>menu(!nav.classList.contains('on'));nav.onclick=()=>menu(false);
$$('.lg button').forEach(b=>b.onclick=()=>lang(b.dataset.l));
/* parallax */
const big=$('.big'),me=$('.me');let mx=0,tick=0;const par=()=>{tick=0;const y=scrollY;$('#hd').classList.toggle('s',y>40);if(calm||y>innerHeight*1.2)return;big.style.transform=`translate(${mx*-14}px,${y*.28}px)`;me.style.transform=`translate(${mx*16}px,${y*.1}px)`},ask=()=>{if(!tick)tick=requestAnimationFrame(par)};
addEventListener('scroll',ask,{passive:true});if(!touch)$('.hero').addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;ask()});par();
/* showreel */
const rl=$('#reel'),rp=$('#rp');let stop=calm;const rs=()=>rp.classList.toggle('off',rl.paused);rl.onplay=rl.onpause=rs;rp.onclick=()=>{stop=!rl.paused;stop?rl.pause():rl.play()};new IntersectionObserver(e=>{e[0].isIntersecting&&!stop?rl.play().catch(()=>{}):rl.pause()},{threshold:.2}).observe(rl);rs();
/* grid */
const cards=$$('.card'),more=$('#more');let f='all',all=false;const FIRST=['break','series-351','khi-nguoi-xa-toi','fashion-show','oxford-384','ban-long','boots','ngoai','bao-tram','loafer-702','codupha','burgundy'],PAT=['a','b','c','','','','c','b'];
const grid=$('#grid');function lay(){let o=cards.filter(c=>f==='all'||c.dataset.c===f);if(f==='all'){const k=c=>{const i=FIRST.indexOf(c.dataset.id);return i<0?99:i};o=o.slice().sort((x,y)=>k(x)-k(y))}const s=f==='all'&&!all?o.slice(0,11):o.slice();cards.forEach(c=>c.className='card hide');
/* ô ngang lớn chỉ nhận ảnh ngang; hàng cuối luôn kín lưới */
const n=s.length,r=n%8,P=f==='photo'?['b','c','','','','c','b']:f==='bts'?['','','']:s.map((_,i)=>PAT[i%8]);if(P.length===n&&f!=='photo'&&f!=='bts'){if(r===2||r===4||r===7)P[n-1]='a';if(r===5){P[n-2]='b';P[n-1]='c'}}
const wide=c=>{const m=$('img',c);return m.getAttribute('width')>m.getAttribute('height')*1.2};P.forEach((p,i)=>{if(p==='a'&&!wide(s[i])){let k=s.findIndex((c,q)=>q>i&&P[q]!=='a'&&wide(c));if(k<0)k=s.findLastIndex((c,q)=>P[q]!=='a'&&wide(c));if(k>=0)[s[i],s[k]]=[s[k],s[i]]}});
s.forEach((c,i)=>{c.className='card '+(P[i]||'');grid.append(c)});more.style.display=n<o.length?'':'none'}
$$('.flt button').forEach(b=>b.onclick=()=>{f=b.dataset.f;$$('.flt button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});lay()});more.onclick=()=>{all=true;lay()};lay();
/* mọi mục tự chạy khi vào khung nhìn, dừng khi ra ngoài */
const play=c=>{const v=$('video',c);if(!v||calm)return;if(!v.src){v.src=v.dataset.src;v.addEventListener('playing',()=>c.classList.add('pl'),{once:true})}v.play().catch(()=>{})},halt=c=>{const v=$('video',c);if(v&&v.src)v.pause()};
const vo=new IntersectionObserver(E=>E.forEach(e=>e.isIntersecting?play(e.target):halt(e.target)),{threshold:.15,rootMargin:'120px 0px'});cards.concat($$('.fx')).forEach(c=>vo.observe(c));
/* project view */
function show(id){const i=W.findIndex(w=>w.id===id);if(i<0)return;cur=id;const w=W[i],l=L(),a=W[(i+W.length-1)%W.length],b=W[(i+1)%W.length],q=w.im[0];const head=w.v?`<video class="dv" src="video/${w.v}.mp4" poster="img/${q[0]}.webp" muted loop playsinline onloadedmetadata="this.classList.toggle('tall',this.videoHeight>this.videoWidth)" ${calm?'controls':'autoplay'}></video>`:`<img class="dv" src="img/${q[0]}.webp" alt="" style="object-position:50% 30%">`,rest=w.v?w.im:w.im.slice(1);
db.innerHTML=`${head}<div class="di"><h2 id="dt">${esc(w.t[l])}</h2><div><p class="m">${esc(w.m[l])}</p><p>${esc(w.d[l])}</p>${w.ai?`<p class="n">${w.ai===2?['Toàn bộ hình ảnh trong phim được tạo bằng AI.','All images in this film are AI-generated.'][l]:['Có sử dụng cảnh tạo bằng AI.','Features AI-generated scenes.'][l]}</p>`:''}</div></div><div class="gl${rest.length<2?' one':''}">${rest.map(m=>`<img src="img/${m[0]}.webp" width="${m[1]}" height="${m[2]}" loading="lazy" alt="${esc(w.t[l])}">`).join('')}</div><div class="nx"><button data-go="${a.id}"><small>${['Dự án trước','Previous'][l]}</small>${esc(a.t[l])}</button><button data-go="${b.id}"><small>${['Dự án tiếp theo','Next'][l]}</small>${esc(b.t[l])}</button></div>`;
if(!dg.open){dg.showModal();document.body.style.overflow='hidden'}dg.scrollTop=0}
const open=id=>{back=document.activeElement;history.pushState(0,'','#'+id);show(id)};cards.forEach(c=>c.onclick=e=>{e.preventDefault();open(c.dataset.id)});$$('.fx').forEach(b=>b.onclick=()=>open('fashion-show'));
db.onclick=e=>{const g=e.target.closest('[data-go]');if(g){history.replaceState(0,'','#'+g.dataset.go);show(g.dataset.go)}};$('#dx').onclick=()=>dg.close();
dg.onclose=()=>{cur=null;db.innerHTML='';document.body.style.overflow='';if(W.some(w=>'#'+w.id===location.hash))history.replaceState(0,'',location.pathname+location.search);back&&back.focus({preventScroll:true})};
const hash=()=>{const h=location.hash.slice(1);W.some(w=>w.id===h)?show(h):dg.open&&dg.close()};addEventListener('popstate',hash);hash();
/* reveal */
const io=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8%'});$$('.hdg,.acc,.about>*,.exp li').forEach(e=>{e.classList.add('rv');io.observe(e)});
lang(R.dataset.l);
