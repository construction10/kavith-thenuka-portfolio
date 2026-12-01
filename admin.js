const supabaseClient = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_PUBLISHABLE_KEY);
const defaults = {name:"Kavith Thenuka",role:"Web Developer",initials:"KT",availability:"Available for opportunities",intro:"I create modern, clean and engaging websites that help bring ideas to life. Welcome to my little corner of the internet.",aboutHeadline:"I'm Kavith Thenuka, a web developer who enjoys turning ideas into useful and beautiful digital experiences.",aboutBody:"I love learning new things, solving problems and building websites that look great on every screen. This portfolio is where I'll share my journey and the projects I create.",tagline:"Curious by nature.",goal:"Always learning. Always building.",email:"your-email@example.com",phone:"",contactText:"Have a project in mind or just want to say hello? Send me a message.",socials:[{label:"GitHub",url:"#"},{label:"LinkedIn",url:"#"},{label:"Instagram",url:"#"}],skills:[{name:"HTML5",description:"Building clear, structured web pages.",level:80,icon:"5"},{name:"CSS3",description:"Creating responsive and attractive designs.",level:75,icon:"✳"},{name:"JavaScript",description:"Adding interaction and useful features.",level:55,icon:"JS"},{name:"Responsive Design",description:"Making websites work on every screen.",level:70,icon:"▣"}],services:[{name:"Website Development",description:"Building responsive websites for your ideas.",icon:"⌘"},{name:"Web Design",description:"Creating clean and modern website layouts.",icon:"✦"},{name:"Website Updates",description:"Improving content, layout and website usability.",icon:"↗"}],projects:[{name:"Project One",type:"WEB DESIGN / 01",description:"Replace this with a short description of your first project.",image:"",link:"#",tags:"HTML, CSS, JavaScript"},{name:"Project Two",type:"DEVELOPMENT / 02",description:"Add details about another website or project you have created.",image:"",link:"#",tags:"HTML, CSS, JavaScript"}],experience:[{title:"Your role or experience",place:"Company / Personal work",date:"2026 — Present",description:"Add a short description of what you do here."}],education:[{title:"Your qualification",place:"School / Institute",date:"Year",description:"Add your course or education details here."}]};
let data = structuredClone(defaults);
const schemas={
 skills:[["name","Skill name"],["description","Description"],["level","Level (0–100)"],["icon","Icon / short text"]],
 services:[["name","Service name"],["description","Description"],["icon","Icon / short text"]],
 projects:[["name","Project name"],["type","Project category"],["description","Description"],["image","Image URL (optional)"],["link","Live project URL"],["tags","Technologies (comma separated)"]],
 experience:[["title","Role / position"],["place","Company / place"],["date","Date / period"],["description","Description"]],
 education:[["title","Course / qualification"],["place","School / institute"],["date","Year / period"],["description","Description"]],
 socials:[["label","Platform name"],["url","Profile URL"]]
};
function setStatus(message){document.getElementById("saveStatus").textContent=message;}
function showTab(name){
 document.querySelectorAll(".side-link").forEach(b=>b.classList.toggle("active",b.dataset.tab===name));
 document.querySelectorAll(".tab-panel").forEach(p=>p.classList.toggle("active",p.id===`tab-${name}`));
}
document.querySelectorAll(".side-link").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
function fillFields(){document.querySelectorAll("[data-field]").forEach(el=>el.value=data[el.dataset.field]??"");}
function renderList(key){
 const host=document.getElementById(key+"Editor"); host.innerHTML="";
 (data[key]||[]).forEach((item,index)=>{
  const card=document.createElement("div");card.className="repeat-card";
  schemas[key].forEach(([field,label])=>{
   const wrap=document.createElement("label");wrap.className=(field==="description"||field==="image"||field==="tags"||field==="url")?"wide":"";
   wrap.textContent=label;let input;
   if(field==="description"){input=document.createElement("textarea");input.rows=2;}
   else{input=document.createElement("input");input.type=field==="level"?"number":"text";if(field==="level"){input.min=0;input.max=100;}}
   input.value=item[field]??"";
   input.addEventListener("input",()=>{data[key][index][field]=field==="level"?Number(input.value):input.value;});
   wrap.appendChild(input);card.appendChild(wrap);
  });
  const remove=document.createElement("button");remove.className="remove-btn";remove.type="button";remove.textContent="Remove";
  remove.addEventListener("click",()=>{data[key].splice(index,1);renderList(key);});
  card.appendChild(remove);host.appendChild(card);
 });
}
function renderAll(){
 fillFields();["skills","services","projects","experience","education","socials"].forEach(renderList);
 document.getElementById("welcomeTitle").textContent=`Welcome, ${(data.name||"Admin").split(" ")[0]}!`;
}
document.querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>{
 const key=btn.dataset.add,item={};schemas[key].forEach(([field])=>item[field]=field==="level"?50:"");
 data[key].push(item);renderList(key);
}));
async function loadRemoteData(){
 const {data:row,error}=await supabaseClient.from("portfolio_content").select("content").eq("section","main").maybeSingle();
 if(error)throw error;
 data=row?.content?{...structuredClone(defaults),...row.content}:structuredClone(defaults);
 renderAll();
}
async function saveData(){
 document.querySelectorAll("[data-field]").forEach(el=>data[el.dataset.field]=el.value);
 setStatus("Saving to Supabase...");
 const {error}=await supabaseClient.from("portfolio_content").upsert(
  {section:"main",content:data,updated_at:new Date().toISOString()},
  {onConflict:"section"}
 );
 if(error){console.error(error);setStatus("Save failed: "+error.message);alert("Could not save to Supabase. Check the RLS policies and connection settings.\\n"+error.message);return false;}
 setStatus("Saved to Supabase. Website visitors can now see your updates.");
 return true;
}
document.getElementById("loginForm").addEventListener("submit",async e=>{
 e.preventDefault();const email=document.getElementById("adminEmail").value.trim();
 const password=document.getElementById("adminPassword").value;
 const errorNode=document.getElementById("loginError");errorNode.textContent="Signing in...";
 const {error}=await supabaseClient.auth.signInWithPassword({email,password});
 if(error){errorNode.textContent=error.message;return;}
 try{await loadRemoteData();openDashboard();}catch(err){errorNode.textContent="Signed in, but database load failed: "+err.message;}
});
function openDashboard(){
 document.getElementById("loginScreen").hidden=true;
 document.getElementById("dashboardScreen").hidden=false;
 document.querySelector(".admin-pill").textContent="● SUPABASE ADMIN";
}
async function init(){
 const {data:{session}}=await supabaseClient.auth.getSession();
 if(session){
  try{await loadRemoteData();openDashboard();}
  catch(err){document.getElementById("loginError").textContent="Database error: "+err.message;}
 }
}
document.getElementById("saveBtn").addEventListener("click",saveData);
document.getElementById("saveBtnBottom").addEventListener("click",saveData);
document.getElementById("logoutBtn").addEventListener("click",async()=>{await supabaseClient.auth.signOut();location.reload();});
document.getElementById("exportBtn").addEventListener("click",async()=>{
 const ok=await saveData();if(!ok)return;
 const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="kavith-portfolio-backup.json";a.click();URL.revokeObjectURL(a.href);
});
document.getElementById("importBtn").addEventListener("click",()=>document.getElementById("importFile").click());
document.getElementById("importFile").addEventListener("change",async e=>{
 const file=e.target.files[0];if(!file)return;
 try{const incoming=JSON.parse(await file.text());data={...structuredClone(defaults),...incoming};renderAll();setStatus("Backup loaded. Click Save changes to upload it to Supabase.");}
 catch(err){alert("That backup file could not be read.");}e.target.value="";
});
init();
