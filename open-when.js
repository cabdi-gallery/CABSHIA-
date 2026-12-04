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

const somaliContent={
s1:{title:"Tallaabooyinka Yaryar",text:"Wiil dhalinyaro ah ayaa arkay waddo dheer oo buurta kor u baxaysa, wuxuuna dareemay in aanu bilaabi karin. Meesha ugu sarreysa aad bay uga fogayd. Nin waayeel ah ayaa ku yidhi: “Ha ballanqaadin inaad maanta buurta gaadhi doonto; ballanqaad oo keliya inaad tallaabada xigta qaaddo.” Wiilkii wuu socday, wuu nastay, haddana wuu socday. Buurtu ma gaabin, balse safarku wuxuu noqday mid suuragal ah.",lesson:"Hadafyada waaweyn waxaa lagu gaadhaa tallaabooyin yaryar oo joogto ah. Ma aha inaad maanta wax walba dhammayso; waxa keliya ee lagaa rabo waa inaad hore u socoto."},
s2:{title:"Iftiin Daaqadda Ka Muuqda",text:"Xilli ay noloshu ku adkayd, haweeney ayaa samaysatay caado fudud: habeen kasta waxay qori jirtay hal shay oo ay maalintaas ku guulaysatay. Maalmo waxay dhammayn jirtay hawl; maalmo kalena waxay awoodi jirtay oo keliya inay kacdo oo mar kale isku daydo. Toddobaadyo ka dib, waxay aragtay in dadaalladeedii yaryaraa ay hore u sii wadeen.",lesson:"Ha yaraysan guulaha aamusan. Horumarku mar walba ma aha mid qaylo leh ama si fudud loo arko."},
l1:{title:"Geedka Waqtigiisa Qaata",text:"Geedku hal subax kuma dheeraado. Wuxuu waqti ku bixiyaa inuu xididdo yeesho, kuwaas oo aanay dadku arkin. Marka dabaylo xooggan yimaaddaan, xididdadaas qarsoon ayaa ka caawiya inuu istaago. Dadkuna sidaas oo kale ayay yihiin: waxbarashada, tababarka iyo adkaysigu mararka qaar si qarsoon ayay u dhacaan ka hor inta aan la dareemin.",lesson:"Xididdadaada dhis: aqoon, dulqaad, akhlaaq wanaagsan iyo joogtayn. Guusha muuqata waxay ka soo baxdaa dadaal aan muuqan."},
l2:{title:"Dhagayso Ka Hor Jawaabta",text:"Khilaaf kasta uma baahna jawaab degdeg ah. Mararka qaar qofku ma doonayo inaad wax walba u xaliso; wuxuu rabaa oo keliya in la dhagaysto. Su'aal deggan ayaa ka hortagi karta jawaab aan laga fiirsan, dulqaad yarina wuxuu ilaalin karaa saaxiibtinimo qiimo leh.",lesson:"Inaad qof fahanto ayaa marar badan ka faa'iido badan inaad dood ku guulaysato."},
w1:{title:"Xawaarahaaga Ku Soco",text:"Safarkaaga oo dhan ha ku cabbirin cutubka qof kale. Dadku meelo kala duwan ayay ka bilaabaan, masuuliyado kala duwan ayay wataan, xawaare kala duwanna wax bay ku bartaan.",lesson:"Sii wad barashada oo ku soco xawaare aad joogtayn karto."},
w2:{title:"Qiimaha Waqtiga",text:"“Labada dagaalyahan ee ugu awoodda badan waa dulqaadka iyo waqtiga.”",lesson:"Waxyaabaha qaar waxay u baahan yihiin dadaal joogto ah iyo waqti ku filan si ay u bislaadaan."},
f1:{title:"Saaxiibkii Xasuustay",text:"Laba saaxiib ayaa ku mashquulay masuuliyadahooda. Saacad kasta ma wada hadli jirin, maalmo qaarkoodna way kala maqnaan jireen. Laakiin midkood ayaa xasuustay maalin muhiim ah, wuxuuna diray farriin kooban: “Waxaan kuu rajaynayaa in maanta kuu noqoto maalin wanaagsan.” Qoraalku waqti badan ma qaadan, balse wuxuu qofka kale xasuusiyay in saaxiibtinimadu sii jirto xataa marka la mashquulsan yahay.",lesson:"Saaxiibtinimada laguma cabbiro wada sheekaysi joogto ah oo keliya. Tixgelinta, ixtiraamka iyo is-xasuusintu sidoo kale waa muhiim."},
f2:{title:"Meel Aad Ku Kobocdo",text:"Saaxiibtinimada wanaagsan waxay qof kasta siisaa fursad uu wax ku barto, khaladaad ku saxo, horumarkiisa ugu farxo, kuna fiicnaado. Ma kaa hor istaagto koritaankaaga; waxay kugu dhiirrigelisaa jidka.",lesson:"Taageera hadafyada midba midka kale, idinkoo ixtiraamaya waqtiga iyo xuduudaha qof kasta."},
m1:{title:"Maalin Culus",text:"Neef qoto dheer qaado. Looma baahna inaad hal mar xaliso dhibaato kasta. Naftaada dulqaad sii, samee tallaabada xigta ee waxtarka leh, xasuusnow in maalin adag ay tahay qayb keliya oo sheekadaada ka mid ah.",lesson:"Hal tallaabo markiiba waa horumar."},
m2:{title:"Xasuusin Maanta",text:"Waxaan kuu rajaynayaa in dadaalkaagu miro dhalo, niyaddaadu fududaato, maalintaadana ay ku jirto ugu yaraan hal sabab oo aad u dhoolla-caddayso. Si deggan u sii soco.",lesson:"Adiguna naftaada naxariis u muuji."},
p1:{title:"Weli Waxaad Ku Jirtaa Barasho",text:"Waa caadi inaad bilow tahay. Waa caadi inaad su'aalo waydiiso, khaladaadka saxdo, oo mar kale isku daydo. Khaladku wax buu ku bari karaa, balse ma qeexayo qofka aad tahay.",lesson:"U dulqaado qofka aad noqonayso."},
p2:{title:"Wanaagga U Fiirso",text:"Xataa toddobaad mashquul badan dhexdiisa, raadi hal shay oo wanaagsan: hadal naxariis leh, cashar aad baratay, hawl aad dhammaysay, ama daqiiqad deggan. Waxyaabaha yaryar ee wanaagsanina way mudan yihiin in la arko.",lesson:"Mahadnaqu dhibaatada ma tirtiro; wuxuu ina xasuusiyaa in dhibaatadu aanay ahayn sawirka oo dhan."}
};
const arabicContent={s1:{title:"الخطوات الصغيرة",text:"نظر شاب إلى طريق طويل يصعد الجبل وشعر بالتعب قبل أن يبدأ. بدت القمة بعيدة جدًا. فقال له مسافر مسن: «لا تعد بأن تصل إلى القمة اليوم، بل عِد فقط بأن تخطو الخطوة التالية». فسار قليلًا واستراح ثم واصل السير. لم يقصر الجبل، لكن الرحلة أصبحت ممكنة.",lesson:"تتحقق الأهداف الكبيرة بخطوات صغيرة متكررة. لا يلزم أن تنجز كل شيء اليوم؛ يكفي أن تواصل التقدم."},s2:{title:"نور في النافذة",text:"في فترة صعبة، اعتادت امرأة أن تكتب كل مساء شيئًا واحدًا استطاعت إنجازه. أحيانًا كانت تنهي مهمة، وأحيانًا كان إنجازها أن تنهض وتحاول من جديد. وبعد أسابيع أدركت أن جهودها الصغيرة كانت تدفعها إلى الأمام.",lesson:"لا تستهِن بالانتصارات الهادئة؛ فالتقدم لا يكون دائمًا واضحًا."},l1:{title:"الشجرة التي تنمو على مهل",text:"لا تصبح الشجرة طويلة في صباح واحد. إنها تبني جذورها بعيدًا عن الأنظار. وعندما تهب الرياح القوية، تساعدها تلك الجذور على الثبات. والإنسان كذلك؛ فالتعلم والتدرب واكتساب القوة قد يحدث بهدوء قبل أن يلاحظه الآخرون.",lesson:"قوِّ جذورك بالعلم والصبر وحسن الخلق والاستمرار. فالنجاح الظاهر ينمو من جهد خفي."},l2:{title:"استمع قبل أن تجيب",text:"ليس كل خلاف بحاجة إلى رد سريع. أحيانًا لا يريد الشخص حلًا، بل يريد أن يشعر بأنك تسمعه. وقد يمنع سؤال هادئ جوابًا متسرعًا، ويحمي الصبر صداقة ثمينة.",lesson:"فهم الآخرين أنفع أحيانًا من الانتصار في النقاش."},w1:{title:"سر على وتيرتك الخاصة",text:"لا تقس رحلتك بفصل من حياة شخص آخر. فالناس يبدأون من أماكن مختلفة، ويحملون مسؤوليات مختلفة، ويتعلمون بسرعات متفاوتة.",lesson:"واصل التعلم والتقدم بوتيرة تستطيع الاستمرار عليها."},w2:{title:"قيمة الوقت",text:"«أقوى محاربين هما الصبر والوقت».",lesson:"تحتاج بعض الأمور إلى جهد ثابت ووقت كافٍ حتى تنضج."},f1:{title:"الصديق الذي تذكّر",text:"كان صديقان مشغولين بمسؤولياتهما. لم يتحدثا كل ساعة، لكن أحدهما تذكّر يومًا مهمًا وأرسل: «أتمنى أن يكون يومك لطيفًا». لم تستغرق الرسالة وقتًا طويلًا، لكنها ذكّرت الآخر بأن الصداقة تبقى حتى في أوقات الانشغال.",lesson:"لا تُقاس الصداقة بكثرة الحديث وحدها؛ فالاهتمام والاحترام وتذكّر بعضنا أمور مهمة أيضًا."},f2:{title:"مساحة للنمو",text:"تمنح الصداقة الجيدة كل شخص مساحة ليتعلم ويخطئ ويحتفل بتقدمه ويصبح أفضل. فهي لا تمنع النمو، بل تقدم التشجيع في الطريق.",lesson:"ساندوا أهداف بعضكم بعضًا، مع احترام وقت كل شخص وحدوده."},m1:{title:"ليوم ثقيل",text:"خذ نفسًا عميقًا. لست مضطرًا إلى حل كل مشكلة دفعة واحدة. امنح نفسك الصبر، وافعل الخطوة المفيدة التالية، وتذكر أن اليوم الصعب جزء واحد فقط من قصتك.",lesson:"خطوة واحدة في كل مرة تعني أنك تتقدم."},m2:{title:"تذكير لهذا اليوم",text:"أتمنى أن يكون لجهدك أثر طيب، وأن يخفّ قلبك، وأن يحمل يومك سببًا واحدًا على الأقل للابتسام. واصل طريقك بهدوء.",lesson:"كن لطيفًا مع نفسك أيضًا."},p1:{title:"ما زلت تتعلم",text:"لا بأس أن تكون مبتدئًا. لا بأس أن تسأل وتصحح أخطاءك وتحاول مرة أخرى. يمكن للخطأ أن يعلمك شيئًا دون أن يحدد من تكون.",lesson:"تحلَّ بالصبر مع الشخص الذي تعمل على أن تصبحه."},p2:{title:"لاحظ الأشياء الجميلة",text:"حتى في أسبوع مزدحم، ابحث عن شيء جيد: كلمة لطيفة، أو درس تعلمته، أو مهمة أنجزتها، أو لحظة هادئة. فالأشياء الجميلة الصغيرة تستحق أن نلاحظها.",lesson:"الامتنان لا يمحو الصعوبات، لكنه يذكّرنا بأن الصعوبات ليست كل الصورة."}};
let contentLanguage=localStorage.getItem("cabshiaOpenWhenLanguage")||"so";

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
 const translated=contentLanguage==="so"?somaliContent[p.id]:(contentLanguage==="ar"?arabicContent[p.id]:null);
 $("pieceTitle").textContent=translated?.title||p.title;$("pieceText").textContent=translated?.text||p.text;
 $("pieceLesson").textContent=translated?.lesson||p.lesson;$("lessonBox").classList.toggle("hidden",!p.lesson);
 $("pieceSource").textContent=contentLanguage==="so"?"Qoraal wacyigelin iyo tusaale ah.":(contentLanguage==="ar"?"نص توعوي وقصة توضيحية.":(p.source||""));
 $("pieceText").dir=contentLanguage==="ar"?"rtl":"ltr";$("pieceTitle").dir=contentLanguage==="ar"?"rtl":"ltr";$("pieceLesson").dir=contentLanguage==="ar"?"rtl":"ltr";
 $("previousBtn").disabled=currentIndex===0;
 $("nextBtn").disabled=list.length<2;
 $("saveBtn").disabled=false;
 $("saveBtn").textContent=saved.includes(p.id)?"♥ Saved":"♡ Save";
 history[currentCategory]=p.id;localStorage.setItem("cabshiaOpenWhenHistory",JSON.stringify(history));
}
function setLanguage(language){contentLanguage=language;localStorage.setItem("cabshiaOpenWhenLanguage",language);document.querySelectorAll("[data-language]").forEach(button=>button.classList.toggle("active",button.dataset.language===language));renderPiece();}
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
  const {data:saves,error:savesError}=await supabaseClient.from("memory_saves").select("memory_id,user_id");
  if(savesError)throw savesError;
  const ids=[...new Set((saves||[]).map(row=>row.memory_id))];
  if(!ids.length){target.innerHTML='<p class="empty">Memories saved by either of you will appear here.</p>';return;}
  const {data,error}=await supabaseClient.from("memories").select("id,title,memory_date,description,photo_paths,status").in("id",ids).eq("status","approved").order("memory_date",{ascending:false}).limit(12);
  if(error)throw error;
  if(!data||!data.length){target.innerHTML='<p class="empty">Memories saved by either of you will appear here.</p>';return;}
  target.innerHTML="";
  for(const m of data){
   let imageURL="";
   if(m.photo_paths&&m.photo_paths.length){const {data:img}=await supabaseClient.storage.from(BUCKET).createSignedUrl(m.photo_paths[0],3600);imageURL=img?.signedUrl||"";}
   const card=document.createElement("article");card.className="memory-card";
   if(imageURL){const img=document.createElement("img");img.src=imageURL;img.alt=m.title;card.appendChild(img);}
   const info=document.createElement("div");info.className="memory-info";
   const title=document.createElement("h3");title.textContent=m.title||"A special memory";
   const desc=document.createElement("p");desc.textContent=(m.description||"A moment worth remembering.").slice(0,110);
   info.append(title,desc);
   const mySave=(saves||[]).find(row=>row.memory_id===m.id&&row.user_id===currentUser.id);
   if(mySave){
    const remove=document.createElement("button");remove.type="button";remove.className="memory-action is-active";remove.textContent="★ Remove my save";
    remove.addEventListener("click",async()=>{
     remove.disabled=true;
     const {error:removeError}=await supabaseClient.from("memory_saves").delete().eq("memory_id",m.id).eq("user_id",currentUser.id);
     if(removeError){console.error(removeError);remove.disabled=false;alert("Could not remove your save.");return;}
     await loadBestMemories();
    });
    info.appendChild(remove);
   }else{
    const note=document.createElement("small");note.textContent="Saved by your CABSHIA friend";info.appendChild(note);
   }
   card.appendChild(info);target.appendChild(card);
  }
 }catch(error){console.error("Open When memories:",error);target.innerHTML='<p class="empty">Saved memories could not load. Please check that the Memory Wall Like/Save database setup is complete.</p>';}
}
async function start(){
 const {data,error}=await supabaseClient.auth.getUser();
 if(error||!data.user){window.location.replace("login.html");return;}
 currentUser=data.user;
 renderCategories();document.querySelectorAll("[data-language]").forEach(button=>button.addEventListener("click",()=>setLanguage(button.dataset.language)));setLanguage(contentLanguage);renderPiece();renderSaved();await loadBestMemories();
}
start();
