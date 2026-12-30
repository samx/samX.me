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
  const copyStatus = $("#copy-status");
  $("#copy-email").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("technicalshyam68@gmail.com"); copyStatus.textContent = "Email copied."; }
    catch { copyStatus.textContent = "technicalshyam68@gmail.com"; }
  });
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

if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const el=document.getElementById('role'),words=[el.textContent,'AI & ML Enthusiast','Building SamXStudy'];
 let i=0;
 function next(){i=(i+1)%words.length;let n=0;const tick=setInterval(()=>{el.textContent=words[i].slice(0,++n);if(n===words[i].length){clearInterval(tick);setTimeout(next,3400)}},55)}
 setTimeout(next,4200)
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:480,easing:'ease-out'});reveal.unobserve(e.target)}}))
document.querySelectorAll('.section-heading,article,.contact-card').forEach(el=>reveal.observe(el))
}
