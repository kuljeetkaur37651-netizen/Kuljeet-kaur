const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("nav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.textContent=open?"×":"☰";});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰";}));
const themeToggle=document.getElementById("themeToggle");
themeToggle.addEventListener("click",()=>{document.body.classList.toggle("dark");const dark=document.body.classList.contains("dark");themeToggle.textContent=dark?"☀":"☾";themeToggle.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-window.innerHeight;document.getElementById("progress").style.width=(max>0?window.scrollY/max*100:0)+"%";},{passive:true});
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("copyEmail").addEventListener("click",async()=>{const msg=document.getElementById("copyMessage");try{await navigator.clipboard.writeText("kuljeetkaur37651@gmail.com");msg.textContent="Email copied!";}catch(e){msg.textContent="Please copy the email shown."; }setTimeout(()=>msg.textContent="",2500);});

const explorerData={
  approach:{icon:"✧",eyebrow:"HOW I GROW",title:"Curiosity keeps me moving.",text:"I enjoy learning new skills, staying open to feedback, and improving step by step. I believe consistent effort makes a difference.",count:"01"},
  work:{icon:"↗",eyebrow:"HOW I CONTRIBUTE",title:"Reliable, respectful and ready to learn.",text:"My experience at REAL REACH CENTER helped me practise communication, follow-up, teamwork and time management in a professional setting.",count:"02"},
  languages:{icon:"文",eyebrow:"HOW I CONNECT",title:"Communication across languages.",text:"I can communicate in Punjabi, Hindi and English. I value clear, polite communication and listening carefully to others.",count:"03"}
};
document.querySelectorAll(".explorer-tab").forEach(tab=>tab.addEventListener("click",()=>{
  document.querySelectorAll(".explorer-tab").forEach(item=>{item.classList.remove("active");item.setAttribute("aria-selected","false");});
  tab.classList.add("active");tab.setAttribute("aria-selected","true");
  const data=explorerData[tab.dataset.tab];
  document.getElementById("explorerIcon").textContent=data.icon;
  document.getElementById("explorerEyebrow").textContent=data.eyebrow;
  document.getElementById("explorerTitle").textContent=data.title;
  document.getElementById("explorerText").textContent=data.text;
  document.getElementById("explorerCount").innerHTML=data.count+' <i>/ 03</i>';
  const panel=document.querySelector(".explorer-content");panel.style.animation="none";void panel.offsetWidth;panel.style.animation="";
}));
