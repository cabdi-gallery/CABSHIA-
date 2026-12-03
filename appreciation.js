const SUPABASE_URL="https://gllpjskthchlvrhaafuj.supabase.co";
const SUPABASE_KEY="sb_publishable_eTc0tFn1jSmOIxy6aF6Qwg_-hBMqkXh";
if(!window.supabase || typeof window.supabase.createClient!=="function"){const statusNode=document.getElementById("status");if(statusNode)statusNode.textContent="Supabase library did not load. Check your internet connection and reopen this page.";throw new Error("Supabase browser library is unavailable");}
const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
const $=id=>document.getElementById(id);
let currentUser=null;
function escapeHTML(value){return String(value).split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;").split('"').join("&quot;").split("'").join("&#39;");}
function setStatus(message,isError=false){$("status").textContent=message;$("status").style.color=isError?"#ff9caa":"#c9b6e5";}
function formatDate(value){return new Date(value).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});}
async function start(){
  setStatus("Checking your CABSHIA account...");
  const {data,error}=await db.auth.getUser();
  if(error){setStatus("Login check failed: "+error.message,true);return;}
  if(!data.user){window.location.replace("login.html");return;}
  currentUser=data.user;
  setStatus("Connected. You can share a kind message.");
  await loadMessages();
}
async function loadMessages(){
  $("messagesList").innerHTML='<p class="muted">Loading messages...</p>';
  const {data,error}=await db.from("appreciation_messages").select("id,user_id,message,created_at").order("created_at",{ascending:false}).limit(100);
  if(error){$("messagesList").innerHTML='<p class="empty-state">Could not load notes.</p>';setStatus("Loading error: "+error.message,true);return;}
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
  if(!currentUser){setStatus("Your account is not ready. Refresh the page and sign in again.",true);return;}
  $("sendBtn").disabled=true;
  setStatus("Sending your message...");
  const {data,error}=await db.from("appreciation_messages").insert({user_id:currentUser.id,message}).select("id,user_id,message,created_at").single();
  $("sendBtn").disabled=false;
  if(error){setStatus("Send failed ("+(error.code||"no code")+"): "+error.message,true);return;}
  $("messageInput").value="";
  $("charCount").textContent="0";
  setStatus("Your message was saved successfully. 💜");
  $("messagesList").innerHTML='<p class="muted">Refreshing notes...</p>';
  await loadMessages();
}
$("appreciationForm").addEventListener("submit",sendMessage);
$("messageInput").addEventListener("input",()=>$("charCount").textContent=$("messageInput").value.length);
$("refreshBtn").addEventListener("click",loadMessages);
start().catch(error=>{console.error(error);setStatus("Page error: "+(error.message||String(error)),true);});
