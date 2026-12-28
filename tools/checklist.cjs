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

exports.css = `
.prep{max-width:800px;display:grid;gap:20px;padding-bottom:40px}
.prep article,.prep-status{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:clamp(16px,4vw,28px)}
.prep h2{font-size:1.3rem;margin:0 0 12px}
.prep h2 span,.prep a{color:var(--brand);font-weight:700;margin-right:10px}
.prep label{display:flex;gap:14px;align-items:flex-start;cursor:pointer;padding:14px 0}
.prep input{flex:none;width:22px;height:22px;margin:2px 0;accent-color:var(--brand)}
.prep label:has(:checked){color:var(--muted);text-decoration:line-through}
.prep div+div{border-top:1px solid var(--line)}
.prep a{display:inline-block;margin:0 0 14px 36px}
.prep progress{width:100%;display:block;margin-top:12px;accent-color:var(--brand)}
`;

exports.render = (t, prefix, esc) => {
  const ids = [['discord','meeting','audio'], ['site','edit','claude'], ['search','queries','scan']];
  const links = {
    discord: ['Discord', 'https://discord.gg/e84ZxTmww'],
    claude: ['Claude Code', 'https://code.claude.com/docs/en/quickstart'],
    search: ['Google Search Console', 'https://search.google.com/search-console/'],
    scan: [t.scan, prefix + '/scan/']
  };
  return `<section class="wrap prep">
    <aside class="prep-status"><strong role="status" data-progress="${esc(t.progress)}" data-done="${esc(t.done)}"></strong>
    <progress aria-label="${esc(t.progress)}" value="0"></progress></aside>
    ${t.groups.map(([heading,...items], i) => `<article><h2><span>0${i+1}</span>${esc(heading)}</h2>
      ${items.map((text,j) => {
        const id = ids[i][j], link = links[id];
        return `<div><label><input type="checkbox" value="${id}">${esc(text)}</label>${link ? `<a href="${link[1]}" target="_blank" rel="noopener">${esc(link[0])} ↗</a>` : ''}</div>`;
      }).join('')}
    </article>`).join('')}
  </section>
  <script>(function(){
    const boxes = [...document.querySelectorAll('.prep input')];
    const bar = document.querySelector('.prep progress');
    const status = document.querySelector('.prep-status strong');
    bar.max = boxes.length;
    function update(){
      bar.value = boxes.filter(box => box.checked).length;
      status.textContent = (bar.value === bar.max ? status.dataset.done : status.dataset.progress) + ' ' + bar.value + ' / ' + bar.max;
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
