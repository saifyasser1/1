/* ==========================================================
   Saif Yasser — Portfolio Website Script
   Handles: language toggle, theme toggle, animations, QR codes
   ========================================================== */

const translations = {
  brand:{ar:"سيف ياسر",en:"Saif Yasser"},
  brand2:{ar:"سيف ياسر",en:"Saif Yasser"},
  nav_about:{ar:"نبذة",en:"About"},
  nav_services:{ar:"خدمات",en:"Services"},
  nav_testi:{ar:"آراء",en:"Reviews"},
  nav_skills:{ar:"مهارات",en:"Skills"},
  nav_contact:{ar:"تواصل",en:"Contact"},
  lang_toggle:{ar:"EN",en:"AR"},
  hero_eyebrow:{ar:"مبرمج تطبيقات ومواقع",en:"App & Web Programmer"},
  hero_h1a:{ar:"أبرمج تطبيقات ومواقع",en:"I build apps and websites"},
  hero_h1b:{ar:'بشغف يكبر كل <span class="accent">يوم</span>.',en:'with passion that grows every <span class="accent">day</span>.'},
  hero_lead:{ar:"أنا سيف، مبرمج تطبيقات ومواقع، بشتغل بحب واهتمام على كل تفصيلة عشان أوصلك لأفضل نتيجة ممكنة.",en:"I'm Saif, an app and web programmer. I work with care on every detail to get you the best possible result."},
  cta_whatsapp:{ar:"تواصل عبر واتساب",en:"Message on WhatsApp"},
  cta_call:{ar:"اتصل الآن",en:"Call now"},
  hero_role:{ar:"مبرمج تطبيقات ومواقع",en:"App & Web Programmer"},
  stat_years:{ar:"سنوات برمجة",en:"Years coding"},
  stat_projects:{ar:"مشروع منجز",en:"Projects done"},
  stat_clients:{ar:"عميل سعيد",en:"Happy clients"},
  stat_ontime:{ar:"التزام بالمواعيد",en:"On-time delivery"},
  about_eyebrow:{ar:"نبذة عني",en:"About me"},
  about_h2:{ar:"شغف بالبرمجة، وهدف واحد: إسعادك بالنتيجة",en:"A passion for code, with one goal: your satisfaction"},
  about_p1:{ar:"أنا سيف، مبرمج تطبيقات ومواقع. بدأت رحلتي مع البرمجة من شغفي الحقيقي بيها، وبحب أتعلم وأطوّر نفسي باستمرار في كل مشروع جديد.",en:"I'm Saif, an app and web programmer. My journey with code started from real passion, and I love learning and growing with every new project."},
  about_p2:{ar:"هدفي في كل مشروع إني أوصلك لأفضل نتيجة ممكنة، وأسعدك بالشغل من أول فكرة لحد التسليم النهائي.",en:"My goal in every project is to get you the best possible result, and make sure you're happy with the work from the first idea to final delivery."},
  about_quote:{ar:'"كل مشروع فرصة أتعلم فيها حاجة جديدة."',en:'"Every project is a chance to learn something new."'},
  tag1:{ar:"تطوير تطبيقات",en:"App Development"},
  tag2:{ar:"تطوير مواقع",en:"Web Development"},
  tag3:{ar:"واجهات UI",en:"UI Basics"},
  tag4:{ar:"حل المشاكل البرمجية",en:"Problem Solving"},
  tag5:{ar:"تعلّم مستمر",en:"Always Learning"},
  services_eyebrow:{ar:"ما الذي أقدمه",en:"What I offer"},
  services_h2:{ar:"خدمات برمجية بشغف واهتمام",en:"Programming services, done with care"},
  services_p:{ar:"من أول فكرة المشروع لحد ما يشتغل بشكل كامل، بكون معاك في كل خطوة.",en:"From the first idea to a fully working product, I'm with you every step of the way."},
  s1_title:{ar:"تطوير التطبيقات",en:"App Development"},
  s1_p:{ar:"برمجة تطبيقات بسيطة وسهلة الاستخدام تناسب احتياجك.",en:"Building simple, easy-to-use apps that fit your needs."},
  s2_title:{ar:"تطوير المواقع",en:"Web Development"},
  s2_p:{ar:"بناء مواقع سريعة ومرتبة تشتغل كويس على كل الأجهزة.",en:"Building fast, tidy websites that work well on every device."},
  s3_title:{ar:"تصميم واجهات بسيطة",en:"Simple UI Design"},
  s3_p:{ar:"ترتيب الشكل بحيث يكون واضح وسهل الاستخدام لأي زائر.",en:"Arranging the look so it's clear and easy for any visitor to use."},
  s4_title:{ar:"الدعم والمتابعة",en:"Support & Follow-up"},
  s4_p:{ar:"بفضل معاك بعد التسليم لو احتجت أي تعديل أو مساعدة.",en:"I stay in touch after delivery for any edits or help you need."},
  process_eyebrow:{ar:"طريقة العمل",en:"How I work"},
  process_h2:{ar:"أربع خطوات، نتيجة واحدة واضحة",en:"Four steps, one clear outcome"},
  p1_title:{ar:"الاستكشاف",en:"Discovery"},
  p1_p:{ar:"نتحدث عن هدفك وجمهورك، ونضع تصورًا واضحًا لما سنبنيه معًا.",en:"We talk through your goal and audience, and set a clear picture of what we'll build."},
  p1_tag:{ar:"أسبوع واحد",en:"1 week"},
  p2_title:{ar:"التصميم",en:"Design"},
  p2_p:{ar:"أضع مفاهيم بصرية وأطورها معك حتى نصل للشكل النهائي المتفق عليه.",en:"I create visual concepts and refine them with you until we land on the final look."},
  p2_tag:{ar:"أسبوعان",en:"2 weeks"},
  p3_title:{ar:"التطوير",en:"Development"},
  p3_p:{ar:"تحويل التصميم إلى موقع فعلي سريع ومتجاوب مع كل الأجهزة.",en:"Turning the design into a real, fast site that works across every device."},
  p3_tag:{ar:"2-3 أسابيع",en:"2-3 weeks"},
  p4_title:{ar:"الإطلاق",en:"Launch"},
  p4_p:{ar:"اختبار شامل، ثم إطلاق الموقع مع متابعة ما بعد التسليم.",en:"Thorough testing, then launch — with follow-up support after delivery."},
  p4_tag:{ar:"3 أيام",en:"3 days"},
  testi_eyebrow:{ar:"آراء العملاء",en:"Client reviews"},
  skills_eyebrow:{ar:"الأدوات اللي بستخدمها",en:"Tools I use"},
  skills_h2:{ar:"مهاراتي البرمجية",en:"My programming skills"},
  skill_ui:{ar:"تصميم واجهات",en:"UI Design"},
  faq_eyebrow:{ar:"أسئلة شائعة",en:"FAQ"},
  faq_h2:{ar:"إجابات سريعة قبل ما تتواصل",en:"Quick answers before you reach out"},
  faq_q1:{ar:"كام المدة اللي ياخدها المشروع؟",en:"How long does a project take?"},
  faq_a1:{ar:"بتختلف حسب حجم المشروع، بس غالبًا بين أسبوعين لأربع أسابيع من أول الفكرة لحد التسليم.",en:"It depends on the project size, but usually between two and four weeks from idea to delivery."},
  faq_q2:{ar:"هل بتقدر تعدّل بعد التسليم؟",en:"Can you make edits after delivery?"},
  faq_a2:{ar:"أيوه، بفضل متاح للتعديلات والدعم بعد التسليم لو احتجت أي تغيير بسيط.",en:"Yes, I stay available for edits and support after delivery if you need any small change."},
  faq_q3:{ar:"إزاي أبدأ معاك مشروع؟",en:"How do I start a project with you?"},
  faq_a3:{ar:"راسلني على واتساب بفكرتك، وهنتكلم في التفاصيل ونتفق على الخطوات.",en:"Message me on WhatsApp with your idea, and we'll talk through the details and next steps."},
  faq_q4:{ar:"هل تشتغل على مشاريع بسيطة وصغيرة؟",en:"Do you work on small, simple projects?"},
  faq_a4:{ar:"أكيد، بحب أشتغل على أي مشروع مهما كان حجمه، المهم إني أطوّر نفسي وأسعدك بالنتيجة.",en:"Of course, I enjoy working on any project regardless of size — what matters is growing and making you happy with the result."},
  testi_h2:{ar:"ماذا يقول من عملت معهم",en:"What clients say"},
  contact_eyebrow:{ar:"لنبدأ مشروعك",en:"Let's start your project"},
  contact_h2:{ar:"لنصنع شيئًا مميزًا معًا",en:"Let's build something great together"},
  contact_p:{ar:"راسلني على واتساب لمناقشة تفاصيل مشروعك، أو اتصل بي مباشرة — أرد خلال ساعات.",en:"Message me on WhatsApp to discuss your project, or call directly — I reply within hours."},
  qr_cap:{ar:"امسح للتواصل واتساب",en:"Scan to WhatsApp"},
  fab_online:{ar:"متاح الآن للرد",en:"Available now"},
  fab_open:{ar:"فتح واتساب",en:"Open WhatsApp"},
  foot_rights:{ar:"© 2026 سيف ياسر. جميع الحقوق محفوظة.",en:"© 2026 Saif Yasser. All rights reserved."},
  foot_made:{ar:"صُنع بعناية وتفاصيل كثيرة.",en:"Made with care and a lot of detail."}
};

const testimonialsData = {
  ar:[
    {n:"سارة الحسيني",r:"مؤسسة منصة نور",t:"كريم فهم رؤيتنا من أول جلسة، والنتيجة تجاوزت توقعاتنا في الشكل والسرعة معًا.",i:"سح"},
    {n:"محمد فتحي",r:"صاحب متجر أثارة",t:"احترافية عالية والتزام بالمواعيد. الموقع الجديد رفع مبيعاتنا بشكل ملحوظ.",i:"مف"},
    {n:"دينا يوسف",r:"مديرة عيادات كير",t:"تعامل راقٍ وتواصل مستمر خلال المشروع، وتسليم في الموعد بالضبط.",i:"دي"},
    {n:"أحمد سامي",r:"مؤسس تطبيق مسار",t:"تفاصيل التصميم كانت مبهرة، والفريق سهل التعامل معه من أول يوم.",i:"أس"}
  ],
  en:[
    {n:"Sara El-Husseiny",r:"Founder, Noor Platform",t:"Kareem understood our vision from the first session — the result exceeded our expectations in both look and speed.",i:"SH"},
    {n:"Mohamed Fathy",r:"Owner, Athara Store",t:"High professionalism and always on time. The new site noticeably boosted our sales.",i:"MF"},
    {n:"Dina Youssef",r:"Manager, Care Clinics",t:"A refined process with constant communication throughout, delivered right on schedule.",i:"DY"},
    {n:"Ahmed Sami",r:"Founder, Masar App",t:"The design details were stunning, and the team was easy to work with from day one.",i:"AS"}
  ]
};

let currentLang = "ar";

function renderTestimonials(lang){
  const track = document.getElementById("marquee");
  const list = testimonialsData[lang];
  const full = [...list, ...list];
  track.innerHTML = full.map(t => `
    <div class="t-card">
      <div class="stars">★★★★★</div>
      <p>${t.t}</p>
      <div class="t-who">
        <div class="t-avatar">${t.i}</div>
        <div><div class="t-name">${t.n}</div><div class="t-role">${t.r}</div></div>
      </div>
    </div>`).join("");
}

function setLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang === "ar" ? "ar" : "en";
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.getAttribute("data-i18n");
    if(translations[key]) el.innerHTML = translations[key][lang];
  });
  renderTestimonials(lang);
}

document.getElementById("langToggle").addEventListener("click", ()=>{
  setLanguage(currentLang === "ar" ? "en" : "ar");
});

const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", ()=>{
  const body = document.body;
  const next = body.getAttribute("data-theme") === "dark" ? "light" : "dark";
  body.setAttribute("data-theme", next);
});

const heroSection = document.querySelector(".hero");
const cursorGlow = document.getElementById("cursorGlow");
if(heroSection && cursorGlow){
  heroSection.addEventListener("mousemove",(e)=>{
    const r = heroSection.getBoundingClientRect();
    cursorGlow.style.left = (e.clientX - r.left) + "px";
    cursorGlow.style.top = (e.clientY - r.top) + "px";
  });
}

const burgerBtn = document.getElementById("burgerBtn");
const mobileNav = document.getElementById("mobileNav");
burgerBtn.addEventListener("click", ()=>{
  mobileNav.classList.toggle("open");
  document.getElementById("header").classList.toggle("header-burger-open");
});
mobileNav.querySelectorAll("a").forEach(a=>{
  a.addEventListener("click", ()=>{
    mobileNav.classList.remove("open");
    document.getElementById("header").classList.remove("header-burger-open");
  });
});

window.addEventListener("scroll", ()=>{
  document.getElementById("header").classList.toggle("scrolled", window.scrollY > 20);
  const h = document.documentElement;
  const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  document.getElementById("scrollBar").style.width = pct + "%";
});

/* magnetic hover for buttons */
document.querySelectorAll(".btn, .fab-btn, .icon-btn").forEach(el=>{
  el.addEventListener("mousemove", (e)=>{
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width/2;
    const y = e.clientY - r.top - r.height/2;
    el.style.transform = `translate(${x*0.18}px, ${y*0.28}px)`;
  });
  el.addEventListener("mouseleave", ()=>{ el.style.transform = ""; });
});

/* 3D tilt for service cards and photo card */
document.querySelectorAll(".service, .photo-frame").forEach(el=>{
  el.addEventListener("mousemove", (e)=>{
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left)/r.width - 0.5;
    const y = (e.clientY - r.top)/r.height - 0.5;
    el.style.transform = `perspective(700px) rotateY(${x*8}deg) rotateX(${-y*8}deg)`;
  });
  el.addEventListener("mouseleave", ()=>{ el.style.transform = ""; });
});

/* staggered reveal for grid children */
const staggerIO = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const children = entry.target.children;
      Array.from(children).forEach((child, i)=>{
        const delay = i*0.09;
        child.style.transitionDelay = delay + "s";
        child.style.transition = "opacity .9s var(--ease), transform .9s var(--ease)";
        child.classList.add("in");
        setTimeout(()=>{ child.style.transition = ""; child.style.transitionDelay = ""; }, (delay+0.95)*1000);
      });
      entry.target.classList.add("in");
      staggerIO.unobserve(entry.target);
    }
  });
},{threshold:0.12});
document.querySelectorAll(".services-grid, .process-list, .skills-grid").forEach(el=>{
  el.querySelectorAll(":scope > *").forEach(child=>{
    child.classList.add("reveal");
  });
  staggerIO.observe(el);
});

const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add("in"); });
},{threshold:0.15});
document.querySelectorAll(".reveal, .divider").forEach(el=>io.observe(el));

const counted = new Set();
const countIO = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting && !counted.has(e.target)){
      counted.add(e.target);
      const el = e.target;
      const target = parseInt(el.getAttribute("data-target"),10);
      let cur = 0;
      const step = Math.max(1, Math.round(target/40));
      const iv = setInterval(()=>{
        cur += step;
        if(cur >= target){ cur = target; clearInterval(iv); }
        el.textContent = cur;
      },30);
    }
  });
},{threshold:0.4});
document.querySelectorAll(".count").forEach(el=>countIO.observe(el));

const fabPanel = document.getElementById("fabPanel");
const waBtn = document.getElementById("waBtn");
waBtn.addEventListener("click", ()=> fabPanel.classList.toggle("open"));
document.addEventListener("click",(e)=>{
  if(!fabPanel.contains(e.target) && e.target !== waBtn && !waBtn.contains(e.target)){
    fabPanel.classList.remove("open");
  }
});

const waLink = "https://wa.me/201149334802?text=" + encodeURIComponent("مرحبًا، أود الاستفسار عن مشروع");
function makeQR(elId, size){
  new QRCode(document.getElementById(elId), {
    text: waLink,
    width: size,
    height: size,
    colorDark: "#12211D",
    colorLight: "#F4F1E6",
    correctLevel: QRCode.CorrectLevel.M
  });
}
makeQR("qrFab", 130);
makeQR("qrContact", 104);

/* preloader */
window.addEventListener("load", ()=>{
  setTimeout(()=>{
    document.getElementById("preloader").classList.add("hide");
  }, 500);
});

/* custom cursor (desktop only, guarded by matchMedia) */
if(window.matchMedia("(pointer: fine)").matches){
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;
  window.addEventListener("mousemove",(e)=>{
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left = mouseX + "px"; dot.style.top = mouseY + "px";
  });
  function animateRing(){
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = ringX + "px"; ring.style.top = ringY + "px";
    requestAnimationFrame(animateRing);
  }
  animateRing();
  document.querySelectorAll("a, button, .service, .photo-frame, .faq-q").forEach(el=>{
    el.addEventListener("mouseenter", ()=> ring.classList.add("grow"));
    el.addEventListener("mouseleave", ()=> ring.classList.remove("grow"));
  });
}

/* back to top */
const toTopBtn = document.getElementById("toTop");
window.addEventListener("scroll", ()=>{
  toTopBtn.classList.toggle("show", window.scrollY > 600);
});
toTopBtn.addEventListener("click", ()=> window.scrollTo({top:0, behavior:"smooth"}));

/* skill bars fill on scroll */
const skillIO = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.querySelectorAll(".skill-fill").forEach(bar=>{
        bar.style.width = bar.getAttribute("data-pct") + "%";
      });
      skillIO.unobserve(entry.target);
    }
  });
},{threshold:0.3});
const skillsGrid = document.querySelector(".skills-grid");
if(skillsGrid) skillIO.observe(skillsGrid);

/* FAQ accordion */
document.querySelectorAll(".faq-item").forEach(item=>{
  item.querySelector(".faq-q").addEventListener("click", ()=>{
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach(i=> i.classList.remove("open"));
    if(!isOpen) item.classList.add("open");
  });
});

/* tap ripple feedback (touch + click) */
function attachRipple(el){
  el.addEventListener("pointerdown", function(e){
    const r = el.getBoundingClientRect();
    const span = document.createElement("span");
    const size = Math.max(r.width, r.height);
    span.className = "ripple-span";
    span.style.width = span.style.height = size + "px";
    span.style.left = (e.clientX - r.left - size/2) + "px";
    span.style.top = (e.clientY - r.top - size/2) + "px";
    el.appendChild(span);
    setTimeout(()=> span.remove(), 600);
  });
}
document.querySelectorAll(".btn, .fab-btn, .icon-btn, .pill-btn").forEach(el=>{
  el.style.position = el.style.position || "relative";
  el.style.overflow = "hidden";
  attachRipple(el);
});

setLanguage("ar");
