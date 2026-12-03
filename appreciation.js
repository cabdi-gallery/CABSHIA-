const SUPABASE_URL="https://gllpjskthchlvrhaafuj.supabase.co";
const SUPABASE_KEY="sb_publishable_eTc0tFn1jSmOIxy6aF6Qwg_-hBMqkXh";
const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
const $=id=>document.getElementById(id);
let currentUser=null;
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;',"'":"&#39;"}[c]));}
function setStatus(message,isError=false){$("status").textContent=message;$("status").style.color=isError?"#ff9caa":"#c9b6e5";}
function formatDate(value){return new Date(value).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});}
async function start(){
  const {data,error}=await db.auth.getUser();
  if(error||!data.user){window.location.replace("login.html");return;}
  currentUser=data.user;
  await loadMessages();
}
async function loadMessages(){
  $("messagesList").innerHTML='<p class="muted">Loading messages...</p>';
  const {data,error}=await db.from("appreciation_messages").select("id,user_id,message,created_at").order("created_at",{ascending:false}).limit(100);
  if(error){$("messagesList").innerHTML='<p class="empty-state">Messages could not be loaded. Please check the table permissions.</p>';return;}
  if(!data||data.length===0){$("messagesList").innerHTML='<p class="empty-state">No appreciation notes yet. Be the first to leave a kind message. 💜</p>';return;}
  $("messagesList").innerHTML=data.map(item=>{
    const author=item.user_id===currentUser.id?"You":"Your friend";
    return '<article class="message-card"><div class="message-top"><span class="message-author">'+author+' ✦</span><time class="message-date">'+escapeHTML(formatDate(item.created_at))+'</time></div><p class="message-text">'+escapeHTML(item.message)+'</p></article>';
  }).join("");
}
async function sendMessage(event){
  event.preventDefault();
  const message=$("messageInput").value.trim();
  if(!message){setStatus("Please write a message first.",true);return;}
  $("sendBtn").disabled=true;
  const {error}=await db.from("appreciation_messages").insert({user_id:currentUser.id,message});
  $("sendBtn").disabled=false;
  if(error){setStatus("Your message could not be saved. Please try again.",true);return;}
  $("messageInput").value="";
  $("charCount").textContent="0";
  setStatus("Your kind message has been saved. Thank you! 💜");
  await loadMessages();
}
$("appreciationForm").addEventListener("submit",sendMessage);
$("messageInput").addEventListener("input",()=>$("charCount").textContent=$("messageInput").value.length);
$("refreshBtn").addEventListener("click",loadMessages);
start().catch(error=>{console.error(error);setStatus("Something went wrong while loading the page.",true);});
