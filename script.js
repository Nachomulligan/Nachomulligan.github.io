const projects = [
  {title:"R.A.I.D.",category:"Strategy",filter:"strategy",image:"https://img.itch.zone/aW1nLzMxNzk4OTE3LnBuZw==/315x250%23c/DMgv4y.png",url:"https://wishedclover48.itch.io/raid",short:"Build by day, defend by night, and gather the resources needed to get home.",description:"A roguelike tower defense game set on an alien planet. Extract resources, build your defenses and survive waves of insects while working to repair your ship.",role:"3D art, shaders and gameplay systems programming",tags:["Tower defense","Roguelike","Team project"],featured:true},
  {title:"SALCHIRUSH",category:"Microgames",filter:"action",image:"https://img.itch.zone/aW1nLzI4OTgzMTI2LnBuZw==/315x250%23c/AfDPIN.png",url:"https://nachomulligan.itch.io/salchirus",short:"A little sausage, a chaotic kitchen, and microgames that keep getting faster.",description:"A fast-paced collection of memory, timing and reflex microgames. Survive kitchen chaos as each completed round pushes the pace higher.",role:"Lead programmer for the microgame mechanics",tags:["Microgames","Timing","Unity"],featured:true},
  {title:"Tiny Gladiator",category:"Action",filter:"action",image:"https://img.itch.zone/aW1nLzI0MTQ1NjY2LnBuZw==/315x250%23c/kToIh5.png",url:"https://zeki19.itch.io/tiny-gladiator",short:"Fight for freedom in an arena where bosses demand changing combat styles.",description:"An arena action game set in ancient Rome. Learn boss patterns, switch weapons and adapt your fighting style as each battle evolves.",role:"Game design and programming support",tags:["Boss fights","Combat","Team project"],featured:true},
  {title:"Booth",category:"Simulation",filter:"other",image:"https://img.itch.zone/aW1nLzI4OTgxMDA3LnBuZw==/315x250%23c/iBlKvC.png",url:"https://nachomulligan.itch.io/booth",short:"Work a ticket booth on the night of a legendary film premiere.",description:"A real-time management game set at a ticket window in 1977. Check payments, spot counterfeits and decide who gets in before time runs out.",tags:["Simulation","Time pressure","Team project"]},
  {title:"LabSafe",category:"Educational",filter:"other",image:"https://img.itch.zone/aW1nLzI4OTgxMDE1LnBuZw==/315x250%23c/17hQ8J.png",url:"https://mymysutra.itch.io/labsafe",short:"Explore a laboratory, identify risks and practice safe decisions.",description:"An educational serious game about safety in interactive laboratory environments. Explore, identify hazards and solve practical situations. The itch.io page marks it as in development.",tags:["Serious game","Educational","In development"]},
  {title:"Glacier Guardian",category:"Action",filter:"action",image:"https://img.itch.zone/aW1nLzI4OTgyNzIxLnBuZw==/315x250%23c/6%2FN95s.png",url:"https://nachomulligan.itch.io/glacier-guardian",short:"Protect a glacier for 60 seconds against cracks, intruders and the sun.",description:"A real-time action game about trying to save what may already be lost. Created for the Emergencia GameJam III at UADE.",tags:["Game jam","Real-time","Environmental"]},
  {title:"PSYCHE",category:"Narrative horror",filter:"narrative",image:"https://img.itch.zone/aW1nLzI0Mjk3MTU2LnBuZw==/315x250%23c/v72mkb.png",url:"https://mymysutra.itch.io/psyche",short:"An alternate-control arcade horror experience in a strange clinic.",description:"Treat a stream of patients at the Cosmic psychology office using their case files and an unusual physical control setup. The published game is in Spanish.",tags:["Horror","Arcade","Alternate controls"]},
  {title:"EndTime Keep",category:"Shooter",filter:"action",image:"https://img.itch.zone/aW1nLzI4OTgxNzk1LnBuZw==/315x250%23c/n12wzp.png",url:"https://frank-sip.itch.io/endtime-keep",short:"Defend a caravan against waves of undead in a ruined city.",description:"A survival shooter in which firepower and improvised defenses buy time against a growing zombie horde.",tags:["Shooter","Survival","Team project"]},
  {title:"Parkava",category:"Platformer",filter:"platformer",image:"https://img.itch.zone/aW1nLzI0MjY1MzQxLmpwZw==/315x250%23c/BsqZEK.jpg",url:"https://nachomulligan.itch.io/parkava",short:"A high-speed 3D delivery run where precision is everything.",description:"Race through obstacle courses and instant-death traps as a delivery driver. Master the double jump and reach the goal against the clock.",tags:["3D platformer","Precision","Unity"]},
  {title:"Tetra Dungeon",category:"Strategy",filter:"strategy",image:"https://img.itch.zone/aW1nLzE2OTI1ODkxLnBuZw==/315x250%23c/xGQIfh.png",url:"https://tetra-dungeon.itch.io/tetra-dungeon",short:"A roguelike dungeon adventure inspired by Tetris.",description:"Enter a randomly generated dungeon as a mage and use Tetra shapes to complete lines, defeat enemies and grow stronger.",tags:["Roguelike","Puzzle combat","Team project"]},
  {title:"The Scavenger",category:"Action",filter:"action",image:"https://img.itch.zone/aW1nLzI2NjA0MDUxLnBuZw==/315x250%23c/LYKZAk.png",url:"https://frank-sip.itch.io/the-scavenger",short:"An action game made with a collaborative team.",description:"A team action project featured on my itch.io profile. Visit the original game page for the current build and full credits.",tags:["Action","Team project"]},
  {title:"Futatsu no Shinzo",category:"Visual novel",filter:"narrative",image:"https://img.itch.zone/aW1nLzEzOTkzMzgyLmpwZw==/315x250%23c/Zi41LD.jpg",url:"https://mymysutra.itch.io/futatsu-no-shinzo",short:"A visual novel about two hearts.",description:"A collaborative visual novel published as Futatsu no shinzo (two hearts / dos corazones). Visit its itch.io page to explore the story.",tags:["Visual novel","Narrative","Team project"]}
];

const featuredGrid=document.querySelector("#featured-grid");
const projectGrid=document.querySelector("#project-grid");
const dialog=document.querySelector("#project-dialog");
const image=document.querySelector("#dialog-image");
const title=document.querySelector("#dialog-title");
const category=document.querySelector("#dialog-category");
const description=document.querySelector("#dialog-description");
const role=document.querySelector("#dialog-role");
const tags=document.querySelector("#dialog-tags");
const link=document.querySelector("#dialog-link");
let lastFocus=null;
const escapeHTML=value=>String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
function imageMarkup(project){return `<img src="${escapeHTML(project.image)}" alt="Cover art for ${escapeHTML(project.title)}" loading="lazy" decoding="async">`}
function render(){
  featuredGrid.innerHTML=projects.filter(p=>p.featured).map((p,i)=>`<article class="featured-card reveal"><div class="featured-image">${imageMarkup(p)}</div><div class="featured-content"><span class="project-index">SELECTED WORK / 0${i+1}</span><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.short)}</p><p class="role-line"><strong>My role:</strong> ${escapeHTML(p.role)}</p><button class="featured-open" type="button" data-project="${escapeHTML(p.title)}" aria-label="Read about ${escapeHTML(p.title)}">Explore project <span aria-hidden="true">↗</span></button></div></article>`).join("");
  projectGrid.innerHTML=projects.map(p=>`<article class="project-card reveal" data-category="${p.filter}"><div class="project-image">${imageMarkup(p)}</div><div class="project-info"><span class="project-type">${escapeHTML(p.category.toUpperCase())}</span><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.short)}</p><button class="project-open" type="button" data-project="${escapeHTML(p.title)}" aria-label="Read about ${escapeHTML(p.title)}">Project details <span aria-hidden="true">↗</span></button></div></article>`).join("");
  document.querySelector("#all-count").textContent=projects.length;
  document.querySelector("#result-count").textContent=`${projects.length} projects`;
}
render();

document.addEventListener("click",event=>{
  const trigger=event.target.closest("[data-project]");
  if(trigger){const project=projects.find(p=>p.title===trigger.dataset.project);if(project)openProject(project,trigger)}
});
function openProject(project,trigger){
  lastFocus=trigger;image.src=project.image;image.alt=`Cover art for ${project.title}`;title.textContent=project.title;category.textContent=project.category.toUpperCase();description.textContent=project.description;
  role.hidden=!project.role;role.replaceChildren();if(project.role){const strong=document.createElement("strong");strong.textContent="MY CONTRIBUTION  ";role.append(strong,document.createTextNode(project.role))}
  tags.replaceChildren(...project.tags.map(tag=>{const item=document.createElement("span");item.textContent=tag;return item}));link.href=project.url;
  dialog.showModal();document.body.style.overflow="hidden";
}
function closeProject(){dialog.close();document.body.style.overflow="";image.removeAttribute("src");lastFocus?.focus()}
document.querySelector(".dialog-close").addEventListener("click",closeProject);
dialog.addEventListener("click",event=>{if(event.target===dialog)closeProject()});
dialog.addEventListener("close",()=>{document.body.style.overflow="";lastFocus?.focus()});

document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{
  const filter=button.dataset.filter;
  document.querySelectorAll(".filter").forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",active)});
  let count=0;document.querySelectorAll(".project-card").forEach(card=>{const visible=filter==="all"||card.dataset.category===filter;card.hidden=!visible;if(visible)count++});
  document.querySelector("#result-count").textContent=`${count} ${count===1?"project":"projects"}`;
}));

const menu=document.querySelector(".menu-toggle"),navLinks=document.querySelector(".nav-links");
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",open);menu.setAttribute("aria-label",open?"Close menu":"Open menu");navLinks.classList.toggle("open",open)});
navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open menu");navLinks.classList.remove("open")}));

if("IntersectionObserver" in window&& !matchMedia("(prefers-reduced-motion: reduce)").matches){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}})},{threshold:.08,rootMargin:"0px 0px 35px 0px"});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el))}else document.querySelectorAll(".reveal").forEach(el=>el.classList.add("is-visible"));
