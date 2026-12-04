const SUPABASE_URL="https://gllpjskthchlvrhaafuj.supabase.co";
const SUPABASE_KEY="sb_publishable_eTc0tFn1jSmOIxy6aF6Qwg_-hBMqkXh";
const supabaseClient=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
const BUCKET="cabshia-memories";
const categories=["Inspirational Stories","Life Lessons","Wisdom & Quotes","Friendship Stories","Short Messages","Positive Reminders"];
const pieces=[
{id:"s1",category:"Inspirational Stories",type:"ORIGINAL STORY",title:"The Small Steps",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",text:"A young person once looked at a long mountain path and felt too tired to begin. The top seemed impossibly far away. An older traveler said, “Do not promise to reach the top today. Just promise to take the next step.” So the young person walked a little, rested, and walked again. The mountain did not become shorter, but the journey became possible.",lesson:"Big goals are reached through small, repeated actions. You do not need to finish everything today; you only need to keep moving.",source:"Original illustrative story — not presented as a verified real-life event."},
{id:"s2",category:"Inspirational Stories",type:"ORIGINAL STORY",title:"A Light in the Window",image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",text:"During a difficult season, a woman made one simple habit: every evening she wrote down one thing she had managed to do. Some days it was finishing a task. Other days it was simply getting out of bed and trying again. After many weeks, she looked back and saw that even her smallest efforts had carried her forward.",lesson:"Do not ignore the quiet victories. Progress is not always loud or easy to see.",source:"Original illustrative story — not presented as a verified real-life event."},
{id:"l1",category:"Life Lessons",type:"LIFE LESSON",title:"The Tree That Takes Its Time",image:"https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=85",text:"A tree does not grow tall in one morning. It spends time building roots where nobody can see them. When strong winds arrive, those hidden roots help it stand. People are often the same: learning, practicing, and becoming stronger can happen quietly before anyone notices.",lesson:"Build your roots: knowledge, patience, good character, and consistency. Visible success grows from invisible effort.",source:"Original reflection inspired by nature."},
{id:"l2",category:"Life Lessons",type:"LIFE LESSON",title:"Listen Before You Answer",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",text:"Not every disagreement needs a quick reply. Sometimes a person is not asking you to solve everything; they simply want to feel heard. A calm question can prevent a careless answer, and a little patience can protect a valuable friendship.",lesson:"Understanding someone is often more useful than winning an argument.",source:"Original reflection."},
{id:"w1",category:"Wisdom & Quotes",type:"WISDOM",title:"Your Own Pace",image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",text:"Do not measure your whole journey using somebody else's chapter. People begin in different places, carry different responsibilities, and learn at different speeds.",lesson:"Keep learning and moving at a pace you can sustain.",source:"Original wording."},
{id:"w2",category:"Wisdom & Quotes",type:"QUOTE",title:"The Value of Time",image:"https://images.unsplash.com/photo-1501139083538-0139583c060f?auto=format&fit=crop&w=1200&q=85",text:"“The two most powerful warriors are patience and time.”",lesson:"Some things need steady effort and enough time to become what they can be.",source:"Attributed to Leo Tolstoy; wording and attribution should be independently verified before formal publication."},
{id:"f1",category:"Friendship Stories",type:"ORIGINAL STORY",title:"The Friend Who Remembered",image:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85",text:"Two friends were busy with their own responsibilities. They could not talk every hour, and some days passed quietly. But one friend remembered an important day and sent a simple message: “I hope today is kind to you.” It did not take long to write, yet it reminded the other person that friendship can remain present even when people are busy.",lesson:"Friendship is not measured only by constant conversation. Thoughtfulness, respect, and remembering each other matter too.",source:"Original illustrative story."},
{id:"f2",category:"Friendship Stories",type:"FRIENDSHIP THOUGHT",title:"Room to Grow",image:"https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=85",text:"A good friendship gives each person room to learn, make mistakes, celebrate progress, and become better. It does not ask either person to stop growing; it offers encouragement along the way.",lesson:"Support each other's goals while respecting each other's time and boundaries.",source:"Original reflection."},
{id:"m1",category:"Short Messages",type:"A LITTLE MESSAGE",title:"For a Heavy Day",image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",text:"Take a breath. You do not have to solve every problem at once. Give yourself a little patience, do the next helpful thing, and remember that a difficult day is only one part of your story.",lesson:"One step at a time is still forward.",source:"Original message."},
{id:"m2",category:"Short Messages",type:"A LITTLE MESSAGE",title:"A Reminder for Today",image:"https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=85",text:"May your effort be meaningful, your heart feel lighter, and your day contain at least one reason to smile. Keep going gently.",lesson:"You deserve kindness from yourself, too.",source:"Original message."},
{id:"p1",category:"Positive Reminders",type:"POSITIVE REMINDER",title:"You Are Still Learning",image:"https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1200&q=85",text:"You are allowed to be a beginner. You are allowed to ask questions, make corrections, and try again. A mistake can teach you something without defining who you are.",lesson:"Be patient with the person you are becoming.",source:"Original reminder."},
{id:"p2",category:"Positive Reminders",type:"POSITIVE REMINDER",title:"Notice the Good",image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",text:"Even in a busy week, look for one good thing: a kind word, a lesson learned, a task completed, or a peaceful moment. Small good things are still worth noticing.",lesson:"Gratitude does not erase difficulties; it helps us notice that difficulties are not the whole picture.",source:"Original reminder."}
];
const $=id=>document.getElementById(id);
let currentCategory=categories[0], currentIndex=0;
let saved=JSON.parse(localStorage.getItem("cabshiaOpenWhenSaved")||"[]");
let history=JSON.parse(localStorage.getItem("cabshiaOpenWhenHistory")||"{}");
let currentUser=null;
function escapeHTML(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function categoryPieces(){return pieces.filter(p=>p.category===currentCategory);}
function renderCategories(){
 $("categoryList").innerHTML=categories.map(c=>'<button class="category-btn '+(c===currentCategory?"active":"")+'" data-category="'+escapeHTML(c)+'">'+escapeHTML(c)+'</button>').join("");
 document.querySelectorAll(".category-btn").forEach(b=>b.addEventListener("click",()=>selectCategory(b.dataset.category)));
}
function selectCategory(category){
 currentCategory=category;
 const list=categoryPieces();
 const remembered=history[category];
 currentIndex=remembered?Math.max(0,list.findIndex(p=>p.id===remembered)):0;
 if(currentIndex<0)currentIndex=0;
 renderCategories();renderPiece();
}
function renderPiece(){
 const list=categoryPieces(), p=list[currentIndex];
 if(!p)return;
 $("pieceImage").src=p.image;$("pieceImage").alt=p.title;
 $("pieceType").textContent=p.type;$("pieceCategory").textContent=p.category.toUpperCase();
 $("pieceTitle").textContent=p.title;$("pieceText").textContent=p.text;
 $("pieceLesson").textContent=p.lesson;$("lessonBox").classList.toggle("hidden",!p.lesson);
 $("pieceSource").textContent=p.source||"";
 $("previousBtn").disabled=currentIndex===0;
 $("nextBtn").disabled=list.length<2;
 $("saveBtn").disabled=false;
 $("saveBtn").textContent=saved.includes(p.id)?"♥ Saved":"♡ Save";
 history[currentCategory]=p.id;localStorage.setItem("cabshiaOpenWhenHistory",JSON.stringify(history));
}
function renderSaved(){
 $("savedCount").textContent=saved.length;
 $("savedList").innerHTML=saved.length?saved.map(id=>{const p=pieces.find(x=>x.id===id);return p?'<div class="saved-item"><span>'+escapeHTML(p.title)+' · '+escapeHTML(p.category)+'</span><button data-remove="'+id+'">Remove</button></div>':""}).join(""):'<p class="empty">No saved words yet.</p>';
 document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{saved=saved.filter(id=>id!==b.dataset.remove);localStorage.setItem("cabshiaOpenWhenSaved",JSON.stringify(saved));renderSaved();renderPiece();}));
}
$("previousBtn").addEventListener("click",()=>{if(currentIndex>0){currentIndex--;renderPiece();}});
$("nextBtn").addEventListener("click",()=>{const n=categoryPieces().length;if(n>1){currentIndex=(currentIndex+1)%n;renderPiece();}});
$("saveBtn").addEventListener("click",()=>{const id=categoryPieces()[currentIndex].id;saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];localStorage.setItem("cabshiaOpenWhenSaved",JSON.stringify(saved));renderSaved();renderPiece();});
$("savedToggle").addEventListener("click",()=>$("savedList").classList.toggle("hidden"));
async function loadBestMemories(){
 const target=$("bestMemories");
 try{
  const {data,error}=await supabaseClient.from("memories").select("id,title,memory_date,description,photo_paths,status").eq("status","approved").order("memory_date",{ascending:false}).limit(6);
  if(error)throw error;
  if(!data||!data.length){target.innerHTML='<p class="empty">Approved memories from Memory Wall will appear here.</p>';return;}
  target.innerHTML="";
  for(const m of data){
   let imageURL="";
   if(m.photo_paths&&m.photo_paths.length){const {data:img}=await supabaseClient.storage.from(BUCKET).createSignedUrl(m.photo_paths[0],3600);imageURL=img?.signedUrl||"";}
   const card=document.createElement("article");card.className="memory-card";
   if(imageURL){const img=document.createElement("img");img.src=imageURL;img.alt=m.title;card.appendChild(img);}
   const info=document.createElement("div");info.className="memory-info";
   const title=document.createElement("h3");title.textContent=m.title||"A special memory";
   const desc=document.createElement("p");desc.textContent=(m.description||"A moment worth remembering.").slice(0,110);
   info.append(title,desc);card.appendChild(info);target.appendChild(card);
  }
 }catch(error){console.error("Open When memories:",error);target.innerHTML='<p class="empty">Memories could not load right now. Please try again later.</p>';}
}
async function start(){
 const {data,error}=await supabaseClient.auth.getUser();
 if(error||!data.user){window.location.replace("login.html");return;}
 currentUser=data.user;
 renderCategories();renderPiece();renderSaved();await loadBestMemories();
}
start();
