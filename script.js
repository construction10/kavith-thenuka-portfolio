const DEFAULT_DATA = {
  name:"Kavith Thenuka", role:"Web Developer", initials:"KT",
  availability:"Available for opportunities",
  intro:"I create modern, clean and engaging websites that help bring ideas to life. Welcome to my little corner of the internet.",
  aboutHeadline:"I'm Kavith Thenuka, a web developer who enjoys turning ideas into useful and beautiful digital experiences.",
  aboutBody:"I love learning new things, solving problems and building websites that look great on every screen. This portfolio is where I'll share my journey and the projects I create.",
  tagline:"Curious by nature.", goal:"Always learning. Always building.",
  email:"your-email@example.com", phone:"", contactText:"Have a project in mind or just want to say hello? Send me a message.",
  socials:[{label:"GitHub",url:"#"},{label:"LinkedIn",url:"#"},{label:"Instagram",url:"#"}],
  skills:[
    {name:"HTML5",description:"Building clear, structured web pages.",level:80,icon:"5"},
    {name:"CSS3",description:"Creating responsive and attractive designs.",level:75,icon:"✳"},
    {name:"JavaScript",description:"Adding interaction and useful features.",level:55,icon:"JS"},
    {name:"Responsive Design",description:"Making websites work on every screen.",level:70,icon:"▣"}
  ],
  services:[
    {name:"Website Development",description:"Building responsive websites for your ideas.",icon:"⌘"},
    {name:"Web Design",description:"Creating clean and modern website layouts.",icon:"✦"},
    {name:"Website Updates",description:"Improving content, layout and website usability.",icon:"↗"},
    {name:"Mobile-Friendly Design",description:"Making pages look good on phones and computers.",icon:"▣"}
  ],
  projects:[
    {name:"Project One",type:"WEB DESIGN / 01",description:"Replace this with a short description of your first project.",image:"",link:"#",tags:"HTML, CSS, JavaScript"},
    {name:"Project Two",type:"DEVELOPMENT / 02",description:"Add details about another website or project you have created.",image:"",link:"#",tags:"HTML, CSS, JavaScript"}
  ],
  experience:[{title:"Your role or experience",place:"Company / Personal work",date:"2026 — Present",description:"Add a short description of what you do here."}],
  education:[{title:"Your qualification",place:"School / Institute",date:"Year",description:"Add your course or education details here."}]
};
const portfolioSupabase = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_PUBLISHABLE_KEY);
async function loadData(){
 try {
   const { data, error } = await portfolioSupabase.from("portfolio_content").select("content").eq("section","main").maybeSingle();
   if (error) throw error;
   return data?.content ? {...DEFAULT_DATA, ...data.content} : DEFAULT_DATA;
 } catch(error) {
   console.error("Could not load portfolio data from Supabase:", error);
   return DEFAULT_DATA;
 }
}
function safe(value=""){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
async function renderPortfolio(){
 const d=await loadData(), first=d.name.split(" ")[0]||d.name, rest=d.name.split(" ").slice(1).join(" ");
 document.title=`${d.name} | ${d.role}`;
 document.getElementById("heroName").innerHTML=`${safe(first)}${rest?`<br><span class="name-last">${safe(rest)}.</span>`:"."}`;
 document.getElementById("heroRole").textContent=d.role;document.getElementById("heroIntro").textContent=d.intro;
 document.getElementById("availabilityText").textContent=d.availability;document.getElementById("cardName").textContent=d.name;
 document.getElementById("cardRole").textContent=d.role;document.getElementById("avatarInitials").textContent=d.initials||d.name.split(" ").map(x=>x[0]).join("").slice(0,2).toUpperCase();
 document.getElementById("aboutHeadline").textContent=d.aboutHeadline;document.getElementById("aboutBody").textContent=d.aboutBody;
 document.getElementById("aboutTagline").textContent=d.tagline;document.getElementById("aboutGoal").textContent=d.goal;
 document.getElementById("emailLink").href=`mailto:${d.email}`;document.getElementById("emailLink").innerHTML=`${safe(d.email)} <span>↗</span>`;
 document.getElementById("phoneText").textContent=d.phone?`Phone: ${d.phone}`:"";document.getElementById("contactText").textContent=d.contactText;
 document.getElementById("footerText").textContent=`Designed & built by ${d.name}.`;
 document.getElementById("socialLinks").innerHTML='<span>FIND ME ON</span>'+d.socials.map(s=>`<a href="${safe(s.url)}" target="_blank" rel="noopener" aria-label="${safe(s.label)}">${safe(s.label.slice(0,2))}</a>`).join("");
 const skillIcon=(s)=>`<div class="skill-icon">${safe(s.icon||"✦")}</div>`;
 document.getElementById("skillsGrid").innerHTML=d.skills.map(s=>`<article class="skill-card glass-card reveal">${skillIcon(s)}<h3>${safe(s.name)}</h3><p>${safe(s.description)}</p><div class="skill-level"><span style="width:${Math.max(0,Math.min(100,Number(s.level)||0))}%"></span></div></article>`).join("");
 document.getElementById("servicesGrid").innerHTML=d.services.map(s=>`<article class="skill-card glass-card reveal">${skillIcon(s)}<h3>${safe(s.name)}</h3><p>${safe(s.description)}</p></article>`).join("");
 document.getElementById("projectsGrid").innerHTML=d.projects.map(p=>`<article class="project-card glass-card reveal"><div class="project-art">${p.image?`<img src="${safe(p.image)}" alt="${safe(p.name)}">`:`<div class="project-placeholder">${safe(p.name)}</div>`}</div><div class="project-info"><div><p class="project-type">${safe(p.type||"PROJECT")}</p><h3>${safe(p.name)}</h3></div><a href="${safe(p.link||"#")}" target="_blank" rel="noopener" class="project-link" aria-label="Open ${safe(p.name)}">↗</a></div><p class="project-description">${safe(p.description)}</p><div class="tag-row">${String(p.tags||"").split(",").filter(Boolean).map(t=>`<span>${safe(t.trim())}</span>`).join("")}</div></article>`).join("");
 const timeline=(items)=>items.map(i=>`<article class="timeline-item glass-card"><h4>${safe(i.title)}</h4><div class="meta">${safe(i.place)} · ${safe(i.date)}</div><p>${safe(i.description)}</p></article>`).join("");
 document.getElementById("experienceList").innerHTML=timeline(d.experience);document.getElementById("educationList").innerHTML=timeline(d.education);
 document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"));
}
const menuToggle=document.getElementById("menuToggle"),navLinks=document.getElementById("navLinks");
menuToggle.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});
document.querySelectorAll(".nav-link,.nav-cta").forEach(a=>a.addEventListener("click",()=>{navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}));
const form=document.getElementById("contactForm");
form.addEventListener("submit",e=>{e.preventDefault();const d=loadData(),f=new FormData(form);const subject=encodeURIComponent(`Portfolio message from ${f.get("name")}`),body=encodeURIComponent(`Name: ${f.get("name")}\nEmail: ${f.get("email")}\n\nMessage:\n${f.get("message")}`);location.href=`mailto:${d.email}?subject=${subject}&body=${body}`;document.getElementById("formHint").textContent="Your email app should open with your message ready.";});
renderPortfolio();
