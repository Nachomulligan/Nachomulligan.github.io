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

projects.forEach(p => Object.assign(p, projectDetails[p.title] || {}));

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
  featuredGrid.innerHTML=projects.filter(p=>p.featured).map((p,i)=>`<article class="featured-card reveal" data-project="${escapeHTML(p.title)}" tabindex="0" role="button" aria-label="Open ${escapeHTML(p.title)} project details"><div class="featured-image">${imageMarkup(p)}<span class="play-overlay">VIEW PROJECT <b aria-hidden="true">↗</b></span></div><div class="featured-content"><span class="project-index">SELECTED WORK / 0${i+1}</span><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.short)}</p><p class="role-line"><strong>My role:</strong> ${escapeHTML(p.role)}</p><span class="featured-open">Project details <span aria-hidden="true">↗</span></span></div></article>`).join("");
  projectGrid.innerHTML=projects.map(p=>`<article class="project-card reveal" data-category="${p.filter}" data-project="${escapeHTML(p.title)}" tabindex="0" role="button" aria-label="Open ${escapeHTML(p.title)} project details"><div class="project-image">${imageMarkup(p)}<span class="play-overlay">VIEW PROJECT <b aria-hidden="true">↗</b></span></div><div class="project-info"><span class="project-type">${escapeHTML(p.category.toUpperCase())}</span><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.short)}</p><span class="project-open">Project details <span aria-hidden="true">↗</span></span></div></article>`).join("");
  document.querySelector("#all-count").textContent=projects.length;
  document.querySelector("#result-count").textContent=`${projects.length} projects`;
}
render();

function activateProjectCard(event){
  if(event.type==="keydown"&&!(["Enter"," "].includes(event.key)))return;
  const card=event.target.closest("[data-project]");
  if(!card)return;
  if(event.target.closest("a,button"))return;
  if(event.type==="keydown")event.preventDefault();
  const project=projects.find(p=>p.title===card.dataset.project);
  if(project)openProject(project,card);
}
document.addEventListener("click",activateProjectCard);
document.addEventListener("keydown",activateProjectCard);
let galleryIndex=0, currentProject=null;
const byId=id=>document.getElementById(id);
function showGallery(index){
  const gallery=currentProject.gallery?.length?currentProject.gallery:[currentProject.image];
  galleryIndex=(index+gallery.length)%gallery.length;
  image.src=gallery[galleryIndex]; image.alt=`${currentProject.title} screenshot ${galleryIndex+1} of ${gallery.length}`;
  byId("gallery-count").textContent=`${galleryIndex+1} / ${gallery.length}`;
  byId("gallery-controls").hidden=gallery.length<2;
  [...byId("gallery-thumbs").children].forEach((button,i)=>button.setAttribute("aria-current",i===galleryIndex?"true":"false"));
}
function openProject(project,trigger){
  if(!dialog.open)lastFocus=trigger;
  currentProject=project; dialog.dataset.theme=project.filter; title.textContent=project.title;category.textContent=project.category.toUpperCase();
  description.textContent=project.short;
  byId("dialog-overview").replaceChildren(...(project.overview||[project.description]).map(t=>{const p=document.createElement("p");p.textContent=t;return p}));
  const highlights=byId("dialog-highlights");highlights.replaceChildren();
  if(project.highlights?.length){const h=document.createElement("h3");h.textContent="Highlights";const ul=document.createElement("ul");project.highlights.forEach(t=>{const li=document.createElement("li");li.textContent=t;ul.append(li)});highlights.append(h,ul)}
  byId("dialog-status").textContent=project.status||"See itch.io";
  byId("dialog-team").textContent=project.team||"See itch.io";
  byId("dialog-platform").textContent=[project.engine,project.platform].filter(Boolean).join(" · ")||"See itch.io";
  role.textContent=project.contribution||project.role||"Role to be confirmed";
  tags.replaceChildren(...[...(project.engine?[project.engine]:[]),...project.tags].map(tag=>{const item=document.createElement("span");item.textContent=tag;return item}));link.href=project.url;
  const gallery=project.gallery?.length?project.gallery:[project.image];
  byId("gallery-thumbs").replaceChildren(...gallery.map((src,i)=>{const button=document.createElement("button");button.type="button";button.setAttribute("aria-label",`Show screenshot ${i+1}`);const thumb=document.createElement("img");thumb.src=src;thumb.alt="";thumb.loading="lazy";button.append(thumb);button.addEventListener("click",()=>showGallery(i));return button}));
  byId("gallery-thumbs").hidden=gallery.length<2;showGallery(0);
  const position=projects.indexOf(project);const prev=projects[(position-1+projects.length)%projects.length],next=projects[(position+1)%projects.length];
  byId("project-prev").textContent=`← Previous: ${prev.title}`;byId("project-prev").onclick=()=>{openProject(prev,trigger);dialog.scrollTop=0};
  byId("project-next").textContent=`Next: ${next.title} →`;byId("project-next").onclick=()=>{openProject(next,trigger);dialog.scrollTop=0};
  if(!dialog.open){dialog.showModal();document.body.style.overflow="hidden"}
}
byId("gallery-prev").addEventListener("click",()=>showGallery(galleryIndex-1));
byId("gallery-next").addEventListener("click",()=>showGallery(galleryIndex+1));
dialog.addEventListener("keydown",event=>{if(event.key==="ArrowLeft")showGallery(galleryIndex-1);if(event.key==="ArrowRight")showGallery(galleryIndex+1)});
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
