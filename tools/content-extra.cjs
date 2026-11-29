/* Extra pages: free scan landing page, four guides, case study. Plus meta overrides for the three service pages.
   Guides and the case study exist in Russian and English only; the scan page in all three languages.
   The Kyrgyz text is a working translation and should be reviewed by a native speaker. */
const L = (slug) => 'slug:' + slug;

module.exports = {
  metaOverrides: {
    'seo-bishkek': {
      ru: { title: 'SEO-аудит и продвижение сайта в Бишкеке — GetForce SEO', desc: 'SEO продвижение в Бишкеке: аудит индексации, исправление ошибок сайта, Google Business Profile, страницы на русском и кыргызском. Мини-аудит бесплатно.' },
      en: { title: 'SEO in Bishkek: Audit and Optimization — GetForce SEO', desc: 'SEO for businesses in Bishkek: indexing audit, site fixes, Google Business Profile and pages in Russian and Kyrgyz. Start with a free mini-audit.' },
      ky: { title: 'SEO Бишкекте: аудит жана алдыга чыгаруу — GetForce SEO', desc: 'Бишкектеги бизнес үчүн SEO: индекстөө аудити, каталарды оңдоо, Google Business Profile, орусча жана кыргызча беттер. Мини-аудит бекер.' }
    },
    'geo-chatgpt': {
      ru: { title: 'Как попасть в ChatGPT: GEO-оптимизация сайта — GetForce', desc: 'GEO-оптимизация: как сделать, чтобы ChatGPT, Claude и Google AI Overviews находили и упоминали ваш бизнес. Доступ ИИ-краулеров, разметка, тест ответов ИИ.' },
      en: { title: 'How to Get Into ChatGPT Answers: GEO Optimization', desc: 'GEO optimization: how to get ChatGPT, Claude and Google AI Overviews to find and mention your business. AI-crawler access, markup and AI-answer testing.' },
      ky: { title: 'ChatGPT’ке кантип кирүү: GEO-оптималдаштыруу — GetForce', desc: 'GEO: ChatGPT, Claude жана Google AI Overviews бизнесиңизди таап, эскерсин үчүн эмне кылуу керек. ИИ-краулерлер, белгилөө жана ИИ жооптору тести.' }
    },
    'site-audit': {
      ru: { title: 'SEO/GEO-аудит сайта за $299: индексация и ИИ — GetForce', desc: 'Письменный SEO/GEO-аудит: индексация, структурированные данные, доступ ИИ-краулеров, позиции в Google и тест ответов ИИ. $299, засчитывается в абонемент.' },
      en: { title: 'SEO/GEO Website Audit for $299: Indexing and AI — GetForce', desc: 'A written SEO/GEO audit: indexing, structured data, AI-crawler access, Google positions and an AI-answer test. $299, credited toward a retainer.' },
      ky: { title: 'Сайттын SEO/GEO-аудити $299: индекстөө жана ИИ — GetForce', desc: 'Жазуу түрүндөгү SEO/GEO-аудит: индекстөө, структураланган маалымат, ИИ-краулерлер, Google позициялары жана ИИ тести. $299, абонементке эсептелет.' }
    }
  },

  hub: {
    slug: 'guides', kind: 'hub', price: null, related: [],
    ru: {
      title: 'Гайды по SEO и GEO для бизнеса в Кыргызстане — GetForce',
      desc: 'Практические гайды: почему сайт не индексируется, как проверить сайт на GEO, сколько стоит SEO-аудит в Бишкеке и с чего начать малому бизнесу.',
      crumb: 'Гайды', eyebrow: 'Гайды', h1: 'Гайды по SEO и GEO для бизнеса',
      lead: 'Короткие практические разборы без воды: что проверить, что исправить и в каком порядке. Каждый гайд ведёт к бесплатной проверке сайта, а для сложных случаев есть аудит.',
      groups: [
        { h2: 'Индексация и техническое SEO', p: 'Если сайт не виден в Google, начните здесь.', items: ['guides/site-not-indexed', 'scan'] },
        { h2: 'GEO: видимость в ИИ-ассистентах', p: 'Как сделать так, чтобы ChatGPT и другие ассистенты находили и называли ваш бизнес.', items: ['guides/check-site-geo', 'geo-chatgpt'] },
        { h2: 'Цены и выбор исполнителя', p: 'Сколько это стоит в Бишкеке и на что смотреть при выборе.', items: ['guides/seo-audit-cost-bishkek', 'site-audit'] },
        { h2: 'Малый бизнес в Кыргызстане', p: 'Что можно сделать самим за пару недель и когда нужен специалист.', items: ['guides/seo-small-business-kyrgyzstan', 'seo-bishkek', 'case-study'] }
      ]
    },
    en: {
      title: 'SEO and GEO Guides for Businesses in Kyrgyzstan — GetForce',
      desc: 'Practical guides: why a site is not indexed, how to check a site for GEO, how much an SEO audit costs in Bishkek and where a small business should start.',
      crumb: 'Guides', eyebrow: 'Guides', h1: 'SEO and GEO guides for businesses',
      lead: 'Short, practical walkthroughs with no filler: what to check, what to fix and in what order. Every guide leads to the free website check, and there is an audit for the harder cases.',
      groups: [
        { h2: 'Indexing and technical SEO', p: 'If your site does not show up on Google, start here.', items: ['guides/site-not-indexed', 'scan'] },
        { h2: 'GEO: visibility in AI assistants', p: 'How to get ChatGPT and other assistants to find and name your business.', items: ['guides/check-site-geo', 'geo-chatgpt'] },
        { h2: 'Prices and choosing a provider', p: 'What it costs in Bishkek and what to look for when choosing.', items: ['guides/seo-audit-cost-bishkek', 'site-audit'] },
        { h2: 'Small business in Kyrgyzstan', p: 'What you can do yourself in a couple of weeks and when you need a specialist.', items: ['guides/seo-small-business-kyrgyzstan', 'seo-bishkek', 'case-study'] }
      ]
    }
  },

  scan: {
    slug: 'scan', kind: 'scan', price: { price: '0', name: 'Free website check' },
    related: ['site-audit', 'seo-bishkek', 'geo-chatgpt', 'guides/site-not-indexed'],
    ru: {
      title: 'Бесплатная проверка сайта на SEO и GEO за 60 секунд',
      desc: 'Бесплатная проверка сайта на SEO и GEO: title, описание, canonical, sitemap, robots.txt, разметка и доступ ИИ-краулеров. Без регистрации, результат за минуту.',
      crumb: 'Проверка сайта', eyebrow: 'Бесплатный сканер',
      h1: 'Бесплатная проверка сайта на SEO и GEO',
      lead: 'Введите адрес сайта, и за минуту вы увидите, что мешает находить его в Google, Bing и ИИ-ассистентах: 13 технических проверок главной страницы, оценка от 0 до 100 и понятная подсказка, как исправить каждую проблему. Без регистрации и бесплатно.',
      scanUi: { h2: 'Проверить сайт', sub: 'Введите адрес сайта, например example.com.', placeholder: 'example.com', button: 'Сканировать', loading: 'Проверяем...', cta: 'Получить полный аудит и список исправлений — $299' },
      sections: [
        { h2: 'Что проверяет сканер', ul: ['Title и meta description: есть ли они и не слишком ли длинные', 'Canonical: указан ли основной адрес страницы', 'Заголовок H1: есть ли он прямо в HTML', 'Не закрыта ли страница от индексации (noindex)', 'HTTPS и редирект с http на https', 'robots.txt и sitemap', 'Доступ для ИИ-краулеров: GPTBot, ClaudeBot и других', 'Структурированные данные (JSON-LD)', 'Мобильная версия (тег viewport)', 'Карточка ссылки для мессенджеров (Open Graph)', 'Язык страницы'] },
        { h2: 'Как читать результат', p: 'Оценка учитывает важность проверок: критичные (например, noindex или закрытый доступ для ИИ-краулеров) весят больше, мелкие — меньше. 80 и выше — хорошая техническая база, 50–79 — есть что исправить, ниже 50 — серьёзные пробелы. Сканер проверяет главную страницу: позиции в Google и упоминания в ИИ он не показывает.' },
        { h2: 'Что делать после проверки', steps: [['Исправьте красные пункты', 'Начните с критичных проблем: это то, что мешает сайту попасть в поиск или в ответы ИИ.'], ['Затем жёлтые', 'Предупреждения улучшают отображение в выдаче, но не блокируют сайт.'], ['Проверьте ещё раз', 'После правок запустите проверку снова и сравните оценку.'], ['Попросите помощи', 'Закажите бесплатный мини-аудит или полный аудит: мы проверим весь сайт, позиции и ответы ИИ.']], links: [['Отдельные бесплатные инструменты', L('tools')], ['Почему сайт не индексируется в Google', L('guides/site-not-indexed')], ['Как проверить сайт на GEO', L('guides/check-site-geo')], ['SEO/GEO-аудит сайта', L('site-audit')]] },
        { h2: 'Приватность', p: 'Сканер читает только общедоступные страницы сайта. Регистрация и доступ к вашему сайту не нужны. Адрес сайта передаётся на наш сервер только для проверки.' }
      ],
      faq: [['Что проверяет сканер?', '13 технических пунктов главной страницы: title и описание, canonical, H1, noindex, HTTPS, robots.txt, sitemap, доступ для ИИ-краулеров, структурированные данные, мобильный viewport, Open Graph и язык страницы.'], ['Нужна ли регистрация?', 'Нет. Введите адрес сайта и нажмите «Сканировать».'], ['Это действительно бесплатно?', 'Да, проверка бесплатная и без обязательств. Платные услуги — аудит ($299), внедрение ($1,200) и абонемент ($750 в месяц) — вы заказываете отдельно, и только если захотите.'], ['Что делать после сканирования?', 'Исправьте критичные пункты, затем предупреждения. Если нужна помощь, закажите бесплатный мини-аудит или полный аудит: мы проверим весь сайт, позиции в Google и ответы ИИ.'], ['Чем проверка отличается от аудита?', 'Проверка автоматическая и смотрит только главную страницу. Аудит — ручной разбор всего сайта с приоритетным списком исправлений.']]
    },
    en: {
      title: 'Free Website Check for SEO and GEO in 60 Seconds',
      desc: 'Free website check for SEO and GEO: title, description, canonical, sitemap, robots.txt, structured data and AI-crawler access. No sign-up, result in a minute.',
      crumb: 'Website check', eyebrow: 'Free scanner',
      h1: 'Free website check for SEO and GEO',
      lead: 'Enter your website address and in a minute you will see what keeps it from being found on Google, Bing and AI assistants: 13 technical checks of your home page, a score from 0 to 100 and a plain hint for fixing each problem. Free, no sign-up.',
      scanUi: { h2: 'Check a website', sub: 'Enter the website address, for example example.com.', placeholder: 'example.com', button: 'Scan', loading: 'Checking...', cta: 'Get the full audit and fix list — $299' },
      sections: [
        { h2: 'What the scanner checks', ul: ['Title and meta description: whether they exist and are not too long', 'Canonical: whether the main address of the page is set', 'H1 heading: whether it is present in the HTML', 'Whether the page is blocked from indexing (noindex)', 'HTTPS and the redirect from http to https', 'robots.txt and the sitemap', 'AI-crawler access: GPTBot, ClaudeBot and others', 'Structured data (JSON-LD)', 'Mobile version (viewport tag)', 'Link preview card for messengers (Open Graph)', 'Page language'] },
        { h2: 'How to read the result', p: 'The score reflects how much each check matters: critical ones (such as noindex or blocked AI crawlers) weigh more, minor ones less. 80 or more is a good technical base, 50–79 means there is something to fix, below 50 means serious gaps. The scanner checks your home page: it does not show Google positions or AI mentions.' },
        { h2: 'What to do after the check', steps: [['Fix the red items', 'Start with the critical problems: they keep the site out of search or out of AI answers.'], ['Then the yellow ones', 'Warnings improve how the site looks in results but do not block it.'], ['Check again', 'After the fixes, run the check again and compare the score.'], ['Ask for help', 'Order a free mini-audit or the full audit: we review the whole site, positions and AI answers.']], links: [['Separate free tools', L('tools')], ['Why a site is not indexed by Google', L('guides/site-not-indexed')], ['How to check a site for GEO', L('guides/check-site-geo')], ['SEO/GEO website audit', L('site-audit')]] },
        { h2: 'Privacy', p: 'The scanner reads only the publicly available pages of a site. No sign-up and no access to your site are needed. The site address is sent to our server only to run the check.' }
      ],
      faq: [['What does the scanner check?', '13 technical points of your home page: title and description, canonical, H1, noindex, HTTPS, robots.txt, sitemap, AI-crawler access, structured data, the mobile viewport, Open Graph and the page language.'], ['Do I need to register?', 'No. Enter the website address and press "Scan".'], ['Is it really free?', 'Yes, the check is free with no commitment. The paid services — the audit ($299), implementation ($1,200) and the retainer ($750 a month) — are ordered separately, and only if you want them.'], ['What should I do after the scan?', 'Fix the critical items, then the warnings. If you want help, order a free mini-audit or the full audit: we review the whole site, Google positions and AI answers.'], ['How is the check different from the audit?', 'The check is automatic and looks only at your home page. The audit is a manual review of the whole site with a prioritised fix list.']]
    },
    ky: {
      title: 'SEO жана GEO боюнча сайтты 60 секундда бекер текшерүү',
      desc: 'SEO жана GEO боюнча сайтты бекер текшерүү: title, сыпаттама, canonical, sitemap, robots.txt, белгилөө жана ИИ-краулерлер. Каттоосуз, бир мүнөттө жыйынтык.',
      crumb: 'Сайтты текшерүү', eyebrow: 'Бекер сканер',
      h1: 'SEO жана GEO боюнча сайтты бекер текшерүү',
      lead: 'Сайтыңыздын дарегин жазыңыз, бир мүнөттөн кийин аны Google, Bing жана ИИ-жардамчыларда табууга эмне тоскоол болуп жатканын көрөсүз: башкы беттин 13 техникалык текшерүүсү, 0дөн 100гө чейинки баа жана ар бир маселени кантип оңдоо боюнча жөнөкөй кеңеш. Бекер, каттоосуз.',
      scanUi: { h2: 'Сайтты текшерүү', sub: 'Сайттын дарегин жазыңыз, мисалы example.com.', placeholder: 'example.com', button: 'Сканерлөө', loading: 'Текшерип жатабыз...', cta: 'Толук аудит жана оңдоо тизмесин алуу — $299' },
      sections: [
        { h2: 'Сканер эмнени текшерет', ul: ['Title жана meta description: алар барбы жана өтө узун эмеспи', 'Canonical: беттин негизги дареги көрсөтүлгөнбү', 'H1 аталышы: ал түз эле HTML’де барбы', 'Бет индекстөөдөн жабык эмеспи (noindex)', 'HTTPS жана http’ден https’ке багыттоо', 'robots.txt жана sitemap', 'ИИ-краулерлерге жеткиликтүүлүк: GPTBot, ClaudeBot жана башкалар', 'Структураланган маалымат (JSON-LD)', 'Мобилдик версия (viewport теги)', 'Мессенджерлер үчүн шилтеме карточкасы (Open Graph)', 'Беттин тили'] },
        { h2: 'Жыйынтыкты кантип окуу', p: 'Баа текшерүүлөрдүн маанилүүлүгүн эске алат: критикалык (мисалы, noindex же ИИ-краулерлерге жабык жеткиликтүүлүк) оор тартат, майдалары жеңил. 80 жана андан жогору — жакшы техникалык негиз, 50–79 — оңдой турган жерлер бар, 50дөн төмөн — олуттуу боштуктар. Сканер башкы бетти текшерет: Google’дагы позицияларды жана ИИдеги эскерүүлөрдү көрсөтпөйт.' },
        { h2: 'Текшерүүдөн кийин эмне кылуу', steps: [['Кызыл пункттарды оңдоңуз', 'Критикалык маселелерден баштаңыз: алар сайтты издөөгө же ИИ жоопторуна киргизбей жатат.'], ['Анан сары пункттарды', 'Эскертүүлөр сайттын көрүнүшүн жакшыртат, бирок аны бөгөттөбөйт.'], ['Дагы бир жолу текшериңиз', 'Оңдоодон кийин текшерүүнү кайра иштетип, баасын салыштырыңыз.'], ['Жардам сураңыз', 'Бекер мини-аудитке же толук аудитке буйрутма бериңиз: бүт сайтты, позицияларды жана ИИ жоопторун текшеребиз.']], links: [['Сайттын SEO/GEO-аудити', L('site-audit')], ['GEO: ChatGPT’те алдыга чыгаруу', L('geo-chatgpt')], ['SEO Бишкекте', L('seo-bishkek')]] },
        { h2: 'Купуялык', p: 'Сканер сайттын ачык беттерин гана окуйт. Каттоо да, сайтыңызга жетүү да керек эмес. Сайттын дареги текшерүү үчүн гана биздин серверге жөнөтүлөт.' }
      ],
      faq: [['Сканер эмнени текшерет?', 'Башкы беттин 13 техникалык пунктун: title жана сыпаттама, canonical, H1, noindex, HTTPS, robots.txt, sitemap, ИИ-краулерлерге жеткиликтүүлүк, структураланган маалымат, мобилдик viewport, Open Graph жана беттин тили.'], ['Каттоо керекпи?', 'Жок. Сайттын дарегин жазып, «Сканерлөө» баскычын басыңыз.'], ['Чын эле бекерби?', 'Ооба, текшерүү бекер жана милдеттенмесиз. Акы төлөнүүчү кызматтар — аудит ($299), ишке ашыруу ($1,200) жана абонемент (айына $750) — өзүнчө жана каалаганыңызда гана буйрутма берилет.'], ['Сканерлегенден кийин эмне кылуу керек?', 'Критикалык пункттарды, анан эскертүүлөрдү оңдоңуз. Жардам керек болсо, бекер мини-аудитке же толук аудитке буйрутма бериңиз: бүт сайтты, Google’дагы позицияларды жана ИИ жоопторун текшеребиз.'], ['Текшерүү аудиттен эмнеси менен айырмаланат?', 'Текшерүү автоматтык жана башкы бетти гана карайт. Аудит — приоритеттештирилген оңдоо тизмеси менен бүт сайттын кол менен талдоосу.']]
    }
  },

  guides: {
    'guides/site-not-indexed': {
      kind: 'guide', price: null, related: ['scan', 'site-audit', 'guides/check-site-geo'],
      ru: {
        title: 'Почему сайт не индексируется в Google: причины и решения', desc: 'Сайт не индексируется в Google? Разбираем причины: noindex, robots.txt, canonical, дубли, JavaScript, слабые ссылки — и как проверить каждую в Search Console.',
        crumb: 'Почему сайт не индексируется', eyebrow: 'Гайд · индексация', h1: 'Почему сайт не индексируется в Google',
        lead: 'Страница не попадает в индекс по одной из двух причин: Google не может до неё добраться или считает её недостаточно ценной. Сначала проверьте техническую часть: это занимает около получаса и объясняет большинство случаев. Начать можно с бесплатной проверки сайта.',
        sections: [
          { h2: 'Сначала узнайте, что именно не так', p: 'Откройте Google Search Console и отчёт «Индексирование страниц». Статус «Обнаружена — в настоящее время не проиндексирована» означает, что Google знает адрес, но ещё не сканировал его. Статус «Просканирована — в настоящее время не проиндексирована» означает, что Google прочитал страницу и решил не добавлять её в индекс. Это разные проблемы с разными решениями.' },
          { h2: 'Технические причины', ul: ['Тег noindex в meta robots или в заголовке X-Robots-Tag', 'robots.txt закрывает страницу или весь сайт', 'Canonical указывает на другую страницу', 'Страница отдаёт редирект, ошибку 404 или ошибку сервера', 'Весь контент строится JavaScript, а в HTML страницы текста нет', 'В sitemap нет нужных адресов или остались устаревшие'] },
          { h2: 'Причины, связанные с качеством и доверием', ul: ['Дубли и очень похожие страницы', 'Тонкий контент, который не отвечает на вопрос', 'На страницу не ведут внутренние ссылки', 'Новый сайт без внешних ссылок: Google заходит на него реже'] },
          { h2: 'Что делать', steps: [['Проверьте техническую часть', 'Бесплатный сканер найдёт noindex, закрытый robots.txt, проблемы с canonical и sitemap.'], ['Отправьте sitemap', 'Добавьте адрес sitemap в Search Console и в Bing Webmaster Tools.'], ['Запросите индексацию', 'В «Проверке URL» запросите индексацию ключевых страниц.'], ['Добавьте ссылки', 'Свяжите страницы внутренними ссылками и получите ссылки с других сайтов.'], ['Подождите 3–7 дней', 'Затем снова откройте отчёт и посмотрите, что изменилось.']], note: 'Запрос индексации не гарантирует попадание в индекс: Google сам решает, какие страницы добавлять.', links: [['Бесплатная проверка сайта', L('scan')], ['SEO/GEO-аудит сайта', L('site-audit')]] }
        ]
      },
      en: {
        title: 'Why Your Site Is Not Indexed by Google: Causes and Fixes', desc: 'Site not indexed by Google? We go through the causes: noindex, robots.txt, canonical, duplicates, JavaScript, weak links, and how to check each in Search Console.',
        crumb: 'Why a site is not indexed', eyebrow: 'Guide · indexing', h1: 'Why your site is not indexed by Google',
        lead: 'A page stays out of the index for one of two reasons: Google cannot reach it, or it judges it not valuable enough. Check the technical side first: it takes about half an hour and explains most cases. You can start with the free website check.',
        sections: [
          { h2: 'First, find out what exactly is wrong', p: 'Open Google Search Console and the "Page indexing" report. "Discovered – currently not indexed" means Google knows the address but has not crawled it yet. "Crawled – currently not indexed" means Google read the page and decided not to add it to the index. These are different problems with different fixes.' },
          { h2: 'Technical causes', ul: ['A noindex tag in the meta robots tag or in the X-Robots-Tag header', 'robots.txt blocks the page or the whole site', 'The canonical tag points to another page', 'The page returns a redirect, a 404 or a server error', 'All content is built by JavaScript and the page HTML contains no text', 'The sitemap lacks the right addresses or still lists outdated ones'] },
          { h2: 'Causes related to quality and trust', ul: ['Duplicate or very similar pages', 'Thin content that does not answer a question', 'No internal links lead to the page', 'A new site with no links from other sites: Google visits it less often'] },
          { h2: 'What to do', steps: [['Check the technical side', 'The free scanner finds noindex, a blocking robots.txt, canonical and sitemap problems.'], ['Submit the sitemap', 'Add the sitemap address in Search Console and in Bing Webmaster Tools.'], ['Request indexing', 'In URL Inspection, request indexing for your key pages.'], ['Add links', 'Link your pages to each other and earn links from other sites.'], ['Wait 3–7 days', 'Then open the report again and see what changed.']], note: 'Requesting indexing does not guarantee that a page will be indexed: Google decides which pages to add.', links: [['Free website check', L('scan')], ['SEO/GEO website audit', L('site-audit')]] }
        ]
      }
    },
    'guides/check-site-geo': {
      kind: 'guide', price: null, related: ['geo-chatgpt', 'scan', 'site-audit'],
      ru: {
        title: 'Как проверить сайт на GEO: чек-лист для ChatGPT и ИИ-поиска', desc: 'Как проверить, готов ли сайт к ИИ-поиску: доступ краулеров, разметка, формат «ответ сначала» и тест ответов ChatGPT. Пошаговый чек-лист и бесплатный сканер.',
        crumb: 'Как проверить сайт на GEO', eyebrow: 'Гайд · GEO', h1: 'Как проверить сайт на GEO',
        lead: 'GEO-проверка отвечает на два вопроса: могут ли ИИ-ассистенты прочитать ваш сайт и называют ли они ваш бизнес в ответах на вопросы клиентов. Первое проверяется автоматически за минуту, второе — вручную примерно за двадцать минут.',
        sections: [
          { h2: 'Шаг 1. Доступ для ИИ-краулеров', ul: ['Откройте адрес вашего сайта с /robots.txt в конце', 'Убедитесь, что для GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot и Google-Extended нет строки Disallow: /', 'Проверьте защитные настройки сайта (например, в Cloudflare): они могут блокировать ботов, даже если robots.txt открыт', 'Бесплатный сканер проверяет доступ для ИИ-краулеров автоматически'] },
          { h2: 'Шаг 2. Структурированные данные', p: 'Проверьте, что на сайте есть разметка Organization и Service или Product. Разметку FAQPage добавляйте только если вопросы и ответы видны на странице: разметка должна совпадать с видимым содержимым.' },
          { h2: 'Шаг 3. Формат «ответ сначала»', p: 'В первых предложениях страницы должен быть прямой ответ на вопрос клиента, а дальше — детали, источники и даты. Ассистентам проще процитировать короткий, самодостаточный ответ.' },
          { h2: 'Шаг 4. Тест ответов ИИ', steps: [['Выпишите вопросы', 'Десять вопросов, которые задают ваши клиенты, без названия вашего бренда.'], ['Задайте их ассистентам', 'ChatGPT, Claude, Gemini: каждый вопрос не меньше трёх раз.'], ['Запишите результат', 'Назван ли ваш бизнес, кто назван вместо него и какие источники указаны.'], ['Повторяйте раз в месяц', 'Так видно динамику и то, какой страницы или упоминания не хватает.']], note: 'Ответы ассистентов меняются, поэтому один запуск ничего не доказывает.', links: [['Бесплатная проверка сайта', L('scan')], ['GEO: как попасть в ответы ChatGPT', L('geo-chatgpt')]] }
        ]
      },
      en: {
        title: 'How to Check a Site for GEO: ChatGPT and AI Search Checklist', desc: 'How to check whether a site is ready for AI search: crawler access, markup, answer-first format and a ChatGPT answer test. A checklist and a free scanner.',
        crumb: 'How to check a site for GEO', eyebrow: 'Guide · GEO', h1: 'How to check a site for GEO',
        lead: 'A GEO check answers two questions: can AI assistants read your site, and do they name your business when answering your customers\' questions? The first can be checked automatically in a minute, the second by hand in about twenty minutes.',
        sections: [
          { h2: 'Step 1. AI-crawler access', ul: ['Open your site address with /robots.txt at the end', 'Make sure there is no Disallow: / line for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot and Google-Extended', 'Check the site\'s security settings (for example in Cloudflare): they can block bots even when robots.txt is open', 'The free scanner checks AI-crawler access automatically'] },
          { h2: 'Step 2. Structured data', p: 'Check that the site has Organization and Service or Product markup. Add FAQPage markup only if the questions and answers are visible on the page: the markup must match the visible content.' },
          { h2: 'Step 3. Answer-first format', p: 'The first sentences of a page should give a direct answer to the customer\'s question, followed by detail, sources and dates. A short, self-contained answer is easier for an assistant to quote.' },
          { h2: 'Step 4. AI answer test', steps: [['Write the questions', 'Ten questions your customers ask, without naming your brand.'], ['Ask the assistants', 'ChatGPT, Claude, Gemini: each question at least three times.'], ['Record the result', 'Whether your business is named, who is named instead and which sources are cited.'], ['Repeat monthly', 'This shows the trend and which page or mention is missing.']], note: 'Assistant answers change, so one run proves nothing.', links: [['Free website check', L('scan')], ['GEO: how to get into ChatGPT answers', L('geo-chatgpt')]] }
        ]
      }
    },
    'guides/seo-audit-cost-bishkek': {
      kind: 'guide', price: null, related: ['site-audit', 'seo-bishkek', 'scan'],
      ru: {
        title: 'Сколько стоит SEO-аудит в Бишкеке: цены и что входит', desc: 'Сколько стоит SEO-аудит сайта в Бишкеке в 2026 году: от чего зависит цена, что должно входить в аудит и на что обратить внимание. Наш аудит — $299.',
        crumb: 'Цена SEO-аудита в Бишкеке', eyebrow: 'Гайд · цены', h1: 'Сколько стоит SEO-аудит в Бишкеке',
        lead: 'Коротко: SEO/GEO-аудит у нас стоит $299 разово. По данным открытого профиля одного из агентств Бишкека в каталоге Sortlist на ноябрь 2026 года, встречаются аудиты от примерно $365 и сопровождение от примерно $200 в месяц. Точная цена зависит от размера сайта и состава работ.',
        sections: [
          { h2: 'От чего зависит цена', ul: ['Размер сайта: сколько страниц нужно изучить', 'Технологии: обычный сайт, конструктор или приложение на JavaScript', 'Глубина: только технические проблемы или ещё контент, ссылки и конкуренты', 'Языки: русский, кыргызский, английский', 'Сроки: срочная работа стоит дороже'] },
          { h2: 'Что должно входить в аудит', ul: ['Обзор краулинга и индексации', 'Анализ структурированных данных', 'Проверка robots.txt и доступа для ИИ-краулеров', 'Позиции в Google по ключевым запросам', 'Приоритизированный список исправлений с объяснением, как исправить каждую проблему'] },
          { h2: 'Тревожные признаки', ul: ['Обещание гарантированного места в топе', 'Один и тот же автоматический отчёт без ручного анализа', 'Список проблем без приоритетов и без объяснения, как их исправить', 'Нет понятного состава работ и срока'] },
          { h2: 'Сколько стоит у нас', p: 'Аудит стоит $299 разово. Если вы подключаете абонемент в течение 14 дней, сумма засчитывается в первый месяц. Перед этим можно бесплатно проверить сайт за 60 секунд или получить мини-аудит.', links: [['SEO/GEO-аудит сайта', L('site-audit')], ['SEO в Бишкеке', L('seo-bishkek')], ['Бесплатная проверка сайта', L('scan')]] }
        ]
      },
      en: {
        title: 'How Much Does an SEO Audit Cost in Bishkek: Prices and Scope', desc: 'How much an SEO audit costs in Bishkek in 2026: what drives the price, what an audit should include and what to watch for. Our audit is $299.',
        crumb: 'SEO audit cost in Bishkek', eyebrow: 'Guide · prices', h1: 'How much does an SEO audit cost in Bishkek',
        lead: 'In short: our SEO/GEO audit costs $299 one-time. According to the public profile of one Bishkek agency in the Sortlist directory in November 2026, audits start from about $365 and ongoing work from about $200 a month. The exact price depends on the size of the site and the scope of work.',
        sections: [
          { h2: 'What drives the price', ul: ['Site size: how many pages must be studied', 'Technology: a regular site, a site builder or a JavaScript app', 'Depth: technical problems only, or also content, links and competitors', 'Languages: Russian, Kyrgyz, English', 'Timing: urgent work costs more'] },
          { h2: 'What an audit should include', ul: ['A review of crawling and indexing', 'An analysis of structured data', 'A check of robots.txt and AI-crawler access', 'Google positions for key searches', 'A prioritised fix list that explains how to fix each problem'] },
          { h2: 'Warning signs', ul: ['A promise of a guaranteed top position', 'The same automatic report with no manual analysis', 'A list of problems with no priorities and no explanation of how to fix them', 'No clear scope or timeline'] },
          { h2: 'What it costs with us', p: 'The audit costs $299 one-time. If you start a retainer within 14 days, the fee is credited to your first month. Before that you can check your site free in 60 seconds or get a mini-audit.', links: [['SEO/GEO website audit', L('site-audit')], ['SEO in Bishkek', L('seo-bishkek')], ['Free website check', L('scan')]] }
        ]
      }
    },
    'guides/seo-small-business-kyrgyzstan': {
      kind: 'guide', price: null, related: ['seo-bishkek', 'scan', 'site-audit'],
      ru: {
        title: 'SEO для малого бизнеса в Кыргызстане: с чего начать', desc: 'SEO для малого бизнеса в Кыргызстане: с чего начать, что сделать самим и когда нужен специалист. Google и Яндекс, русский и кыргызский, карточка на картах.',
        crumb: 'SEO для малого бизнеса', eyebrow: 'Гайд · малый бизнес', h1: 'SEO для малого бизнеса в Кыргызстане: с чего начать',
        lead: 'Малому бизнесу не нужно сразу платить за продвижение. Начните с четырёх шагов, которые можно сделать самому за пару недель: проверить сайт, подтвердить его в поисковых системах, завести карточку на карте и написать страницы под реальные вопросы клиентов. Специалист нужен, когда вы упёрлись в технические ограничения или нет времени.',
        sections: [
          { h2: 'Шаг 1. Проверьте сайт', p: 'Запустите бесплатную проверку и исправьте критичные пункты: закрытые от индексации страницы, отсутствие title и описания, недоступный sitemap.' },
          { h2: 'Шаг 2. Подтвердите сайт в поисковых системах', p: 'Добавьте сайт в Google Search Console, Bing Webmaster Tools и Яндекс Вебмастер, отправьте sitemap и запросите индексацию главных страниц. Многие клиенты в Кыргызстане пользуются и Google, и Яндексом.' },
          { h2: 'Шаг 3. Заведите карточку на карте', p: 'Создайте Google Business Profile и проверьте карточки в картах, которыми пользуются ваши клиенты. Название, адрес и телефон должны совпадать везде. Попросите довольных клиентов оставить честные отзывы.' },
          { h2: 'Шаг 4. Напишите страницы под вопросы клиентов', p: 'Выпишите вопросы, которые клиенты задают вам по телефону и в WhatsApp, и сделайте по одной странице на вопрос: ответ в начале, затем детали. Если клиенты ищут на русском и кыргызском, сделайте отдельные страницы для каждого языка.' },
          { h2: 'Чего не стоит делать', ul: ['Покупать ссылки и «пакеты продвижения» с гарантией позиций', 'Копировать тексты с чужих сайтов', 'Делать несколько страниц под один и тот же вопрос'] },
          { h2: 'Когда нужен специалист', p: 'Если сайт не индексируется, если вы не можете исправить технические ошибки сами или хотите регулярный мониторинг и отчёты, начните с аудита или мини-аудита.', links: [['SEO в Бишкеке', L('seo-bishkek')], ['Бесплатная проверка сайта', L('scan')], ['SEO/GEO-аудит сайта', L('site-audit')]] }
        ]
      },
      en: {
        title: 'SEO for Small Business in Kyrgyzstan: Where to Start', desc: 'SEO for small business in Kyrgyzstan: where to start, what to do yourself and when to hire a specialist. Google and Yandex, Russian and Kyrgyz, map listings.',
        crumb: 'SEO for small business', eyebrow: 'Guide · small business', h1: 'SEO for small business in Kyrgyzstan: where to start',
        lead: 'A small business does not need to pay for promotion right away. Start with four steps you can do yourself in a couple of weeks: check your site, verify it with search engines, set up a map listing and write pages around real customer questions. You need a specialist when you hit technical limits or have no time.',
        sections: [
          { h2: 'Step 1. Check your site', p: 'Run the free check and fix the critical items: pages blocked from indexing, missing titles and descriptions, an unreachable sitemap.' },
          { h2: 'Step 2. Verify your site with search engines', p: 'Add the site to Google Search Console, Bing Webmaster Tools and Yandex Webmaster, submit the sitemap and request indexing of your main pages. Many customers in Kyrgyzstan use both Google and Yandex.' },
          { h2: 'Step 3. Set up a map listing', p: 'Create a Google Business Profile and check the listings on the maps your customers use. Name, address and phone number must match everywhere. Ask satisfied customers for honest reviews.' },
          { h2: 'Step 4. Write pages around customer questions', p: 'List the questions customers ask you by phone and on WhatsApp and make one page per question: the answer first, then detail. If customers search in Russian and Kyrgyz, make separate pages for each language.' },
          { h2: 'What not to do', ul: ['Buy links or "promotion packages" with guaranteed positions', 'Copy text from other sites', 'Make several pages for the same question'] },
          { h2: 'When you need a specialist', p: 'If your site is not indexed, you cannot fix the technical errors yourself or you want regular monitoring and reports, start with an audit or a mini-audit.', links: [['SEO in Bishkek', L('seo-bishkek')], ['Free website check', L('scan')], ['SEO/GEO website audit', L('site-audit')]] }
        ]
      }
    }
  },

  tools: (() => {
    const mk = (slug, checks, ru, en) => ({ slug: 'tools/' + slug, kind: 'tool', price: { price: '0', name: 'Free ' + slug }, checks, related: ['scan', 'site-audit', 'tools'], ru, en });
    const ui = {
      ru: (h2, sub, button) => ({ h2, sub, placeholder: 'example.com', button: button || 'Проверить', loading: 'Проверяем...', cta: 'Полная проверка сайта: 13 пунктов' }),
      en: (h2, sub, button) => ({ h2, sub, placeholder: 'example.com', button: button || 'Check', loading: 'Checking...', cta: 'Full website check: 13 items' })
    };
    return [
      mk('ai-crawler-checker', ['ai_crawlers', 'robots'],
        { title: 'Проверка доступа ИИ-краулеров к сайту: GPTBot, ClaudeBot', desc: 'Бесплатно проверьте, не блокирует ли ваш сайт GPTBot, ClaudeBot, OAI-SearchBot и другие ИИ-краулеры. Результат за минуту, без регистрации.', crumb: 'Проверка ИИ-краулеров', eyebrow: 'Бесплатный инструмент', h1: 'Проверка доступа ИИ-краулеров к сайту',
          lead: 'Введите адрес сайта: инструмент прочитает ваш robots.txt и покажет, закрыт ли доступ для GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Google-Extended, PerplexityBot и anthropic-ai. Если краулер заблокирован, соответствующий ассистент не сможет прочитать ваш сайт.',
          scanUi: ui.ru('Проверить доступ ИИ-краулеров', 'Введите адрес сайта, например example.com.'),
          sections: [
            { h2: 'Что проверяет инструмент', p: 'Он читает файл robots.txt на вашем домене и ищет правило Disallow: / для каждого из семи ИИ-краулеров. Защитные настройки хостинга, например в Cloudflare, инструмент не видит: они могут блокировать ботов, даже если robots.txt открыт.' },
            { h2: 'Как открыть доступ', p: 'Если нужный краулер заблокирован, уберите правило Disallow: / для него или добавьте явное разрешение в robots.txt:', code: 'User-agent: GPTBot\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nSitemap: https://example.com/sitemap.xml' },
            { h2: 'Нужно ли открывать доступ всем', p: 'Если вы хотите, чтобы ассистенты упоминали ваш бизнес, не блокируйте их. Если не хотите, чтобы содержимое использовалось ассистентами, можно закрыть отдельные краулеры, но тогда шансы на упоминание снижаются. Назначение каждого краулера описано в документации его владельца: проверяйте актуальные названия там.', links: [['Как проверить сайт на GEO', 'slug:guides/check-site-geo'], ['GEO: как попасть в ответы ChatGPT', 'slug:geo-chatgpt']] }
          ],
          faq: [['Если robots.txt открыт, значит ИИ видит мой сайт?', 'Не обязательно. Защитные настройки хостинга, CDN или фаервола могут блокировать ботов отдельно от robots.txt. Проверьте и их.'], ['Что будет, если файла robots.txt нет?', 'Краулерам разрешено читать сайт по умолчанию, но файл полезен: в нём указывают адрес sitemap.'], ['Какие краулеры проверяет инструмент?', 'GPTBot, ChatGPT-User, OAI-SearchBot, Google-Extended, PerplexityBot, ClaudeBot и anthropic-ai.']] },
        { title: 'AI Crawler Access Checker: GPTBot, ClaudeBot and more', desc: 'Free check of whether your site blocks GPTBot, ClaudeBot, OAI-SearchBot and other AI crawlers. Shows each crawler as allowed or blocked. Result in a minute.', crumb: 'AI crawler checker', eyebrow: 'Free tool', h1: 'AI crawler access checker',
          lead: 'Enter your website address: the tool reads your robots.txt and shows whether access is blocked for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Google-Extended, PerplexityBot and anthropic-ai. If a crawler is blocked, the matching assistant cannot read your site.',
          scanUi: ui.en('Check AI crawler access', 'Enter the website address, for example example.com.'),
          sections: [
            { h2: 'What the tool checks', p: 'It reads the robots.txt file on your domain and looks for a Disallow: / rule for each of the seven AI crawlers. It cannot see your hosting\'s security settings, for example in Cloudflare: those can block bots even when robots.txt is open.' },
            { h2: 'How to open access', p: 'If a crawler you want is blocked, remove its Disallow: / rule or add an explicit permission to robots.txt:', code: 'User-agent: GPTBot\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nSitemap: https://example.com/sitemap.xml' },
            { h2: 'Should you open access to everyone', p: 'If you want assistants to mention your business, do not block them. If you do not want your content used by assistants you can block individual crawlers, but your chances of being mentioned drop. Each crawler\'s purpose is described in its owner\'s documentation: check the current names there.', links: [['How to check a site for GEO', 'slug:guides/check-site-geo'], ['GEO: how to get into ChatGPT answers', 'slug:geo-chatgpt']] }
          ],
          faq: [['If robots.txt is open, does AI see my site?', 'Not necessarily. Security settings of your host, CDN or firewall can block bots separately from robots.txt. Check those too.'], ['What if there is no robots.txt file?', 'Crawlers are allowed to read the site by default, but the file is useful: it is where you declare the sitemap address.'], ['Which crawlers does the tool check?', 'GPTBot, ChatGPT-User, OAI-SearchBot, Google-Extended, PerplexityBot, ClaudeBot and anthropic-ai.']] }),
      mk('robots-txt-checker', ['robots', 'ai_crawlers'],
        { title: 'Проверка robots.txt онлайн: есть ли файл и что он закрывает', desc: 'Бесплатная проверка robots.txt: есть ли файл на сайте, указан ли в нём sitemap и не закрыты ли ИИ-краулеры. Результат за минуту, без регистрации.', crumb: 'Проверка robots.txt', eyebrow: 'Бесплатный инструмент', h1: 'Проверка robots.txt онлайн',
          lead: 'Файл robots.txt подсказывает поисковым роботам, что можно читать на сайте. Введите адрес сайта, и инструмент проверит, что файл существует, указан ли в нём sitemap и не закрыт ли доступ для ИИ-краулеров.',
          scanUi: ui.ru('Проверить robots.txt', 'Введите адрес сайта, например example.com.'),
          sections: [
            { h2: 'Типичные ошибки', ul: ['Disallow: / для всех роботов: сайт закрыт целиком', 'Закрыты папки со стилями и скриптами, нужные для отображения страниц', 'Нет строки Sitemap с адресом карты сайта', 'Файл отдаёт ошибку 404 или перенаправление', 'Закрыты ИИ-краулеры без решения об этом'] },
            { h2: 'Пример правильного файла', code: 'User-agent: *\nAllow: /\n\nSitemap: https://example.com/sitemap.xml' },
            { h2: 'Важно знать', p: 'robots.txt управляет сканированием, но не гарантирует, что страница не попадёт в индекс: адрес, на который ведут ссылки, может появиться в результатах без описания. Чтобы закрыть страницу от индексации, используйте тег noindex.', links: [['Проверка доступа ИИ-краулеров', 'slug:tools/ai-crawler-checker'], ['Проверка noindex и canonical', 'slug:tools/noindex-checker']] }
          ],
          faq: [['Где лежит robots.txt?', 'В корне сайта: адрес вида https://example.com/robots.txt.'], ['Закрывает ли robots.txt страницу от Google?', 'Он запрещает сканирование, но не всегда исключает адрес из результатов. Для исключения из индекса используйте noindex.'], ['Нужен ли robots.txt маленькому сайту?', 'Не обязателен, но полезен: в нём указывают sitemap и при необходимости закрывают служебные разделы.']] },
        { title: 'robots.txt Checker Online: Is the File There and What It Blocks', desc: 'Free robots.txt check: whether the file exists, whether it declares a sitemap and whether AI crawlers are blocked. Result in a minute, no sign-up.', crumb: 'robots.txt checker', eyebrow: 'Free tool', h1: 'robots.txt checker online',
          lead: 'The robots.txt file tells search robots what they may read on your site. Enter your website address and the tool checks that the file exists, whether it declares a sitemap and whether AI crawlers are blocked.',
          scanUi: ui.en('Check robots.txt', 'Enter the website address, for example example.com.'),
          sections: [
            { h2: 'Common mistakes', ul: ['Disallow: / for all robots: the whole site is closed', 'Folders with styles and scripts needed to display pages are blocked', 'No Sitemap line with the address of the sitemap', 'The file returns a 404 or a redirect', 'AI crawlers are blocked without a decision to do so'] },
            { h2: 'An example of a correct file', code: 'User-agent: *\nAllow: /\n\nSitemap: https://example.com/sitemap.xml' },
            { h2: 'Good to know', p: 'robots.txt controls crawling, but it does not guarantee that a page stays out of the index: an address that other pages link to can appear in results without a description. To keep a page out of the index, use the noindex tag.', links: [['AI crawler access checker', 'slug:tools/ai-crawler-checker'], ['noindex and canonical checker', 'slug:tools/noindex-checker']] }
          ],
          faq: [['Where is robots.txt located?', 'At the root of the site: an address like https://example.com/robots.txt.'], ['Does robots.txt hide a page from Google?', 'It forbids crawling, but does not always remove the address from results. To remove a page from the index, use noindex.'], ['Does a small site need robots.txt?', 'It is not required but useful: it is where you declare the sitemap and, if needed, close service sections.']] }),
      mk('sitemap-checker', ['sitemap', 'robots'],
        { title: 'Проверка sitemap.xml онлайн: найден ли файл и сколько в нём URL', desc: 'Бесплатная проверка sitemap.xml: найден ли файл, указан ли он в robots.txt и сколько адресов в нём. Результат за минуту, без регистрации.', crumb: 'Проверка sitemap.xml', eyebrow: 'Бесплатный инструмент', h1: 'Проверка sitemap.xml онлайн',
          lead: 'Карта сайта помогает поисковым системам быстрее находить страницы. Введите адрес сайта: инструмент найдёт sitemap.xml, покажет число адресов в нём и проверит, указан ли он в robots.txt.',
          scanUi: ui.ru('Проверить sitemap.xml', 'Введите адрес сайта, например example.com.'),
          sections: [
            { h2: 'Что должно быть в sitemap', ul: ['Только адреса, которые отдают код 200 и разрешены к индексации', 'Один адрес для каждой страницы, с тем же протоколом и доменом, что указаны в canonical', 'Не больше 50 000 адресов и 50 МБ в одном файле: для больших сайтов делают несколько файлов', 'Для страниц на нескольких языках — метки hreflang'] },
            { h2: 'Чего в нём быть не должно', ul: ['Страниц с редиректом или ошибкой 404', 'Страниц с тегом noindex', 'Дублей одной и той же страницы'] },
            { h2: 'Как отправить sitemap', p: 'Добавьте адрес в Google Search Console (раздел «Sitemaps») и в Bing Webmaster Tools, а также укажите его строкой Sitemap в robots.txt.', links: [['Проверка robots.txt', 'slug:tools/robots-txt-checker'], ['Почему сайт не индексируется', 'slug:guides/site-not-indexed']] }
          ],
          faq: [['Где лежит sitemap?', 'Чаще всего по адресу /sitemap.xml в корне сайта. Если он в другом месте, укажите путь строкой Sitemap в robots.txt.'], ['Нужен ли sitemap маленькому сайту?', 'Для сайта из нескольких страниц не обязателен, но помогает поисковикам быстрее найти новые страницы.'], ['Гарантирует ли sitemap индексацию?', 'Нет. Он помогает найти страницы, но решение об индексации принимает поисковая система.']] },
        { title: 'Sitemap.xml Checker Online: Is It Found and How Many URLs', desc: 'Free sitemap.xml check: whether the file is found, whether it is declared in robots.txt and how many URLs it holds. Result in a minute, no sign-up.', crumb: 'Sitemap checker', eyebrow: 'Free tool', h1: 'Sitemap.xml checker online',
          lead: 'A sitemap helps search engines find your pages faster. Enter your website address: the tool finds sitemap.xml, shows how many URLs it holds and checks whether it is declared in robots.txt.',
          scanUi: ui.en('Check sitemap.xml', 'Enter the website address, for example example.com.'),
          sections: [
            { h2: 'What belongs in a sitemap', ul: ['Only addresses that return 200 and are allowed to be indexed', 'One address per page, with the same protocol and domain as in the canonical tag', 'No more than 50,000 addresses and 50 MB in one file: large sites use several files', 'For pages in several languages, hreflang annotations'] },
            { h2: 'What should not be in it', ul: ['Pages that redirect or return 404', 'Pages with a noindex tag', 'Duplicates of the same page'] },
            { h2: 'How to submit a sitemap', p: 'Add the address in Google Search Console (the "Sitemaps" section) and in Bing Webmaster Tools, and declare it with a Sitemap line in robots.txt.', links: [['robots.txt checker', 'slug:tools/robots-txt-checker'], ['Why a site is not indexed', 'slug:guides/site-not-indexed']] }
          ],
          faq: [['Where is the sitemap located?', 'Most often at /sitemap.xml at the root of the site. If it is elsewhere, declare the path with a Sitemap line in robots.txt.'], ['Does a small site need a sitemap?', 'It is not required for a site of a few pages, but it helps search engines find new pages faster.'], ['Does a sitemap guarantee indexing?', 'No. It helps search engines find pages, but the search engine decides what to index.']] }),
      mk('structured-data-checker', ['structured_data'],
        { title: 'Проверка структурированных данных (JSON-LD) на сайте', desc: 'Бесплатно проверьте, есть ли на главной странице структурированные данные JSON-LD и какие типы разметки найдены. Результат за минуту, без регистрации.', crumb: 'Проверка JSON-LD', eyebrow: 'Бесплатный инструмент', h1: 'Проверка структурированных данных (JSON-LD)',
          lead: 'Структурированные данные в формате JSON-LD помогают Google и ИИ-ассистентам точно понимать, кто вы и что предлагаете. Введите адрес сайта: инструмент найдёт разметку на главной странице и покажет типы, которые в ней есть.',
          scanUi: ui.ru('Проверить JSON-LD', 'Введите адрес сайта, например example.com.'),
          sections: [
            { h2: 'Какая разметка нужна бизнесу', ul: ['Organization или LocalBusiness: название, адрес, контакты', 'Service или Product: что вы продаёте и по какой цене', 'FAQPage: только если вопросы и ответы видны на странице', 'Article для статей и BreadcrumbList для навигации'] },
            { h2: 'Главное правило', p: 'Разметка должна совпадать с тем, что видит посетитель. Не добавляйте в неё отзывы, цены или вопросы, которых нет на странице: это нарушает правила поисковых систем.' },
            { h2: 'Как проверить глубже', p: 'Инструмент показывает только типы разметки на главной странице. Корректность полей проверьте в тесте расширенных результатов Google (Rich Results Test) и в Schema Markup Validator.', links: [['Что проверяет сканер', 'slug:scan'], ['SEO/GEO-аудит сайта', 'slug:site-audit']] }
          ],
          faq: [['Что такое JSON-LD?', 'Это способ записать данные о странице в формате, понятном роботам, внутри тега script на странице.'], ['Даёт ли разметка более высокие позиции?', 'Не напрямую. Она помогает поисковикам и ассистентам понять страницу и может влиять на то, как она выглядит в результатах.'], ['Можно ли добавить FAQPage без видимых вопросов?', 'Нет. Разметка FAQPage должна соответствовать вопросам и ответам, которые видны на странице.']] },
        { title: 'Structured Data (JSON-LD) Checker for Your Website', desc: 'Free check of whether your home page has JSON-LD structured data and which markup types were found. Result in a minute, no sign-up.', crumb: 'JSON-LD checker', eyebrow: 'Free tool', h1: 'Structured data (JSON-LD) checker',
          lead: 'Structured data in JSON-LD format helps Google and AI assistants understand exactly who you are and what you offer. Enter your website address: the tool finds the markup on your home page and shows the types it contains.',
          scanUi: ui.en('Check JSON-LD', 'Enter the website address, for example example.com.'),
          sections: [
            { h2: 'What markup a business needs', ul: ['Organization or LocalBusiness: name, address, contacts', 'Service or Product: what you sell and at what price', 'FAQPage: only if the questions and answers are visible on the page', 'Article for articles and BreadcrumbList for navigation'] },
            { h2: 'The main rule', p: 'Markup must match what the visitor sees. Do not put reviews, prices or questions in it that are not on the page: that breaks search engine rules.' },
            { h2: 'How to check deeper', p: 'The tool only shows markup types on the home page. Check the fields in Google\'s Rich Results Test and the Schema Markup Validator.', links: [['What the scanner checks', 'slug:scan'], ['SEO/GEO website audit', 'slug:site-audit']] }
          ],
          faq: [['What is JSON-LD?', 'It is a way of writing data about a page in a format robots understand, inside a script tag on the page.'], ['Does markup give higher positions?', 'Not directly. It helps search engines and assistants understand the page and can affect how it looks in results.'], ['Can I add FAQPage without visible questions?', 'No. FAQPage markup must match the questions and answers visible on the page.']] }),
      mk('noindex-checker', ['noindex', 'canonical'],
        { title: 'Проверка noindex и canonical: закрыт ли сайт от индексации', desc: 'Бесплатно проверьте, не закрыта ли главная страница от индексации тегом noindex и указан ли canonical. Результат за минуту, без регистрации.', crumb: 'Проверка noindex', eyebrow: 'Бесплатный инструмент', h1: 'Проверка noindex и canonical',
          lead: 'Если на странице стоит noindex, в Google её не будет вообще. Введите адрес сайта: инструмент проверит тег meta robots, заголовок X-Robots-Tag и наличие тега canonical.',
          scanUi: ui.ru('Проверить noindex и canonical', 'Введите адрес сайта, например example.com.'),
          sections: [
            { h2: 'Откуда берётся noindex', ul: ['Тег meta robots со значением noindex в коде страницы', 'Заголовок X-Robots-Tag: noindex, который отдаёт сервер', 'Настройка CMS вроде «не индексировать сайт», которую забыли выключить после разработки', 'Тестовая копия сайта, случайно ставшая основной'] },
            { h2: 'Как исправить', ul: ['Удалите noindex из meta robots и из заголовков сервера', 'Выключите настройку «не индексировать» в панели CMS', 'После правки запросите индексацию в Search Console'] },
            { h2: 'Для чего canonical', p: 'Тег canonical указывает основной адрес страницы. Он помогает, когда одна страница доступна по нескольким адресам: поисковик не делит их вес между собой. Canonical должен вести на ту же страницу, а не на другую.', links: [['Почему сайт не индексируется', 'slug:guides/site-not-indexed'], ['Проверка robots.txt', 'slug:tools/robots-txt-checker']] }
          ],
          faq: [['Чем noindex отличается от robots.txt?', 'robots.txt запрещает сканирование, noindex запрещает показ страницы в результатах. Чтобы страница не попала в индекс, используйте noindex, а не robots.txt.'], ['Как быстро исчезнет noindex из результатов?', 'После того как вы уберёте тег, поисковикам нужно заново просканировать страницу: обычно это занимает от нескольких дней до пары недель.'], ['Нужен ли canonical каждой странице?', 'Желательно: пусть каждая страница указывает на себя, если нет другого основного адреса.']] },
        { title: 'noindex and Canonical Checker: Is Your Site Blocked?', desc: 'Free check of whether your home page is blocked from indexing by a noindex tag and whether a canonical is set. Result in a minute, no sign-up.', crumb: 'noindex checker', eyebrow: 'Free tool', h1: 'noindex and canonical checker',
          lead: 'If a page has noindex, it will not appear on Google at all. Enter your website address: the tool checks the meta robots tag, the X-Robots-Tag header and the presence of a canonical tag.',
          scanUi: ui.en('Check noindex and canonical', 'Enter the website address, for example example.com.'),
          sections: [
            { h2: 'Where noindex comes from', ul: ['A meta robots tag with noindex in the page code', 'An X-Robots-Tag: noindex header sent by the server', 'A CMS setting such as "discourage search engines" left on after development', 'A test copy of the site that accidentally became the main one'] },
            { h2: 'How to fix it', ul: ['Remove noindex from meta robots and from server headers', 'Turn off the "do not index" setting in the CMS panel', 'After the fix, request indexing in Search Console'] },
            { h2: 'What canonical is for', p: 'The canonical tag names the main address of a page. It helps when one page is reachable at several addresses: the search engine does not split their strength. The canonical should point to the same page, not to another one.', links: [['Why a site is not indexed', 'slug:guides/site-not-indexed'], ['robots.txt checker', 'slug:tools/robots-txt-checker']] }
          ],
          faq: [['How is noindex different from robots.txt?', 'robots.txt forbids crawling, noindex forbids showing the page in results. To keep a page out of the index, use noindex, not robots.txt.'], ['How fast does a page return after removing noindex?', 'After you remove the tag, search engines must crawl the page again: usually a few days to a couple of weeks.'], ['Does every page need a canonical?', 'Ideally yes: let each page point to itself unless there is a different main address.']] }),
      mk('title-description-checker', ['title', 'description', 'h1'],
        { title: 'Проверка title и meta description: длина и текст страницы', desc: 'Бесплатно проверьте title, meta description и заголовок H1 главной страницы: что в них написано, какой они длины и нет ли ошибок. Без регистрации.', crumb: 'Проверка title и description', eyebrow: 'Бесплатный инструмент', h1: 'Проверка title и meta description',
          lead: 'Title и описание — это то, что клиент видит в результатах поиска. Введите адрес сайта: инструмент покажет их текст и длину и проверит, есть ли на странице заголовок H1.',
          scanUi: ui.ru('Проверить title и description', 'Введите адрес сайта, например example.com.'),
          sections: [
            { h2: 'Ориентиры по длине', ul: ['Title: до 60 символов, чтобы поисковик не обрезал его в результатах', 'Description: примерно 150–160 символов', 'Заголовок H1: один на страницу, с главной темой страницы'] },
            { h2: 'Как писать', ul: ['У каждой страницы свои title и описание, без повторов', 'Главный запрос ставьте ближе к началу title', 'В описании коротко ответьте, что предлагаете и кому', 'Не набивайте ключевыми словами: пишите для человека'] },
            { h2: 'Важно знать', p: 'Длина — ориентир, а не жёсткое правило: Google обрезает текст по ширине в пикселях и иногда сам подставляет другой фрагмент вместо описания.', links: [['Что проверяет сканер', 'slug:scan'], ['SEO в Бишкеке', 'slug:seo-bishkek']] }
          ],
          faq: [['Сколько символов должно быть в title?', 'Ориентир — до 60 символов. Более длинный title поисковик может обрезать.'], ['Влияет ли description на позиции?', 'Напрямую нет, но хорошее описание повышает вероятность клика по результату.'], ['Нужен ли H1, если есть title?', 'Да: title виден в результатах поиска, H1 — на самой странице. Они могут совпадать по смыслу, но не обязаны быть одинаковыми.']] },
        { title: 'Title and Meta Description Checker: Length and Text', desc: 'Free check of your home page title, meta description and H1: what they say, how long they are and whether there are errors. No sign-up.', crumb: 'Title and description checker', eyebrow: 'Free tool', h1: 'Title and meta description checker',
          lead: 'The title and description are what a customer sees in search results. Enter your website address: the tool shows their text and length and checks whether the page has an H1 heading.',
          scanUi: ui.en('Check title and description', 'Enter the website address, for example example.com.'),
          sections: [
            { h2: 'Length guidelines', ul: ['Title: up to 60 characters so the search engine does not cut it off', 'Description: about 150–160 characters', 'H1 heading: one per page, with the main topic of the page'] },
            { h2: 'How to write them', ul: ['Every page has its own title and description, no repeats', 'Put the main query near the start of the title', 'In the description, say briefly what you offer and to whom', 'Do not stuff keywords: write for a person'] },
            { h2: 'Good to know', p: 'Length is a guideline, not a hard rule: Google cuts text by width in pixels and sometimes shows a different snippet instead of the description.', links: [['What the scanner checks', 'slug:scan'], ['SEO in Bishkek', 'slug:seo-bishkek']] }
          ],
          faq: [['How many characters should a title have?', 'A guideline is up to 60 characters. A longer title may be cut off by the search engine.'], ['Does the description affect rankings?', 'Not directly, but a good description raises the chance of a click on the result.'], ['Do I need an H1 if I have a title?', 'Yes: the title shows in search results, the H1 on the page itself. They can match in meaning but need not be identical.']] })
    ];
  })(),

  toolsHub: {
    slug: 'tools', kind: 'hub', price: null, related: [],
    ru: {
      title: 'Бесплатные инструменты проверки сайта для SEO и GEO',
      desc: 'Бесплатные инструменты: проверка robots.txt, sitemap, noindex, title и описания, структурированных данных и доступа ИИ-краулеров. Результат за минуту.',
      crumb: 'Инструменты', eyebrow: 'Инструменты', h1: 'Бесплатные инструменты проверки сайта',
      lead: 'Отдельные проверки для конкретных проблем: введите адрес сайта и за минуту получите ответ на один вопрос. Если нужна полная картина, запустите общую проверку из 13 пунктов.',
      groups: [
        { h2: 'Доступ для роботов', p: 'Видят ли сайт поисковики и ИИ-ассистенты.', items: ['tools/ai-crawler-checker', 'tools/robots-txt-checker', 'tools/sitemap-checker'] },
        { h2: 'Индексация и страницы', p: 'Попадёт ли страница в поиск и как она выглядит в результатах.', items: ['tools/noindex-checker', 'tools/title-description-checker', 'tools/structured-data-checker'] },
        { h2: 'Полная проверка', p: 'Все 13 пунктов сразу, с оценкой от 0 до 100.', items: ['scan', 'site-audit'] }
      ]
    },
    en: {
      title: 'Free Website Check Tools for SEO and GEO — GetForce',
      desc: 'Free tools: check robots.txt, sitemap, noindex, title and description, structured data and AI-crawler access. Result in a minute, no sign-up.',
      crumb: 'Tools', eyebrow: 'Tools', h1: 'Free website check tools',
      lead: 'Separate checks for specific problems: enter your website address and get an answer to one question in a minute. If you want the full picture, run the general check of 13 items.',
      groups: [
        { h2: 'Access for robots', p: 'Whether search engines and AI assistants can see the site.', items: ['tools/ai-crawler-checker', 'tools/robots-txt-checker', 'tools/sitemap-checker'] },
        { h2: 'Indexing and pages', p: 'Whether a page can reach search and how it looks in results.', items: ['tools/noindex-checker', 'tools/title-description-checker', 'tools/structured-data-checker'] },
        { h2: 'Full check', p: 'All 13 items at once, with a score from 0 to 100.', items: ['scan', 'site-audit'] }
      ]
    }
  },

  course: {
    slug: 'course', kind: 'course', price: null, related: ['scan', 'site-audit', 'guides', 'tools'],
    ru: {
      title: 'Курс по SEO, AEO и GEO: Google, карты и ИИ-поиск — GetForce',
      desc: 'Практический курс по SEO, AEO и GEO: 49 уроков от технической настройки до Google Карт, ссылок и видимости в ChatGPT. Программа, формат и запись в WhatsApp.',
      crumb: 'Курс по SEO, AEO и GEO', eyebrow: 'Курс', h1: 'Курс по SEO, AEO и GEO: как вас находят в Google и ИИ-поиске',
      lead: 'Практический курс для тех, кто хочет сам продвигать сайт или продавать эту услугу: 9 модулей и 49 коротких уроков по методу, который мы применяем на своих проектах. От технической настройки и вопросов клиентов до Google Карт, ссылок и того, чтобы ChatGPT и другие ИИ-ассистенты называли вашу компанию. Цену и ближайшие даты сообщим в WhatsApp.',
      cta: { label: 'Узнать цену и даты в WhatsApp', wa: 'Здравствуйте! Хочу узнать про курс по SEO, AEO и GEO: цену и ближайшие даты.' },
      final: { h: 'Хотите научиться делать это сами?', p: 'Напишите нам в WhatsApp: расскажем про программу, формат, ближайшие даты и стоимость.', btn: 'Написать в WhatsApp' },
      glance: [['Для кого', 'Владельцы бизнеса и сайтов, маркетологи, фрилансеры и небольшие агентства'], ['Программа', '9 модулей · 49 уроков'], ['Темы', 'SEO, AEO (ответы ИИ), GEO, локальный поиск, ссылки, отчёты'], ['Преподаватель', 'Сейитбек Усманов'], ['Цена и даты', 'Сообщим в WhatsApp'], ['Чего не обещаем', 'Гарантированных позиций или дохода']],
      sections: [
        { h2: 'Чему вы научитесь', ul: ['Находить и исправлять технические причины, из-за которых сайт плохо виден в поиске', 'Составлять карту вопросов клиентов и писать страницы в формате «ответ сначала»', 'Настраивать Google Search Console, Bing, Яндекс Вебмастер и Google Analytics', 'Работать с Google Картами и локальным поиском', 'Получать честные упоминания и ссылки с других сайтов', 'Проверять, называют ли вашу компанию ChatGPT и другие ассистенты, и улучшать это', 'Готовить для клиента отчёт простым языком'] },
        { h2: 'Для кого этот курс', ul: ['Владельцам бизнеса и сайтов, которые хотят понимать, что происходит с поиском, и делать основное сами', 'Маркетологам и специалистам по SEO, которые хотят добавить GEO и AEO', 'Фрилансерам и небольшим агентствам, которые продают SEO-услуги и ищут повторяемый метод'], note: 'Для практики нужен сайт, с которым можно работать: ваш собственный или клиента.' },
        { h2: 'Программа', modulesIntro: 'Девять модулей, 49 уроков. Каждый урок короткий: цель, шаги, что делать и чего избегать, критерий готовности.', modules: [
          ['1. Основы: термины и метод', ['Как пользоваться курсом', 'Метод в восьми правилах', '15 главных терминов SEO', 'Восемь фаз на одной странице', 'Фаза 7: авторитет', 'Правила принятия решений']],
          ['2. Старт: знакомство с клиентом и исходные замеры', ['Вопросы для знакомства с клиентом', 'Какие доступы запросить', 'Исходные замеры: на какой странице Google вы сейчас']],
          ['3. Вопросы клиентов и страницы', ['Карта вопросов', 'Страницы по городам, хабы и согласование', 'Устройство страницы', 'Правила письма', 'Структурированные данные', 'Чек-лист перед публикацией']],
          ['4. Технический запуск и аналитика', ['Адреса и sitemap', 'Сообщаем поисковым системам', 'Настройка Google Analytics', 'Скорость и сигналы контента', 'Доверие и проверка перед запуском']],
          ['5. Автоматизация и еженедельная работа', ['Набор инструментов', 'Автоматические проверки через GitHub и Google', 'Настройка и безопасность', 'Еженедельный ритм', 'От находок к действиям', 'Анализ Google Analytics: три вывода']],
          ['6. Google Карты и локальный поиск', ['Как работает ранжирование в Google Картах', 'Заявить права, подтвердить и заполнить профиль', 'Отзывы и известность', 'Сайт и каталоги', 'Измерения, поддержка и безопасность']],
          ['7. Авторитет: упоминания на других сайтах', ['Лучшие способы улучшить SEO, по порядку', 'Что такое хорошая ссылка', 'Кто уже знает ваш бизнес', 'Как просить партнёров и клиентов', 'Контент и PR, которые приносят ссылки', 'Измерения и безопасность']],
          ['8. GEO и AEO: видимость в ИИ-ассистентах', ['Как строятся ответы ИИ: расщепление запроса и три сигнала', 'Как попросить Claude проверить и улучшить сайт', 'Второе мнение от ChatGPT, Grok и DeepSeek', 'Сайт нельзя «отправить» ИИ-ассистенту', 'Составляем запросы для проверки', 'YouTube для поиска']],
          ['9. Практика: отчёты, особые ниши, кейс', ['Правила для регулируемых ниш', 'Процесс, деньги, данные и тревожные признаки', 'Ежемесячный отчёт', 'План воркшопа', 'Упражнения и частые ошибки', 'Кейс: Legal Fee Audit']]
        ] },
        { h2: 'Что вы получите', ul: ['49 коротких уроков по единому формату: цель, шаги, чек-лист', 'Шаблоны и таблицы: карта вопросов, исходные замеры, ежемесячный отчёт', 'Метод, который мы применили на собственном сайте getforce.org и в кейсе Legal Fee Audit'], links: [['Как мы исправили SEO собственного сайта', 'slug:case-study'], ['Бесплатная проверка сайта', 'slug:scan']] },
        { h2: 'Преподаватель', p: 'Курс ведёт Сейитбек Усманов, основатель GetForce. Здесь программа основана на реальной работе: мы сначала проверили метод на своём сайте и на проекте Legal Fee Audit.', links: [['О преподавателе на getforce.org', 'https://getforce.org/instructor/seyitbek-usmanov']] }
      ],
      faq: [['Нужен ли опыт в SEO?', 'Нет. Курс начинается с основных терминов и метода. Для практики нужен сайт, с которым можно работать: ваш собственный или клиента.'], ['Сколько стоит курс и когда старт?', 'Цену, формат и ближайшие даты мы сообщаем в WhatsApp: напишите нам, и мы ответим.'], ['Гарантируете ли вы позиции в Google или доход?', 'Нет. Никто не может гарантировать позиции или упоминания в ответах ИИ. Курс учит методу, измерениям и честной работе.'], ['Чем курс отличается от ваших услуг?', 'В услугах мы делаем работу за вас: аудит, внедрение, абонемент. В курсе вы учитесь делать это сами.'], ['Что такое AEO и GEO?', 'AEO и GEO — работа над тем, чтобы ИИ-ассистенты, такие как ChatGPT, Claude, Gemini и Google AI Overviews, находили, понимали и упоминали ваш бизнес. На курсе этому посвящён отдельный модуль.']]
    },
    en: {
      title: 'SEO, AEO and GEO Course: Google, Maps and AI Search — GetForce',
      desc: 'A practical SEO, AEO and GEO course: 49 lessons from technical setup to Google Maps, links and visibility in ChatGPT. Programme, format and sign-up on WhatsApp.',
      crumb: 'SEO, AEO and GEO course', eyebrow: 'Course', h1: 'SEO, AEO and GEO course: get found on Google and in AI search',
      lead: 'A practical course for people who want to promote a website themselves or sell this service: 9 modules and 49 short lessons on the method we apply on our own projects. From technical setup and customer questions to Google Maps, links and getting ChatGPT and other AI assistants to name your company. We share the price and the next dates on WhatsApp.',
      cta: { label: 'Ask for price and dates on WhatsApp', wa: 'Hello! I would like to know about the SEO, AEO and GEO course: the price and the next dates.' },
      final: { h: 'Want to learn to do this yourself?', p: 'Message us on WhatsApp: we will tell you about the programme, format, next dates and price.', btn: 'Message us on WhatsApp' },
      glance: [['Who it is for', 'Business and site owners, marketers, freelancers and small agencies'], ['Programme', '9 modules · 49 lessons'], ['Topics', 'SEO, AEO (AI answers), GEO, local search, links, reports'], ['Instructor', 'Seyitbek Usmanov'], ['Price and dates', 'Shared on WhatsApp'], ['What we do not promise', 'Guaranteed rankings or income']],
      sections: [
        { h2: 'What you will learn', ul: ['Find and fix the technical reasons a site is poorly visible in search', 'Build a map of customer questions and write pages in an answer-first format', 'Set up Google Search Console, Bing, Yandex Webmaster and Google Analytics', 'Work with Google Maps and local search', 'Earn honest mentions and links from other sites', 'Check whether ChatGPT and other assistants name your company, and improve it', 'Prepare a plain-language report for a client'] },
        { h2: 'Who this course is for', ul: ['Business and site owners who want to understand what happens with search and do the basics themselves', 'Marketers and SEO specialists who want to add GEO and AEO', 'Freelancers and small agencies that sell SEO and want a repeatable method'], note: 'For practice you need a site to work on: your own or a client\'s.' },
        { h2: 'Programme', modulesIntro: 'Nine modules, 49 lessons. Each lesson is short: a goal, steps, what to do and what to avoid, and a done-when check.', modules: [
          ['1. Foundations: terms and method', ['How to use the playbook', 'The method in eight rules', '15 essential SEO terms', 'The eight phases at a glance', 'Phase 7. Authority', 'Decision rules']],
          ['2. Start: client intake and baseline', ['Intake questions', 'Access to request', 'Benchmark the starting position']],
          ['3. Customer questions and pages', ['Build the question map', 'Location pages, hubs and approval', 'Page anatomy', 'Writing rules', 'Structured data', 'Pre-publish checklist']],
          ['4. Technical launch and analytics', ['Addresses and sitemap', 'Tell the search engines', 'Set up Google Analytics', 'Speed and content signals', 'Trust and launch test']],
          ['5. Automation and weekly operations', ['The toolkit', 'Automate the weekly checks with GitHub and Google', 'Set it up and stay safe', 'The weekly routine', 'Findings to actions', 'Analyze Google Analytics: three takeaways']],
          ['6. Google Maps and local search', ['How Google Maps ranking works', 'Claim, verify and fill the profile', 'Reviews and prominence', 'Your website and listings elsewhere', 'Measure, maintain and stay safe']],
          ['7. Authority: getting other sites to reference you', ['The best ways to improve SEO, in order', 'What a good reference is', 'Map who already knows the business', 'Ask partners and customers', 'Content and PR that earn references', 'Measure references and stay safe']],
          ['8. GEO and AEO: visibility in AI assistants', ['How AI answers are built: fan-out and three signals', 'Ask Claude to audit and improve the site', 'Get a second opinion from ChatGPT, Grok and DeepSeek', 'You cannot submit a site to an AI assistant', 'Write the prompts to test', 'YouTube for search']],
          ['9. Practice: reports, regulated fields, case study', ['Rules for regulated fields', 'Process, money, data and red flags', 'The monthly report', 'Workshop plan', 'Exercises and common mistakes', 'Case study: Legal Fee Audit']]
        ] },
        { h2: 'What you get', ul: ['49 short lessons in one format: goal, steps, checklist', 'Templates and tables: question map, baseline, monthly report', 'A method we applied on our own site getforce.org and in the Legal Fee Audit case'], links: [['How we fixed the SEO of our own site', 'slug:case-study'], ['Free website check', 'slug:scan']] },
        { h2: 'Instructor', p: 'The course is taught by Seyitbek Usmanov, founder of GetForce. The programme is based on real work: we tested the method first on our own site and on the Legal Fee Audit project.', links: [['About the instructor on getforce.org', 'https://getforce.org/instructor/seyitbek-usmanov']] }
      ],
      faq: [['Do I need SEO experience?', 'No. The course starts with the basic terms and the method. For practice you need a site to work on: your own or a client\'s.'], ['How much is the course and when does it start?', 'We share the price, format and next dates on WhatsApp: message us and we will answer.'], ['Do you guarantee Google rankings or income?', 'No. Nobody can guarantee rankings or mentions in AI answers. The course teaches a method, measurement and honest work.'], ['How is the course different from your services?', 'In the services we do the work for you: audit, implementation, retainer. In the course you learn to do it yourself.'], ['What are AEO and GEO?', 'AEO and GEO are the work of getting AI assistants such as ChatGPT, Claude, Gemini and Google AI Overviews to find, understand and mention your business. The course has a separate module on it.']]
    }
  },

  caseStudy: {
    slug: 'case-study', kind: 'case', price: null, related: ['scan', 'site-audit', 'seo-bishkek'],
    ru: {
      title: 'Как мы исправили SEO собственного сайта: кейс GetForce',
      desc: 'Кейс GetForce: что мы нашли и исправили на собственном сайте getforce.org — баг индексации Bing, дубли описаний, доступ ИИ-краулеров, разметка. Что известно сейчас.',
      crumb: 'Кейс GetForce', eyebrow: 'Кейс · getforce.org', h1: 'Как мы исправили SEO собственного сайта: кейс GetForce',
      lead: 'Прежде чем предлагать SEO и GEO клиентам, мы провели аудит собственного сайта getforce.org в ноябре 2026 года. Мы нашли несколько технических проблем, исправили их и подключили автоматический контроль. Ниже — что было, что мы сделали и что известно на сегодня. Мы не заявляем изменений позиций и трафика, которых не измеряли.',
      sections: [
        { h2: 'Что было до работ', ul: ['Одностраничное приложение отдавало title и canonical главной страницы на каждом маршруте, поэтому Bing видел 8 из 9 подстраниц как дубликаты главной и не индексировал их', 'Семь разных страниц имели одинаковое описание длиной 201 символ, и Bing пометил его как ошибку', 'На сайте не было структурированных данных', 'robots.txt не содержал явных разрешений для ИИ-краулеров'] },
        { h2: 'Что мы сделали', ul: ['Подготовили точный HTML для каждого маршрута (пререндеринг), чтобы у каждой страницы были свои title и canonical', 'Заменили семь одинаковых описаний на уникальные', 'Добавили разметку Organization, Course и FAQPage, соответствующую видимому содержимому', 'Явно разрешили GPTBot, ChatGPT-User, OAI-SearchBot, Google-Extended, PerplexityBot и ClaudeBot', 'Подтвердили владение сайтом в Google Search Console, Bing Webmaster Tools и Яндекс Вебмастере', 'Подключили автоматическую отправку sitemap и IndexNow для быстрых уведомлений Bing и Яндекс', 'Настроили Google Business Profile как сервис с зоной обслуживания'] },
        { h2: 'Что известно сейчас', p: 'На 28 ноября 2026 года наш автоматический сканер даёт getforce.org 91 балл из 100. Не пройдены две проверки: title главной страницы (82 символа) и её описание (201 символ) длиннее рекомендуемого. Мы публикуем это как есть: не всё исправлено до конца.' },
        { h2: 'Хронология', ul: ['Ноябрь 2026: аудит собственного сайта, исправление ошибок индексации, дублей и разметки', 'Ноябрь 2026: подтверждение сайта в трёх поисковых системах и подключение автоматической отправки страниц', 'Следующий шаг: фиксировать динамику индексации и позиций в Search Console и Bing Webmaster Tools'] },
        { h2: 'Чего мы не утверждаем', p: 'У нас пока недостаточно данных, чтобы говорить об изменении позиций или трафика после этих работ, поэтому мы такого не заявляем. Когда накопится статистика, мы добавим её на эту страницу с датой.' },
        { h2: 'Попробуйте сами', p: 'Те же проверки доступны бесплатно: запустите сканер на своём сайте и посмотрите, какие из этих проблем есть у вас.', links: [['Бесплатная проверка сайта', L('scan')], ['SEO/GEO-аудит сайта', L('site-audit')], ['SEO в Бишкеке', L('seo-bishkek')]] }
      ]
    },
    en: {
      title: 'How We Fixed the SEO of Our Own Site: A GetForce Case Study',
      desc: 'GetForce case study: what we found and fixed on our own site getforce.org: a Bing indexing bug, duplicate descriptions, AI-crawler access and markup.',
      crumb: 'GetForce case study', eyebrow: 'Case study · getforce.org', h1: 'How we fixed the SEO of our own site: a GetForce case study',
      lead: 'Before offering SEO and GEO to clients, we audited our own site, getforce.org, in November 2026. We found several technical problems, fixed them and set up automatic monitoring. Below is what was wrong, what we did and what we know today. We do not claim changes in rankings or traffic that we have not measured.',
      sections: [
        { h2: 'Before the work', ul: ['A single-page app served the home page\'s title and canonical on every route, so Bing saw 8 of 9 subpages as duplicates of the home page and did not index them', 'Seven different pages shared the same 201-character description, which Bing flagged as an error', 'The site had no structured data', 'robots.txt had no explicit permissions for AI crawlers'] },
        { h2: 'What we did', ul: ['Prepared exact HTML for every route (prerendering) so each page has its own title and canonical', 'Replaced the seven identical descriptions with unique ones', 'Added Organization, Course and FAQPage markup that matches the visible content', 'Explicitly allowed GPTBot, ChatGPT-User, OAI-SearchBot, Google-Extended, PerplexityBot and ClaudeBot', 'Verified ownership in Google Search Console, Bing Webmaster Tools and Yandex Webmaster', 'Set up automatic sitemap submission and IndexNow for quick Bing and Yandex notifications', 'Set up Google Business Profile as a service-area business'] },
        { h2: 'What we know now', p: 'As of 28 November 2026, our automatic scanner gives getforce.org 91 points out of 100. Two checks are not passed: the home page title (82 characters) and its description (201 characters) are longer than recommended. We publish this as it is: not everything is fixed yet.' },
        { h2: 'Timeline', ul: ['November 2026: audit of our own site, fixing indexing errors, duplicates and markup', 'November 2026: verification in three search engines and automatic page submission set up', 'Next step: record indexing and ranking trends in Search Console and Bing Webmaster Tools'] },
        { h2: 'What we do not claim', p: 'We do not yet have enough data to talk about changes in rankings or traffic after this work, so we do not claim any. When statistics accumulate, we will add them to this page with a date.' },
        { h2: 'Try it yourself', p: 'The same checks are available free: run the scanner on your site and see which of these problems you have.', links: [['Free website check', L('scan')], ['SEO/GEO website audit', L('site-audit')], ['SEO in Bishkek', L('seo-bishkek')]] }
      ]
    }
  }
};
