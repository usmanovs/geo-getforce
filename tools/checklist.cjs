const copy = {
  ru: {
    crumb: 'Чек-лист перед занятием', h1: 'Подготовка к курсу SEO',
    desc: 'Подготовьте сайт, проверьте доступы и выберите страницу для практики перед первым занятием по SEO, AEO и GEO. Отмечайте выполненные шаги в списке.',
    progress: 'Выполнено', done: 'Вы готовы к первому занятию!', back: 'К программе курса',
    final: { h: 'Есть вопросы?', p: 'Если у вас пока нет сайта или доступа к нему, напишите нам до занятия.', btn: 'Написать в WhatsApp' },
    groups: [
      ['Участие в занятии', 'Присоединитесь к Discord-серверу курса.', 'Сохраните время занятия и ссылку на встречу из сообщения организаторов.', 'Проверьте интернет, звук и микрофон на компьютере.'],
      ['Сайт для практики', 'Выберите свой сайт или получите разрешение владельца работать с сайтом клиента.', 'Откройте проект и убедитесь, что можете редактировать страницы.', 'Проверьте, что Claude Code запускается в папке проекта.'],
      ['Поиск и анализ', 'Войдите в Google и проверьте доступ к сайту в Search Console. Если доступа нет, запросите его у владельца.', 'Сохраните адрес одной страницы и запишите три запроса, по которым клиенты могут её искать.', 'Проверьте страницу и сохраните отчёт для сравнения после правок.']
    ], scan: 'Проверить страницу'
  },
  ky: {
    crumb: 'Сабакка чейинки тизме', h1: 'SEO курсуна даярдык',
    desc: 'SEO, AEO жана GEO боюнча биринчи сабакка чейин сайтты даярдап, ага кирүү укугуңузду текшерип, көнүгүү үчүн бир барак тандаңыз. Аткарган иштерди белгилеңиз.',
    progress: 'Аткарылды', done: 'Биринчи сабакка даярсыз!', back: 'Курстун программасы',
    final: { h: 'Сурооңуз барбы?', p: 'Сайтыңыз жок болсо же ага кире албасаңыз, сабакка чейин бизге жазыңыз.', btn: 'WhatsApp аркылуу жазуу' },
    groups: [
      ['Сабакка катышуу', 'Курстун Discord серверине кошулуңуз.', 'Уюштуруучулар жиберген сабактын убактысын жана жолугушуунун шилтемесин сактаңыз.', 'Компьютерден интернетти, үндү жана микрофонду текшериңиз.'],
      ['Көнүгүү үчүн сайт', 'Өз сайтыңызды тандаңыз же кардардын сайты менен иштөөгө ээсинен уруксат алыңыз.', 'Долбоорду ачып, барактарды өзгөртө аларыңызды текшериңиз.', 'Долбоордун папкасынан Claude Code иштей турганын текшериңиз.'],
      ['Издөө жана талдоо', 'Google аккаунтуңузга кирип, Search Console аркылуу сайтка кирүү укугуңузду текшериңиз. Керек болсо ээсинен уруксат сураңыз.', 'Бир барактын дарегин сактап, кардарлар аны табыш үчүн колдоно турган үч издөө суроосун жазыңыз.', 'Баракты текшерип, өзгөртүүлөрдөн кийин салыштыруу үчүн отчётту сактаңыз.']
    ], scan: 'Баракты текшерүү'
  },
  en: {
    crumb: 'Pre-class checklist', h1: 'Get ready for the SEO course',
    desc: 'Prepare your website, check your access and choose a page to work on before your first SEO, AEO and GEO class. Tick off each step as you go.',
    progress: 'Completed', done: 'You’re ready for class!', back: 'Course programme',
    final: { h: 'Need help?', p: 'If you don’t have a website or can’t access it yet, contact us before class.', btn: 'Message us on WhatsApp' },
    groups: [
      ['Joining the class', 'Join the course Discord server.', 'Save the class time and meeting link from the organisers’ message.', 'Test your internet connection, speakers and microphone on your computer.'],
      ['Your practice site', 'Choose your own site or get permission from the owner to work on a client site.', 'Open the project and confirm you can edit its pages.', 'Check that Claude Code starts in the project folder.'],
      ['Search and analysis', 'Sign in to Google and check your site access in Search Console. Ask the owner for access if needed.', 'Save one page URL and write down three searches customers might use to find it.', 'Scan the page and save the report to compare results after your edits.']
    ], scan: 'Scan your page'
  }
};

exports.page = {
  slug: 'checklist', kind: 'checklist',
  langs: Object.fromEntries(Object.entries(copy).map(([lang, t]) => [lang, {
    ...t, title: t.crumb + ' — SEO, AEO & GEO | GetForce', eyebrow: 'SEO · AEO · GEO',
    lead: t.desc, sections: [], cta: { label: t.final.btn, wa: t.h1 + ' — ' + t.crumb }
  }]))
};

const guide = {
  ru: {
    title:'Чек-лист студента', sub:'Перед первым занятием по SEO, AEO и GEO',
    notice:'Пройдите все шаги до первого занятия.', hint:'Заранее проверьте доступы, чтобы на уроке сразу приступить к практике.',
    account:'Войдите в Discord или создайте бесплатный аккаунт.', join:'Вступить в Discord',
    messages:'Откройте сервер GetForce и проверьте, что видите сообщения курса.',
    google:'Войдите в аккаунт Google, который будете использовать для работы с сайтом.',
    zoom:'Если встреча проходит в Zoom, установите приложение и проверьте звук на тестовой встрече.',
    test:'Тестовая встреча', check:'Финальная проверка',
    ready:'Откройте ссылку на занятие, проект и отчёт. Убедитесь, что всё под рукой.',
    help:'Что-то не работает?', contact:'Напишите нам до занятия. Укажите, на каком шаге возникла проблема, и приложите скриншот без личных данных.',
    goal:'Цель — начать первый урок с анализа вашей страницы и поисковых запросов.'
  },
  ky: {
    title:'Студенттин текшерүү тизмеси', sub:'SEO, AEO жана GEO боюнча биринчи сабакка чейин',
    notice:'Биринчи сабакка чейин бардык кадамдарды аткарыңыз.', hint:'Сабакта дароо ишке киришүү үчүн бардык аккаунттарыңызга кирип көрүңүз.',
    account:'Discord аккаунтуңузга кириңиз же акысыз аккаунт түзүңүз.', join:'Discord серверине кошулуу',
    messages:'GetForce серверин ачып, курстун билдирүүлөрү көрүнүп турганын текшериңиз.',
    google:'Сайт менен иштөө үчүн колдоно турган Google аккаунтуңузга кириңиз.',
    zoom:'Сабак Zoom аркылуу өтсө, тиркемени орнотуп, сыноо жолугушуусунда үндү текшериңиз.',
    test:'Сыноо жолугушуусу', check:'Акыркы текшерүү',
    ready:'Сабактын шилтемесин, долбоорду жана отчётту ачып, баары даяр экенин текшериңиз.',
    help:'Бир нерсе иштебей жатабы?', contact:'Сабакка чейин бизге жазыңыз. Кайсы кадамда көйгөй чыкканын айтып, жеке маалыматтар көрүнбөгөн скриншотту тиркеңиз.',
    goal:'Максат — биринчи сабакты барагыңызды жана издөө суроолорун талдоодон баштоо.'
  },
  en: {
    title:'Student checklist', sub:'Before your first SEO, AEO and GEO class',
    notice:'Complete these steps before your first class.', hint:'Check your access now so you can start practising as soon as class begins.',
    account:'Sign in to Discord or create a free account.', join:'Join the Discord server',
    messages:'Open the GetForce server and check that you can read course messages.',
    google:'Sign in to the Google account you’ll use to work on the site.',
    zoom:'If your class uses Zoom, install the app and check your sound in a test meeting.',
    test:'Join a test meeting', check:'Final check',
    ready:'Open the class link, your project and your report to make sure everything is ready.',
    help:'Something isn’t working?', contact:'Message us before class. Tell us which step you’re on and include a screenshot with personal details hidden.',
    goal:'Our goal is to start the first class by analysing your page and search queries.'
  }
};

exports.css = `
.prep{grid-template-columns:minmax(0,1fr);overflow-wrap:anywhere;max-width:896px;margin:0 auto;padding:36px 16px 60px;display:grid;gap:24px;line-height:1.55}
.prep>div:first-child{text-align:center}
.prep img{border-radius:50%;margin:0 auto 16px}
.prep h1{font-size:clamp(26px,4vw,36px);letter-spacing:-.03em;text-transform:uppercase;margin:0 auto 10px}
.prep p{color:var(--muted);margin:6px 0 12px}
.prep .subtitle{font-size:20px}
.prep article,.prep aside{border:1px solid var(--line);border-radius:14px;background:var(--surface);overflow:hidden}
.prep h2{font-size:clamp(18px,3vw,20px);letter-spacing:normal;margin:0}
.prep article h2{padding:16px 20px;background:var(--surface-2)}
.prep aside{padding:16px 20px;background:var(--brand-soft)}
.prep .warning{background:#f59e0b18;border-color:#f59e0b66}
.prep .help{background:#ef444414;border-color:#ef444455}
.prep ol{padding:12px clamp(12px,4vw,24px);margin:0;list-style:none;counter-reset:step}
.prep li{margin:6px 0;counter-increment:step}
.prep label{display:flex;gap:10px;align-items:flex-start;cursor:pointer;padding:9px 6px;border-radius:8px}
.prep label:hover{background:var(--surface-2)}
.prep label:before{content:counter(step) ".";color:var(--muted);font-size:14px;width:18px;flex:none}
.prep input{appearance:none;flex:none;width:21px;height:21px;margin:2px 0;border:2px solid var(--muted);border-radius:50%;cursor:pointer}
.prep input:checked{background:#16a34a;border-color:#16a34a}
.prep input:checked:after{content:"✓";display:block;color:white;text-align:center;font:bold 15px/17px sans-serif}
.prep input:checked+span{color:var(--muted);text-decoration:line-through}
.prep li a,.prep .link-arrow{color:var(--brand);font-weight:700;font-size:14px}
.prep .resources{margin:0 0 14px 64px}
.prep video{display:block;width:min(100%,440px);border-radius:10px;margin-top:12px;background:black;max-height:340px}
.prep-status strong{display:flex;justify-content:space-between;font-size:14px}
.prep progress{display:block;width:100%;height:12px;margin-top:8px;border:0;border-radius:12px;overflow:hidden;appearance:none;background:var(--surface-2);accent-color:var(--brand)}
.prep progress::-webkit-progress-bar{background:var(--surface-2)}
.prep progress::-webkit-progress-value{background:var(--brand)}
.prep progress::-moz-progress-bar{background:var(--brand)}
`;

const tutorials = {
  discord:'a4c4ac46-b499-4f41-80ed-d73fdd8c0487',
  zoom:'52910513-0484-4e2a-9b5d-5dde666dec33'
};

exports.render = (t, prefix, esc, contact) => {
  const g = guide[prefix.slice(1) || 'ru'];
  const [[meeting,discord,time,audio],[site,choose,edit,claude],[search,consoleAccess,queries,scan]] = t.groups;
  const cards = [
    ['Discord', [
      ['account',g.account,'Discord','https://discord.com/login','discord'],
      ['discord',discord,g.join,'https://discord.gg/e84ZxTmww'],
      ['messages',g.messages]
    ]],
    ['Google (Gmail)', [['google',g.google,'Google','https://accounts.google.com/']]],
    [meeting, [['meeting',time],['audio',audio,g.test,'https://zoom.us/test','zoom']]],
    [site, [['site',choose],['edit',edit],['claude',claude,'Claude Code','https://code.claude.com/docs/en/quickstart']]],
    [search, [['search',consoleAccess,'Google Search Console','https://search.google.com/search-console/'],['queries',queries],['scan',scan,t.scan,prefix + '/scan/']]],
    [g.check, [['ready',g.ready]]]
  ];
  function row([id,text,label,url,video]) {
    return `<li><label><input type="checkbox" value="${id}"><span>${esc(text)}</span></label>
      ${url ? `<div class="resources">
        ${video === 'zoom' ? `<p>${esc(g.zoom)}</p><a href="https://zoom.us/download" target="_blank" rel="noopener">Zoom ↗</a> · ` : ''}
        <a href="${url}" target="_blank" rel="noopener">👉 ${esc(label)} ↗</a>
        ${video ? `<video controls playsinline preload="none" aria-label="${video}" poster="/checklist/${video}-tutorial-poster.jpg" src="https://getforce.org/__l5e/assets-v1/${tutorials[video]}/${video}-tutorial.mp4"></video>` : ''}
      </div>` : ''}</li>`;
  }
  return `<section class="prep">
    <div><img src="/favicon-192.png" alt="GetForce" width="64" height="64">
      <h1>✅ ${esc(g.title)}</h1><p class="subtitle">${esc(g.sub)}</p>
      <a class="link-arrow" href="${prefix}/course/#program">← ${esc(t.back)}</a>
    </div>
    <aside class="warning"><strong>⚠️ ${esc(g.notice)}</strong><br>${esc(g.hint)}</aside>
    <div class="prep-status"><strong role="status" data-progress="${esc(t.progress)}" data-done="${esc(t.done)}"><span>${esc(t.progress)}</span><span></span></strong>
    <progress aria-label="${esc(t.progress)}" value="0"></progress></div>
    ${cards.map(([heading,items]) => `<article><h2>🔹 ${esc(heading)}</h2><ol>${items.map(row).join('')}</ol></article>`).join('')}
    <aside class="help"><h2>❗ ${esc(g.help)}</h2><p>${esc(g.contact)}</p><a class="btn primary" href="${contact}">${esc(t.final.btn)}</a></aside>
    <aside>🎯 ${esc(g.goal)}</aside>
  </section>
  <script>(function(){
    const boxes = [...document.querySelectorAll('.prep input')];
    const bar = document.querySelector('.prep progress');
    const status = document.querySelector('.prep-status strong');
    bar.max = boxes.length;
    function update(){
      bar.value = boxes.filter(box => box.checked).length;
      status.firstElementChild.textContent = bar.value === bar.max ? status.dataset.done : status.dataset.progress;
      status.lastElementChild.textContent = bar.value + ' / ' + bar.max;
    }
    boxes.forEach(box => {
      const key = 'seo-prep:' + box.value;
      try { box.checked = localStorage.getItem(key) === '1'; } catch {}
      box.addEventListener('change', () => {
        try { localStorage.setItem(key, box.checked ? '1' : '0'); } catch {}
        update();
      });
    });
    update();
  })();</script>`;
};
