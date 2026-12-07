const videos=[
{title:"Як створити неймовірний світ у Minecraft",channel:"Vanilin Studio",views:"Демо · 12 хв",duration:"12:08",art:"⛏️",color:"linear-gradient(135deg,#31543b,#8ab36b)"},
{title:"Технології, які змінять наше майбутнє",channel:"Tech Space",views:"Демо · 8 хв",duration:"08:42",art:"✧",color:"linear-gradient(135deg,#243d69,#779de0)"},
{title:"Затишна музика для творчості",channel:"Soft Mood",views:"Демо · 1 год",duration:"1:02:15",art:"♫",color:"linear-gradient(135deg,#654a72,#d49bbd)"},
{title:"Будуємо величезну базу з нуля",channel:"Craft World",views:"Демо · 18 хв",duration:"18:31",art:"🏰",color:"linear-gradient(135deg,#79542e,#d9a95d)"},
{title:"Космос ближче, ніж здається",channel:"Orbit",views:"Демо · 10 хв",duration:"10:16",art:"🪐",color:"linear-gradient(135deg,#24243e,#7468bb)"},
{title:"Маленькі ідеї — великі проєкти",channel:"Create Lab",views:"Демо · 6 хв",duration:"06:54",art:"💡",color:"linear-gradient(135deg,#315b60,#77c5bb)"}
];
const card=v=>`<article class="video"><div class="thumb" style="--art:${v.color}"><span class="source">✦ VANILIN TV</span><span>${v.art}</span><span class="duration">${v.duration}</span></div><div class="meta"><div class="channel">${v.channel[0]}</div><div><h3>${v.title}</h3><p>${v.channel}<br>${v.views}</p></div></div></article>`;
document.querySelector("#videoGrid").innerHTML=videos.slice(0,3).map(card).join("");
document.querySelector("#exploreGrid").innerHTML=videos.map(card).join("");
const pages=["home","explore","subscriptions","ai","create","history","saved","channel","settings"];
function showPage(name){if(!pages.includes(name))return;document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===name));document.querySelectorAll(".nav").forEach(b=>b.classList.toggle("active",b.dataset.page===name));document.querySelector("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
document.querySelector("#menu").addEventListener("click",()=>document.querySelector("#sidebar").classList.toggle("open"));
const modal=document.querySelector("#welcome");let yt="yes",freq="Іноді";
if(localStorage.getItem("vanilin-tv-onboarding"))modal.classList.add("hidden");
document.querySelectorAll("[data-yt]").forEach(b=>b.addEventListener("click",()=>{yt=b.dataset.yt;document.querySelectorAll("[data-yt]").forEach(x=>x.classList.toggle("chosen",x===b));document.querySelector("#freq").style.opacity=yt==="yes"?"1":".35";document.querySelectorAll("[data-freq]").forEach(x=>x.disabled=yt==="no")}));
document.querySelectorAll("[data-freq]").forEach(b=>b.addEventListener("click",()=>{freq=b.dataset.freq;document.querySelectorAll("[data-freq]").forEach(x=>x.classList.toggle("chosen",x===b))}));
document.querySelector("#start").addEventListener("click",()=>{localStorage.setItem("vanilin-tv-onboarding",JSON.stringify({youtube:yt,frequency:freq}));modal.classList.add("hidden")});
document.querySelector("#search").addEventListener("keydown",e=>{if(e.key==="Enter"){showPage("explore");const q=e.target.value.toLowerCase();document.querySelectorAll("#exploreGrid .video").forEach((el,i)=>el.style.display=videos[i].title.toLowerCase().includes(q)||videos[i].channel.toLowerCase().includes(q)?"":"none")}});
document.querySelector("#chatForm").addEventListener("submit",e=>{e.preventDefault();const input=document.querySelector("#chatInput"),v=input.value.trim();if(!v)return;const p=document.createElement("p");p.className="bubble";p.textContent="Ідею отримано! Це демо-режим. Після підключення Vanilin Chat тут з'являться справжні відповіді та допомога зі сценарієм.";document.querySelector("#messages").append(p);input.value=""});
document.querySelectorAll(".filters button").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filters button").forEach(x=>x.classList.remove("selected"));b.classList.add("selected")}));


// Channel profile demo data and local editing.
const channelDefaults={name:"Мій канал",handle:"@mychannel",description:"Додай опис, щоб глядачі могли дізнатися більше про твій канал."};
let channelData={...channelDefaults,...JSON.parse(localStorage.getItem("vanilin-tv-channel")||"{}")};
function renderChannel(){document.querySelector("#channelName").textContent=channelData.name;document.querySelector("#channelHandle").textContent=channelData.handle+" · Канал Vanilin TV";document.querySelector("#channelDescription").textContent=channelData.description;document.querySelector("#editName").value=channelData.name;document.querySelector("#editHandle").value=channelData.handle;document.querySelector("#editDescription").value=channelData.description}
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
