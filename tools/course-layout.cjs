const translations = {
  "ru": {
    "format": "Практический курс на кыргызском языке",
    "title": "SEO, AEO и GEO",
    "subtitle": "для сайтов на Claude&nbsp;Code",
    "description": "Научитесь продвигать сайт в Google и отслеживать, как его упоминают в ответах ИИ. На занятиях вы работаете со своим сайтом или проектом клиента.",
    "start": "Старт 9 января",
    "summary": "3 недели · 8 живых занятий · 63 урока",
    "time": "19:00 Бишкек / 08:00 Нью-Йорк",
    "discount": "Скидка 50% для выпускников других программ GetForce"
  },
  "ky": {
    "format": "Кыргыз тилиндеги практикалык курс",
    "title": "SEO, AEO жана GEO",
    "subtitle": "Claude&nbsp;Code менен жасалган сайттар үчүн",
    "description": "Сайтыңызды Google издөөсүндө алдыга жылдырууну жана ИИнин жоопторунда ал кандайча аталарын текшерүүнү үйрөнөсүз. Практикада өзүңүздүн же кардарыңыздын сайты менен иштейсиз.",
    "start": "Курс 9-январда башталат",
    "summary": "3 жума · 8 түз сабак · 63 кыска сабак",
    "time": "19:00 Бишкек / 08:00 Нью-Йорк",
    "discount": "GetForce’тун башка программаларынын бүтүрүүчүлөрүнө 50% арзандатуу"
  },
  "en": {
    "format": "Hands-on course taught in Kyrgyz",
    "title": "SEO, AEO and GEO",
    "subtitle": "for sites built with Claude&nbsp;Code",
    "description": "Learn how to improve your site’s visibility on Google and track mentions in AI answers. Work on your own site or a client’s project in class.",
    "start": "Starts January 9",
    "summary": "3 weeks · 8 live classes · 63 lessons",
    "time": "19:00 Bishkek / 08:00 New York",
    "discount": "50% off for graduates of other GetForce programs"
  }
};

exports.hero = (lang, enroll, program) => {
  const copy = translations[lang];
  return `<div class="intro">
  <div>
    <strong class="format">${copy.format}</strong>
    <h1>${copy.title}<br><span>${copy.subtitle}</span></h1>
    <p>${copy.description}</p>
    <div class="pg-cta">${enroll}${program}</div>
  </div>
  <aside class="ticket">
    <svg viewBox="0 0 440 145" aria-hidden="true">
      <defs>
        <pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" stroke="#ffffff" stroke-opacity=".17" fill="none"/></pattern>
        <linearGradient id="hill" x2="0" y2="1"><stop stop-color="#83bbff"/><stop offset="1" stop-color="#234be0"/></linearGradient>
      </defs>
      <rect width="440" height="145" fill="url(#grid)"/>
      <circle cx="325" cy="80" r="52" fill="#ffcd54"/>
      <path d="M0 103Q60 50 175 93T440 65V145H0" fill="url(#hill)"/>
      <path d="M0 134C160 169 230 20 440 91V145H0" fill="#1632aa"/>
      <path d="M-5 115C148 28 197 155 401 24m-33 0h33v33" stroke="white" stroke-width="4" fill="none"/>
      <circle cx="172" cy="89" r="7" fill="white"/>
    </svg>
    <div class="booking">
      <h2>${copy.start}</h2>
      <p>${copy.summary}</p>
      <p>${copy.time}</p>
      <div class="tuition"><b>$500</b><span>${copy.discount}</span></div>
    </div>
  </aside>
</div>`;
};

exports.css = `
.intro{display:grid;grid-template-columns:1.32fr 1fr;gap:6%;align-items:center;padding:22px 0 44px}
.format{color:var(--brand);font-size:15px}
.intro h1{font:800 clamp(46px,5vw,72px)/1.06 var(--body);letter-spacing:-.05em;margin:18px 0 22px}
.intro h1 span{color:var(--brand)}
.intro p{font-size:18px;color:var(--muted);max-width:52ch}
.intro .pg-cta{margin-top:30px;gap:22px}
.btn.primary{background:var(--brand);color:var(--on-brand);box-shadow:none;border-radius:12px}
.btn.primary:hover{background:var(--brand-hover)}
.ticket{background:var(--surface);border-radius:24px;overflow:hidden;box-shadow:0 20px 55px -26px #122a7640;border:1px solid var(--line)}
.ticket svg{display:block;width:100%;background:#234be0}
.booking{padding:26px 7%}
.booking h2{font-size:30px;margin-bottom:8px}
.booking p,.tuition span{font-size:16px}
.tuition{border-top:1px dashed var(--line);margin-top:20px;padding-top:18px;display:flex;gap:22px;align-items:center;line-height:1.4}
.tuition b{font-size:36px;letter-spacing:-.04em}
.pg-sec{padding-block:42px;border-top:1px solid var(--line)}
.pg-sec.csec ul{gap:0 42px}
.pg-sec.csec li{box-shadow:none;background:none;padding:16px 0 16px 36px;border-radius:0;border-bottom:1px solid var(--line)}
.pg-sec.csec li:before{left:0;top:28px}
.pg-sec .faq-list{max-width:none;margin-top:24px}
.mods .faq-item{border-left:0}
.mods .cls-n{background:var(--brand);color:var(--on-brand)}
#program{scroll-margin-top:84px}
:focus-visible{outline:3px solid var(--brand);outline-offset:4px}
@media(max-width:900px){
  .intro{grid-template-columns:1fr;gap:32px;padding:8px 0 18px}
  .intro h1{font-size:clamp(34px,9vw,56px)}
  .intro p{font-size:16px}
  .intro .pg-cta{gap:14px;margin-top:20px}
  .ticket svg{max-height:155px;object-fit:cover}
  .booking{padding:20px}
  .tuition span{font-size:14px}
  .pg-sec{padding-block:30px}
}
@media(max-width:540px){
  header.site .admin-link{display:none}
  header.site .header-right{gap:5px}
  header.site .wrap{gap:6px;padding-inline:12px}
  .intro h1{font-size:clamp(30px,9vw,44px)}
  .intro .pg-cta>*{width:100%;text-align:center;justify-content:center}
  .pg-crumb{display:none}
  .booking p{font-size:14px}
}
`;

exports.css += `
.timetable{display:grid;grid-template-columns:1fr 1.45fr 1.45fr 1fr;background:var(--surface);border:1px solid var(--line);border-radius:18px;overflow:hidden;margin:24px 0 12px}
.timetable>div{display:flex;flex-direction:column;justify-content:center;gap:5px;padding:24px 18px;line-height:1.4}
.timetable>div:first-child{background:var(--brand);color:var(--on-brand)}
.timetable>div:last-child{background:var(--brand-soft);color:var(--brand)}
.timetable>div:nth-child(3){border-left:1px solid var(--line)}
.timetable strong{font-size:18px}
.timetable span{font-size:15px}
@media(max-width:980px){.timetable{grid-template-columns:1fr 1fr}.timetable>div:nth-child(3){border:0}}
@media(max-width:600px){
 .timetable{grid-template-columns:1fr}
 .timetable>div{padding:14px 16px;gap:3px}
 .timetable>div:nth-child(3){border-top:1px solid var(--line)}
 .timetable>div:last-child{flex-direction:row;justify-content:space-between;flex-wrap:wrap;align-items:center}
 .timetable>div:last-child>*{font-size:15px;font-weight:700}
}
`;

const profiles = {
  ru: ['Сейитбек Усманов', 'Основатель GetForce', 'Раньше работал в Salesforce. Сейчас учит создавать и запускать сайты с помощью Claude Code. Вместе с командой проверил методы продвижения из курса на двух проектах — GetForce и Legal Fee Audit.', 'Профиль преподавателя'],
  ky: ['Сейитбек Усманов', 'GetForce’тун негиздөөчүсү', 'Мурда Salesforce компаниясында иштеген. Азыр Claude Code менен сайт түзүүнү жана аны ишке киргизүүнү үйрөтөт. Курста өтүлүүчү ыкмаларды командасы менен бирге GetForce жана Legal Fee Audit сайттарында сынап көргөн.', 'Окутуучу тууралуу кененирээк'],
  en: ['Seyitbek Usmanov', 'Founder of GetForce', 'Seyitbek worked at Salesforce and now teaches people to build and launch websites with Claude Code. He and his team tested the search techniques in this course on two sites, GetForce and Legal Fee Audit.', 'Instructor profile']
};
exports.instructor = (lang, heading) => {
  const [name, role, bio, link] = profiles[lang];
  return `<section class="wrap pg-sec teacher">
    <img src="/course/seyitbek.jpg" alt="${name}" width="400" height="400" loading="lazy">
    <div><h2>${heading}</h2><h3>${name}</h3>
    <strong>${role} · MBA, UVA Darden ’15</strong>
    <p>${bio}</p>
    <div class="pg-links"><a href="https://getforce.org/instructor/seyitbek-usmanov">${link} →</a></div></div>
  </section>`;
};
exports.css += `
.teacher{display:grid;grid-template-columns:minmax(200px,30%) 1fr;align-items:center;gap:5%}
.teacher img{display:block;width:100%;height:auto;border-radius:20px}
.teacher h2{font:700 16px/1.4 var(--body);color:var(--brand);margin-bottom:8px;letter-spacing:0}
.teacher h3{font:800 clamp(28px,3vw,42px)/1.15 var(--body);letter-spacing:-.035em;margin-bottom:10px}
.teacher p{margin-top:14px}
@media(max-width:720px){.teacher{grid-template-columns:1fr;gap:18px}.teacher img{width:152px}.teacher p{font-size:16px}}
`;
