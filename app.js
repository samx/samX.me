(() => {
  const $ = (s) => document.querySelector(s);
  const theme = $("#theme");
  const root = document.documentElement;
  try { const saved = localStorage.getItem("shyam-theme"); if (saved === "dark" || saved === "light") root.dataset.theme = saved; } catch {}
  function setThemeLabel() {
    const dark = root.dataset.theme === "dark";
    theme.querySelector("span").textContent = dark ? "☀" : "☾";
    theme.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    document.querySelector('meta[name="theme-color"]').content = dark ? "#171717" : "#fffdf4";
  }
  setThemeLabel();
  theme.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("shyam-theme", root.dataset.theme); } catch {}
    setThemeLabel();
  });
  const menu = $("#menu"), nav = $("#nav");
  const closeMenu = () => {
    menu.setAttribute("aria-expanded", "false"); menu.setAttribute("aria-label", "Open navigation"); nav.classList.remove("open");
  };
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    if (open) closeMenu();
    else { menu.setAttribute("aria-expanded", "true"); menu.setAttribute("aria-label", "Close navigation"); nav.classList.add("open"); }
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { closeMenu(); menu.focus(); } });
  const filters = [...document.querySelectorAll(".filter")];
  const skills = [...document.querySelectorAll(".skill-card")];
  filters.forEach((button) => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filters.forEach((b) => { const selected = b === button; b.setAttribute("aria-pressed", String(selected)); b.classList.toggle("active", selected); });
    skills.forEach((card) => card.hidden = filter !== "all" && card.dataset.category !== filter);
  }));
  const dialog = $("#screenshot-dialog");
  let dialogTrigger;
  function openScreenshot(event) { dialogTrigger = event.currentTarget; dialog.showModal(); }
  $("#view-preview").addEventListener("click", openScreenshot);
  $("#image-preview").addEventListener("click", openScreenshot);
  $("#close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => dialogTrigger?.focus());
  const navLinks = [...nav.querySelectorAll("a")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => { const current = link.hash === "#" + entry.target.id; link.classList.toggle("active", current); if (current) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current"); });
        }
      }
    }, { rootMargin: "-20% 0px -62% 0px", threshold: 0 });
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
  }
})();


const line=document.querySelector('#readline');
function progress(){line.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'}
addEventListener('scroll',progress,{passive:true});progress();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const role=document.querySelector('#role'),list=[role.textContent,'AI & ML Enthusiast','Building SamXStudy','Building samXtype','Exploring AI Agents'];
 let idx=0,n=0,erase=false;
 function type(){if(document.hidden){setTimeout(type,500);return}n+=erase?-1:1;role.textContent=list[idx].slice(0,n);let delay=erase?28:64;if(n===list[idx].length){erase=true;delay=2900}else if(!n){erase=false;idx=(idx+1)%list.length;delay=140}setTimeout(type,delay)}
 type();
 const photo=document.querySelector('.photo');
 photo.onpointermove=e=>{if(e.pointerType!=='mouse')return;const b=photo.getBoundingClientRect();photo.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*16+'deg');photo.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*13+'deg')};
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{let i=0;for(const e of entries)if(e.isIntersecting){e.target.animate([{opacity:0,translate:'0 36px',scale:'.96'},{opacity:1,translate:'0 0',scale:'1'}],{delay:Math.min(i++,3)*85,duration:510,easing:'cubic-bezier(.18,.8,.24,1)',fill:'backwards'});observer.unobserve(e.target)}},{rootMargin:'0px 0px -4% 0px'});document.querySelectorAll('.section-heading,article,.contact-card,.principle-card').forEach(el=>observer.observe(el))}
}
const drill=document.querySelector('#drill'), sample=document.querySelector('#sample').textContent, result=document.querySelector('#result');
function score(){const count=[...drill.value].filter((ch,i)=>ch===sample[i]).length;result.textContent=count===sample.length?'Perfect!':count+' / '+sample.length+' correct'}
drill.addEventListener('input',score);
document.querySelector('#retry').onclick=()=>{drill.value='';score();drill.focus()};
