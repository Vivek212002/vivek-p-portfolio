const $=i=>document.getElementById(i),all=s=>document.querySelectorAll(s);
["All","Performance Marketing","Social media"].forEach((t,i)=>{const b=document.createElement("button");b.textContent=t;if(!i)b.className="on";
b.onclick=()=>{all("#filters button").forEach(x=>x.classList.toggle("on",x==b));all("#work .card").forEach(c=>c.hidden=t!="All"&&c.dataset.k!=t)};$("filters").append(b)});
all(".shotbtn").forEach(b=>b.onclick=()=>{$("detail").innerHTML="<h3>"+b.textContent+"</h3>"+b.querySelector("img").outerHTML;$("dlg").showModal()});
$("menu").onclick=()=>$("menu").setAttribute("aria-expanded",$("links").classList.toggle("open"));
$("links").onclick=()=>$("links").classList.remove("open");
$("form").onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);location.href="mailto:branvelopeofficial@gmail.com?subject="+encodeURIComponent("Enquiry from "+d.get("n"))+"&body="+encodeURIComponent(d.get("m")+"\n\n"+d.get("e"))};
if("IntersectionObserver"in window){
const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("in")),{threshold:.02});all(".reveal").forEach(e=>o.observe(e))}

const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const onScroll=()=>{const d=document.documentElement;$("bar").style.transform=`scaleX(${scrollY/(d.scrollHeight-innerHeight||1)})`;
let cur="";all("section[id]").forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.id});
all(".links a").forEach(a=>a.classList.toggle("now",a.hash=="#"+cur));
if(!still)all(".ghostword").forEach(g=>g.style.transform=`translateX(${g.getBoundingClientRect().top*.12}px)`)};
addEventListener("scroll",onScroll,{passive:true});onScroll();
if(!still){
const roles=["Digital Marketer","Social Media Manager","Marketing Specialist","Founder of Branvelope"];let r=0;
setInterval(()=>{$("role").classList.add("out");setTimeout(()=>{$("role").textContent=roles[++r%roles.length];$("role").classList.remove("out")},300)},2600);
const sets=[["h2",{translate:"-70px 0"}],["section p,.brand,footer",{translate:"0 30px"}],["#about h3",{translate:"50px 0"}],
[".skills .pill,.tools img,.filters button",{scale:".4"}],["#work .card",{translate:"0 80px",rotate:"4deg"}],[".shotbtn",{scale:".75"}],
["details",{translate:"90px 0"}],[".dark .row",{translate:"-90px 0"}],["#form>*",{translate:"0 40px",scale:".92"}]];
const fx=new Map();sets.forEach(([q,f])=>all(q).forEach(e=>fx.set(e,f)));
const seen=new WeakSet();
const io=new IntersectionObserver(es=>{let i=0;es.forEach(e=>{const t=e.target;if(!e.isIntersecting){seen.delete(t);return}if(seen.has(t))return;seen.add(t);
t.animate([{opacity:0,...fx.get(t)},{opacity:1,translate:"0 0",scale:"1",rotate:"0deg"}],{duration:700,delay:Math.min(i++,8)*80,easing:"cubic-bezier(.2,.8,.2,1)",fill:"backwards"})})});
fx.forEach((f,e)=>io.observe(e));
const hero=document.querySelector(".hero"),pic=hero.querySelector("img"),n1=hero.querySelector("h1 span"),n2=hero.querySelector("h1 b"),mq=document.querySelector(".marquee");
const move=()=>{const p=Math.min(scrollY/hero.offsetHeight,1);n1.style.translate=`${-p*160}px 0`;n2.style.translate=`${p*160}px 0`;pic.style.scale=1+p*.12;mq.firstChild.style.marginLeft=`${-(scrollY%600)*.4}px`};
addEventListener("scroll",move,{passive:true});move();
if(matchMedia("(hover:hover)").matches)all("#work .card").forEach(c=>{
c.onmousemove=e=>{const b=c.getBoundingClientRect();c.style.transform=`perspective(700px) rotateY(${((e.clientX-b.left)/b.width-.5)*10}deg) rotateX(${(.5-(e.clientY-b.top)/b.height)*10}deg)`};
c.onmouseleave=()=>c.style.transform=""})}

// Services strip: always scrolls, independent of device motion settings
(() => {
  const track = document.querySelector(".marquee div");
  let x = 0, last;
  const step = now => {
    const half = track.scrollWidth / 2;
    x = (x + Math.min(now - (last ?? now), 50) * 0.06) % half;
    last = now;
    track.style.transform = `translateX(${-x}px)`;
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
})();
