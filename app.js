const videos=[
{id:"AdOIDBPhGoo",title:"Я Прожив 2000 Днів у Minecraft Hardcore!",channel:"Теоо",views:"YouTube · Українською",duration:"",art:"⛏️",color:"#31543b"},
{id:"ZNXd6pvXPw4",title:"Я Пройшов Minecraft за Книгою від Mojang!",channel:"Теоо",views:"YouTube · Українською",duration:"",art:"📘",color:"#243d69"},
{id:"otOU_R-PCjE",title:"Легенда повертається — нове виживання Minecraft",channel:"BLEACK",views:"YouTube · Українською",duration:"",art:"🏕️",color:"#79542e"},
{id:"IYXG2v4vXI0",title:"10-годинний Minecraft геймплей з модами",channel:"Dauross",views:"YouTube · Українською",duration:"",art:"🧱",color:"#654a72"}
];
const card=v=>`<article class="video" data-video-id="${v.id}"><button class="video-open" type="button" aria-label="Дивитися: ${v.title}"><div class="thumb"><img class="youtube-thumb" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy"><span class="source">▶ YOUTUBE</span><span class="play-overlay">▶</span></div><div class="meta"><div class="channel">${v.channel[0]}</div><div><h3>${v.title}</h3><p>${v.channel}<br>${v.views}</p></div></div></button></article>`;
function renderVideoGrids(){
 const saved=JSON.parse(localStorage.getItem("vanilin-tv-onboarding")||"null");
 const enabled=!saved||saved.youtube!=="no";
 const frequency=saved?.frequency||"Іноді";
 const count={"Рідко":1,"Іноді":2,"Часто":3,"Максимально":videos.length}[frequency]||2;
 const selected=enabled?videos.slice(0,count):[];
 const empty='<div class="empty"><h2>YouTube вимкнено</h2><p>У налаштуваннях першого запуску ти вибрав не показувати відео з YouTube.</p></div>';
 document.querySelector("#videoGrid").innerHTML=selected.slice(0,3).map(card).join("")||empty;
 document.querySelector("#exploreGrid").innerHTML=selected.map(card).join("")||empty;
}
renderVideoGrids();
const pages=["home","explore","shorts","subscriptions","ai","create","history","saved","channel","settings","msg"];
function showPage(name){if(!pages.includes(name))return;if(!canOpenPage(name)){openAuth("login-required");return;}document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===name));document.querySelectorAll(".nav,.mobile-tab").forEach(b=>b.classList.toggle("active",b.dataset.page===name));if(window.matchMedia("(max-width:700px)").matches){document.querySelector("#sidebar").classList.remove("open");document.body.classList.remove("mobile-drawer-open");const more=document.querySelector("#mobileMore");if(more)more.setAttribute("aria-expanded","false")}window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll(".nav").forEach(b=>{const raw=b.textContent.trim();const icon=raw.charAt(0);const label=raw.slice(1).trim();b.innerHTML=`<span class="nav-icon" aria-hidden="true">${icon}</span><span class="nav-label">${label}</span>`;});
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
document.querySelector("#menu").addEventListener("click",()=>{const sidebar=document.querySelector("#sidebar");if(window.matchMedia("(max-width:700px)").matches){sidebar.classList.toggle("open")}else{document.body.classList.toggle("sidebar-collapsed")}});
const mobileMore=document.querySelector("#mobileMore"),drawerBackdrop=document.querySelector("#mobileDrawerBackdrop");
function setMobileDrawer(open){document.body.classList.toggle("mobile-drawer-open",open);document.querySelector("#sidebar").classList.toggle("open",open);if(mobileMore)mobileMore.setAttribute("aria-expanded",String(open))}
if(mobileMore)mobileMore.addEventListener("click",()=>setMobileDrawer(!document.body.classList.contains("mobile-drawer-open")));
if(drawerBackdrop)drawerBackdrop.addEventListener("click",()=>setMobileDrawer(false));

const modal=document.querySelector("#welcome");let yt="yes",freq="Іноді";
if(localStorage.getItem("vanilin-tv-onboarding"))modal.classList.add("hidden");
document.querySelectorAll("[data-yt]").forEach(b=>b.addEventListener("click",()=>{yt=b.dataset.yt;document.querySelectorAll("[data-yt]").forEach(x=>x.classList.toggle("chosen",x===b));document.querySelector("#freq").style.opacity=yt==="yes"?"1":".35";document.querySelectorAll("[data-freq]").forEach(x=>x.disabled=yt==="no")}));
document.querySelectorAll("[data-freq]").forEach(b=>b.addEventListener("click",()=>{freq=b.dataset.freq;document.querySelectorAll("[data-freq]").forEach(x=>x.classList.toggle("chosen",x===b))}));
document.querySelector("#start").addEventListener("click",()=>{localStorage.setItem("vanilin-tv-onboarding",JSON.stringify({youtube:yt,frequency:freq}));renderVideoGrids();modal.classList.add("hidden")});
document.querySelector("#search").addEventListener("keydown",e=>{if(e.key==="Enter"){showPage("explore");const q=e.target.value.trim().toLowerCase();document.querySelectorAll("#exploreGrid .video").forEach(el=>el.style.display=el.textContent.toLowerCase().includes(q)?"":"none")}});
document.querySelector("#chatForm").addEventListener("submit",e=>{e.preventDefault();const input=document.querySelector("#chatInput"),v=input.value.trim();if(!v)return;const p=document.createElement("p");p.className="bubble";p.textContent="Ідею отримано! Це демо-режим. Після підключення Vanilin Chat тут з'являться справжні відповіді та допомога зі сценарієм.";document.querySelector("#messages").append(p);input.value=""});
document.querySelectorAll(".filters button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filters button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected")}));


// Channel profile demo data and local editing.
const channelDefaults={name:"Мій канал",handle:"@mychannel",description:"Додай опис, щоб глядачі могли дізнатися більше про твій канал."};
let channelData={...channelDefaults,...JSON.parse(localStorage.getItem("vanilin-tv-channel")||"{}")};
function renderChannel(){document.querySelector("#channelName").textContent=channelData.name;const avatarEl=document.querySelector(".channel-avatar");if(avatarEl)avatarEl.innerHTML=channelData.avatar?'<img alt="Аватар каналу" src="'+channelData.avatar+'" style="width:100%;height:100%;object-fit:cover;border-radius:50%">':"Г";document.querySelector("#channelHandle").textContent=channelData.handle+" · Канал Vanilin TV";document.querySelector("#channelDescription").textContent=channelData.description;document.querySelector("#editName").value=channelData.name;document.querySelector("#editHandle").value=channelData.handle;document.querySelector("#editDescription").value=channelData.description}
renderChannel();
const editModal=document.querySelector("#editModal");
document.querySelector("#editChannel").addEventListener("click",()=>editModal.classList.add("show"));
document.querySelector("#closeEdit").addEventListener("click",()=>editModal.classList.remove("show"));
editModal.addEventListener("click",e=>{if(e.target===editModal)editModal.classList.remove("show")});
document.querySelector("#saveChannel").addEventListener("click",()=>{channelData={name:document.querySelector("#editName").value.trim()||"Мій канал",handle:(document.querySelector("#editHandle").value.trim().replace(/^@/,"")||"mychannel").replace(/\s+/g,""),description:document.querySelector("#editDescription").value.trim()||channelDefaults.description};channelData.handle="@"+channelData.handle;localStorage.setItem("vanilin-tv-channel",JSON.stringify(channelData));renderChannel();editModal.classList.remove("show")});
document.querySelectorAll("[data-channel-tab]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-channel-tab]").forEach(x=>x.classList.toggle("selected",x===b));document.querySelector("#channelVideos").classList.toggle("hidden",b.dataset.channelTab!=="videos");document.querySelector("#channelAbout").classList.toggle("hidden",b.dataset.channelTab!=="about")}));

// Settings panels and browser-local preferences.
document.querySelectorAll("[data-settings-tab]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-settings-tab]").forEach(x=>x.classList.toggle("selected",x===b));document.querySelectorAll(".settings-panel").forEach(x=>x.classList.toggle("active",x.id==="settings-"+b.dataset.settingsTab))}));
const prefs=JSON.parse(localStorage.getItem("vanilin-tv-settings")||"{}");
document.querySelectorAll("[data-pref]").forEach(el=>{const key=el.dataset.pref;if(prefs[key]!==undefined){if(el.type==="checkbox")el.checked=prefs[key];else el.value=prefs[key]}el.addEventListener("change",()=>{prefs[key]=el.type==="checkbox"?el.checked:el.value;localStorage.setItem("vanilin-tv-settings",JSON.stringify(prefs))})});
const profile=JSON.parse(localStorage.getItem("vanilin-tv-profile")||"{}");
document.querySelector("#profileName").value=profile.name||"";
document.querySelector("#profileHandle").value=profile.handle||"";
document.querySelector("#saveProfile").addEventListener("click",()=>{localStorage.setItem("vanilin-tv-profile",JSON.stringify({name:document.querySelector("#profileName").value.trim(),handle:document.querySelector("#profileHandle").value.trim()}));document.querySelector("#profileSaved").textContent="Збережено в цьому браузері ✓";});
const themeSelect=document.querySelector("#themeSelect");
themeSelect.value=prefs.theme||"dark";
function applyTheme(v){document.documentElement.dataset.theme=v==="system"?(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"):v}
applyTheme(themeSelect.value);
themeSelect.addEventListener("change",()=>{prefs.theme=themeSelect.value;localStorage.setItem("vanilin-tv-settings",JSON.stringify(prefs));applyTheme(themeSelect.value)});
document.querySelector("#compactMode").checked=!!prefs.compact;
document.querySelector("#compactMode").addEventListener("change",e=>{prefs.compact=e.target.checked;document.body.classList.toggle("compact",e.target.checked);localStorage.setItem("vanilin-tv-settings",JSON.stringify(prefs))});
document.body.classList.toggle("compact",!!prefs.compact);
document.querySelector("#languageSelect").value=localStorage.getItem("vanilin-tv-language")||"uk";
document.querySelector("#languageSelect").addEventListener("change",e=>{localStorage.setItem("vanilin-tv-language",e.target.value);if(e.target.value==="en")e.target.value="uk";});


// First-visit account flow. Google OAuth is a UI placeholder until backend credentials exist.
const authModal=document.querySelector("#authModal"),authStep=document.querySelector("#authStep");
let account=JSON.parse(localStorage.getItem("vanilin-tv-account")||"null");
let guest=localStorage.getItem("vanilin-tv-guest")==="yes";
let authState={step:"welcome",googleEmail:"",username:"",vanilinId:"",makeChannel:null,channelName:"",channelAvatar:"",profileAvatar:""};
function saveAccount(){localStorage.setItem("vanilin-tv-account",JSON.stringify(account));if(account&&account.channel){channelData={...channelData,name:account.channel.name||channelData.name,avatar:account.channel.avatar||""};localStorage.setItem("vanilin-tv-channel",JSON.stringify(channelData));renderChannel()}guest=false;localStorage.removeItem("vanilin-tv-guest");document.body.classList.remove("guest-mode");updateAccountButton()}
function updateAccountButton(){const b=document.querySelector("#accountButton");if(account){b.textContent=(account.username||"V").slice(0,1).toUpperCase();b.title=account.username+" · "+(account.vanilinId||"Без Vanilin ID")}else b.textContent=guest?"Г":"?"}
function canOpenPage(name){if(guest)return ["home","explore","shorts"].includes(name);if(!account)return ["home","explore","shorts"].includes(name);if(["ai","create"].includes(name)&&!account.vanilinId)return false;return true}
function openAuth(step="welcome"){authState.step=step;renderAuth();authModal.classList.add("show")}
function closeAuth(){authModal.classList.remove("show")}
function progress(n){return '<div class="auth-progress">'+[1,2,3,4,5].map(i=>'<span class="'+(i<=n?'done':'')+'"></span>').join("")+'</div>'}
function authButton(label,action,cls="primary"){return '<button class="'+cls+'" data-auth="'+action+'">'+label+'</button>'}
function renderAuth(){
 let s=authState.step,body="";
 if(s==="welcome")body='<small>ТВОЯ ВІДЕОПЛАТФОРМА</small><h2>Привіт! Це Vanilin TV</h2><p class="auth-copy">Дивись відео, знаходь друзів і створюй власний контент. Увійди або зареєструйся, щоб відкрити всі можливості.</p><div class="auth-actions">'+authButton("Зареєструватися","register","primary")+authButton("Увійти","login","secondary-button")+authButton("Продовжити як гість","guest","text-button")+'</div>';
 else if(s==="register"||s==="login")body='<small>'+(s==="register"?"СТВОРЕННЯ АКАУНТА":"ВХІД")+'</small><h2>'+(s==="register"?"Зареєструватися":"Увійти до Vanilin TV")+'</h2><p class="auth-copy">Обери Google-акаунт. Підключення справжнього Google OAuth буде активовано після налаштування серверної авторизації.</p><div class="auth-actions">'+authButton("G　Продовжити з Google","google","google-button")+authButton("← Назад","back","text-button")+'</div>';
 else if(s==="google")body=progress(1)+'<small>GOOGLE-АКАУНТ</small><h2>Демо-вибір акаунта</h2><p class="auth-copy">Поки що це тестовий екран. Введи адресу для макета реєстрації — справжній вхід через Google ще не підключений.</p><label class="auth-field">Електронна пошта<input id="googleEmail" type="email" placeholder="name@gmail.com" value="'+escapeAttr(authState.googleEmail)+'"></label><div class="auth-actions">'+authButton("Продовжити","google-next")+authButton("Назад","back","text-button")+'</div>';
 else if(s==="vanilin-id")body=progress(1)+'<small>VANILIN ID</small><h2>Маєш Vanilin ID?</h2><p class="auth-copy">Введи свій ID, якщо він у тебе вже є. Можеш пропустити та створити його пізніше в налаштуваннях. Без ID будуть недоступні Vanilin Chat і завантаження відео.</p><label class="auth-field">Vanilin ID<input id="authVanilinId" placeholder="Наприклад, VAN-123456" value="'+escapeAttr(authState.vanilinId)+'"></label><div class="auth-actions">'+authButton("Продовжити","id-next")+authButton("Пропустити","id-skip","secondary-button")+'</div>';
 else if(s==="username")body=progress(2)+'<small>ТВІЙ ПРОФІЛЬ</small><h2>Придумай ім’я користувача</h2><p class="auth-copy">Це ім’я бачитимуть інші користувачі. За ним тебе можна буде знайти у Vanilin MSG.</p><label class="auth-field">Ім’я користувача<input id="authUsername" maxlength="24" placeholder="Наприклад, IvanCraft" value="'+escapeAttr(authState.username)+'"></label><div class="auth-actions">'+authButton("Продовжити","username-next")+'</div>';
 else if(s==="channel-choice")body=progress(3)+'<small>ТВІЙ КАНАЛ</small><h2>Створити канал?</h2><p class="auth-copy">Канал потрібен, щоб публікувати власні відео. Його можна створити й пізніше.</p><div class="auth-actions">'+authButton("Так, створити канал","channel-yes")+authButton("Ні, пропустити","channel-no","secondary-button")+'</div>';
 else if(s==="channel-name")body=progress(3)+'<small>НАЗВА КАНАЛУ</small><h2>Як назвемо канал?</h2><label class="auth-field">Назва каналу<input id="authChannelName" maxlength="40" placeholder="Мій канал" value="'+escapeAttr(authState.channelName)+'"></label><div class="auth-actions">'+authButton("Продовжити","channel-name-next")+'</div>';
 else if(s==="channel-avatar"||s==="profile-avatar"){let ch=s==="channel-avatar";body=progress(ch?4:5)+'<small>'+(ch?"АВАТАР КАНАЛУ":"ОСОБИСТИЙ ПРОФІЛЬ")+'</small><h2>'+(ch?"Додай аватар каналу":"Тепер аватар твого профілю")+'</h2><p class="auth-copy">Можеш вибрати зображення або пропустити цей крок.</p><div class="avatar-preview" id="avatarPreview">'+(ch?"К":"П")+'</div><label class="auth-field">Зображення<input type="file" id="avatarFile" accept="image/*"></label><div class="auth-actions">'+authButton("Продовжити","avatar-next")+authButton("Пропустити","avatar-skip","secondary-button")+'</div>';}
 else if(s==="complete")body='<div class="avatar-preview">'+(authState.username||"V").slice(0,1).toUpperCase()+'</div><small>ГОТОВО</small><h2>Вітаємо у Vanilin TV!</h2><p class="auth-copy">Твій профіль створено. Тепер можна відкривати можливості платформи.</p><div class="auth-actions">'+authButton("Перейти до Vanilin TV →","finish")+'</div>';
 else if(s==="login-required")body='<small>ПОТРІБЕН АКАУНТ</small><h2>Ця функція доступна після входу</h2><p class="auth-copy">Гість може лише переглядати відео. Зареєструйся або увійди, щоб користуватися цією вкладкою.</p><div class="auth-actions">'+authButton("Увійти / Зареєструватися","to-welcome")+authButton("Закрити","close","text-button")+'</div>';
 else if(s==="need-id")body='<small>ПОТРІБЕН VANILIN ID</small><h2>Спочатку створи Vanilin ID</h2><p class="auth-copy">Ця функція потребує Vanilin ID. Його можна створити в налаштуваннях акаунта.</p><div class="auth-actions">'+authButton("Створити Vanilin ID","create-id")+authButton("Пізніше","close","text-button")+'</div>';
 authStep.innerHTML=body;
 authStep.querySelectorAll("[data-auth]").forEach(b=>b.addEventListener("click",()=>authAction(b.dataset.auth)));
 const file=authStep.querySelector("#avatarFile");if(file)file.addEventListener("change",()=>{const f=file.files[0];if(!f)return;const reader=new FileReader();reader.onload=()=>{authState[s==="channel-avatar"?"channelAvatar":"profileAvatar"]=reader.result;authStep.querySelector("#avatarPreview").innerHTML='<img alt="Попередній перегляд аватара" src="'+reader.result+'">'};reader.readAsDataURL(f)});
}
function escapeAttr(v){return String(v||"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}
function authAction(a){
 if(a==="register"||a==="login"){authState.mode=a;authState.step=a;renderAuth()}
 else if(a==="google"){authState.step="google";renderAuth()}
 else if(a==="google-next"){const email=authStep.querySelector("#googleEmail").value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){alert("Введи коректну адресу електронної пошти.");return}authState.googleEmail=email;authState.step="vanilin-id";renderAuth()}
 else if(a==="id-next"||a==="id-skip"){authState.vanilinId=a==="id-skip"?"":authStep.querySelector("#authVanilinId").value.trim();authState.step="username";renderAuth()}
 else if(a==="username-next"){const v=authStep.querySelector("#authUsername").value.trim();if(v.length<3){alert("Ім’я користувача має містити щонайменше 3 символи.");return}authState.username=v;authState.step="channel-choice";renderAuth()}
 else if(a==="channel-yes"){authState.makeChannel=true;authState.step="channel-name";renderAuth()}
 else if(a==="channel-no"){authState.makeChannel=false;authState.step="profile-avatar";renderAuth()}
 else if(a==="channel-name-next"){const v=authStep.querySelector("#authChannelName").value.trim();if(!v){alert("Введи назву каналу або повернись і пропусти створення.");return}authState.channelName=v;authState.step="channel-avatar";renderAuth()}
 else if(a==="avatar-next"||a==="avatar-skip"){if(authState.step==="channel-avatar")authState.step="profile-avatar";else{authState.step="complete";account={email:authState.googleEmail,username:authState.username,vanilinId:authState.vanilinId,channel:authState.makeChannel?{name:authState.channelName,avatar:authState.channelAvatar} : null,profileAvatar:authState.profileAvatar,createdAt:new Date().toISOString()};saveAccount()}renderAuth()}
 else if(a==="finish"){saveAccount();closeAuth();modal.classList.add("hidden");showPage("home")}
 else if(a==="guest"){guest=true;localStorage.setItem("vanilin-tv-guest","yes");document.body.classList.add("guest-mode");updateAccountButton();closeAuth();modal.classList.add("hidden");showPage("home")}
 else if(a==="back"){authState.step=authState.step==="google"?"register":"welcome";renderAuth()}
 else if(a==="to-welcome"){authState.step="welcome";renderAuth()}
 else if(a==="create-id"){const id="VAN-"+Math.random().toString(36).slice(2,8).toUpperCase();if(account){account.vanilinId=id;saveAccount();closeAuth();alert("Твій Vanilin ID: "+id)}else{authState.vanilinId=id;authState.step="username";renderAuth()}}
 else if(a==="close")closeAuth();
}
document.querySelector("#accountButton").addEventListener("click",()=>{if(!account)openAuth();else{authState.step="account-menu";authStep.innerHTML='<small>ТВІЙ АКАУНТ</small><h2>'+escapeAttr(account.username)+'</h2><p class="auth-copy">Vanilin ID: '+(account.vanilinId||"ще не створено")+'</p><div class="auth-actions">'+authButton("Налаштування","open-settings")+(!account.vanilinId?authButton("Створити Vanilin ID","create-id"): "")+authButton("Вийти","logout","secondary-button")+'</div>';authModal.classList.add("show");authStep.querySelectorAll("[data-auth]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.auth==="open-settings"){closeAuth();showPage("settings")}else if(b.dataset.auth==="logout"){account=null;localStorage.removeItem("vanilin-tv-account");guest=false;localStorage.removeItem("vanilin-tv-guest");document.body.classList.add("guest-mode");updateAccountButton();closeAuth();openAuth()}else authAction(b.dataset.auth)}))}});
if(!account&&!guest){document.body.classList.add("guest-mode");openAuth("welcome")}else if(guest){document.body.classList.add("guest-mode");modal.classList.add("hidden")}else{document.body.classList.remove("guest-mode");modal.classList.add("hidden")}updateAccountButton();

// Vanilin ID gate for AI and video publishing.
const oldShowPage=showPage;
showPage=function(name){if(account&&["ai","create"].includes(name)&&!account.vanilinId){openAuth("need-id");return}oldShowPage(name)};
const idNav=document.querySelector('[data-page="settings"]');
if(idNav){const idCard=document.createElement("div");idCard.className="settings-card";idCard.innerHTML='<h3>Vanilin ID</h3><p id="vanilinIdValue" class="auth-copy">Твій унікальний ідентифікатор для сервісів Vanilin.</p><button class="primary" id="manageVanilinId">Створити Vanilin ID</button>';document.querySelector("#settings-account").appendChild(idCard);const idBtn=document.querySelector("#manageVanilinId");function refreshId(){idCard.querySelector("#vanilinIdValue").textContent=account&&account.vanilinId?"Твій Vanilin ID: "+account.vanilinId:"Без Vanilin ID не працюватимуть Vanilin Chat і завантаження відео.";idBtn.textContent=account&&account.vanilinId?"Оновити не можна · ID закріплений":"Створити Vanilin ID";idBtn.disabled=!!(account&&account.vanilinId)}refreshId();idBtn.addEventListener("click",()=>{if(!account){openAuth();return}account.vanilinId="VAN-"+Math.random().toString(36).slice(2,8).toUpperCase();saveAccount();refreshId();alert("Твій Vanilin ID: "+account.vanilinId)})}

// Demo player opens on video card click; guests can watch only this area.
document.querySelectorAll(".videos").forEach(grid=>grid.addEventListener("click",e=>{
 const el=e.target.closest(".video[data-video-id]");if(!el)return;
 const video=videos.find(v=>v.id===el.dataset.videoId);if(!video)return;
 document.querySelector("#playerTitle").textContent=video.title;
 document.querySelector("#youtubePlayer").src="https://www.youtube-nocookie.com/embed/"+video.id+"?autoplay=1&rel=0";
 document.querySelector("#playerYoutubeLink").href="https://www.youtube.com/watch?v="+video.id;
 document.querySelector("#playerModal").classList.add("show");
}));
function closeVideoPlayer(){document.querySelector("#playerModal").classList.remove("show");document.querySelector("#youtubePlayer").src="";}
document.querySelector("#closePlayer").addEventListener("click",closeVideoPlayer);
document.querySelector("#playerModal").addEventListener("click",e=>{if(e.target.id==="playerModal")closeVideoPlayer()});

// Vanilin MSG local prototype. Real delivery requires server-side accounts and messaging.
let friends=JSON.parse(localStorage.getItem("vanilin-tv-friends")||"[]"),requests=JSON.parse(localStorage.getItem("vanilin-tv-requests")||"[]"),threads=JSON.parse(localStorage.getItem("vanilin-tv-msgs")||"{}"),activeFriend=null;
function persistMSG(){localStorage.setItem("vanilin-tv-friends",JSON.stringify(friends));localStorage.setItem("vanilin-tv-requests",JSON.stringify(requests));localStorage.setItem("vanilin-tv-msgs",JSON.stringify(threads))}
function renderFriends(){const list=document.querySelector("#friendList");list.innerHTML=friends.length?friends.map(f=>'<button class="friend-item '+(activeFriend===f?'selected':'')+'" data-friend="'+escapeAttr(f)+'"><span class="friend-dot">'+escapeAttr(f.slice(0,1).toUpperCase())+'</span><span>'+escapeAttr(f)+'</span></button>').join(""):'<p class="muted">Поки немає друзів.</p>';list.querySelectorAll("[data-friend]").forEach(b=>b.addEventListener("click",()=>openThread(b.dataset.friend)));const rq=document.querySelector("#requestList");rq.innerHTML=requests.length?requests.map((r,i)=>'<div class="request-item">'+escapeAttr(r)+' хоче додати тебе.<br><button class="primary" data-accept="'+i+'">Прийняти</button><button class="secondary-button" data-decline="'+i+'">Відхилити</button></div>').join(""):'<p class="muted">Нових заявок немає.</p>';rq.querySelectorAll("[data-accept]").forEach(b=>b.addEventListener("click",()=>{const f=requests.splice(+b.dataset.accept,1)[0];if(!friends.includes(f))friends.push(f);persistMSG();renderFriends()}));rq.querySelectorAll("[data-decline]").forEach(b=>b.addEventListener("click",()=>{requests.splice(+b.dataset.decline,1);persistMSG();renderFriends()}))}
function openThread(friend){activeFriend=friend;document.querySelector("#msgChatHead").textContent=friend;document.querySelector("#msgInput").disabled=false;document.querySelector("#msgSend").disabled=false;renderFriends();renderThread()}
function renderThread(){const area=document.querySelector("#msgMessages"),items=threads[activeFriend]||[];area.innerHTML=items.length?items.map(m=>'<div class="msg-bubble '+(m.mine?'mine':'')+'">'+(m.text?escapeAttr(m.text):"")+(m.file?'<br><span>📎 '+escapeAttr(m.file)+'</span>':"")+'</div>').join(""):'<p class="muted">Почни розмову з '+escapeAttr(activeFriend)+'.</p>';area.scrollTop=area.scrollHeight}
document.querySelector("#sendFriendRequest").addEventListener("click",()=>{const val=document.querySelector("#friendHandle").value.trim().replace(/^@/,"");const feedback=document.querySelector("#friendFeedback");if(!val){feedback.textContent="Введи ім’я користувача.";return}if(account&&val.toLowerCase()===account.username.toLowerCase()){feedback.textContent="Не можна додати самого себе.";return}if(friends.includes("@"+val)||friends.includes(val)){feedback.textContent="Цей користувач уже у друзях.";return}feedback.textContent="Демо-заявку сформовано для @"+val+". Реальна доставка з’явиться після підключення сервера.";document.querySelector("#friendHandle").value="";});
document.querySelector("#msgForm").addEventListener("submit",e=>{e.preventDefault();if(!activeFriend)return;const input=document.querySelector("#msgInput"),textVal=input.value.trim();if(!textVal)return;(threads[activeFriend]??=[]).push({text:textVal,mine:true});input.value="";persistMSG();renderThread()});
document.querySelector("#msgAttachment").addEventListener("change",e=>{if(!activeFriend||!e.target.files[0])return;const f=e.target.files[0];if(f.size>5*1024*1024){alert("Для демо можна прикріпити файл до 5 МБ.");return}(threads[activeFriend]??=[]).push({file:f.name,mine:true});persistMSG();renderThread();e.target.value=""});
renderFriends();
