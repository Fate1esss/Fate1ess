(() => {
  'use strict';
  document.documentElement.lang = 'ru';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IMG = n => `img/${n}.webp`;
  const icon = (n, cls = 'i') => `<svg class="${cls}"><use href="#i-${n}"/></svg>`;
  const FREE_SHIP = 10000;
  const USD_RATE = 87.4;

  const ONE = 'Один размер';
  const CLOTH = ['XS', 'S', 'M', 'L', 'XL'];
  const PRODUCTS = [
    { id: 'khan-tengri', name: 'Пуховик «Хан-Тенгри»', type: 'Пуховик', cat: 'clothing', price: 14900, badge: 'new',
      spec: 'Пух 700 fill · до −25 °C',
      colors: [{ n: 'Чёрный', hex: '#1d1f25', img: 'p-puffer-black' }, { n: 'Зелёная арча', hex: '#1f7d50', img: 'p-puffer-green' }],
      sizes: CLOTH,
      desc: 'Стёганый пуховик для морозного Бишкека и зимних выходов в горы. Складывается в собственный карман и весит меньше литровой бутылки воды.',
      details: [['Ткань', 'Нейлон 20D с DWR-пропиткой'], ['Утеплитель', 'Гусиный пух 90/10, 700 fill'], ['Вес', '620 г, размер M'], ['Артикул', 'AR-FW26-01']] },
    { id: 'son-kul', name: 'Рюкзак «Сон-Куль 28L»', type: 'Походный рюкзак', cat: 'bags', price: 8400, badge: 'limited',
      spec: '28 л · нейлон 500D · до 15 кг',
      colors: [{ n: 'Жёлтый', hex: '#f2b620', img: 'p-backpack' }, { n: 'Чёрный', hex: '#262a2e', img: 'p-backpack-black' }, { n: 'Сигнальный', hex: '#f0612a', img: 'p-backpack-orange' }],
      sizes: [ONE],
      desc: 'Походный рюкзак с клапаном и боковыми стяжками для однодневок и коротких походов. Яркий цвет видно издалека на склоне, а в городе он поднимает настроение.',
      details: [['Объём', '28 л'], ['Ткань', 'Нейлон 500D, водоотталкивающий'], ['Вес', '1,1 кг'], ['Артикул', 'AR-FW26-11']] },
    { id: 'naryn', name: 'Шапка «Нарын»', type: 'Шапка', cat: 'acc', price: 2300, badge: 'new',
      spec: 'Меринос 100% · вафельная вязка',
      colors: [{ n: 'Олива', hex: '#6c6a3c', img: 'p-beanie' }, { n: 'Чёрный', hex: '#2b2c2d', img: 'p-beanie-black' }, { n: 'Сигнальный', hex: '#ee6a2c', img: 'p-beanie-orange' }],
      sizes: [ONE],
      desc: 'Тёплая шапка из мериноса с широким отворотом. Шерсть не колется, греет даже влажной и не впитывает запахи в многодневном походе.',
      details: [['Состав', 'Шерсть мериноса 100%'], ['Вязка', 'Вафельная, двойной отворот'], ['Уход', 'Ручная стирка при 30 °C'], ['Артикул', 'AR-FW26-31']] },
    { id: 'osh', name: 'Кеды «Ош»', type: 'Кеды', cat: 'clothing', price: 7900, badge: 'new',
      spec: 'Натуральная кожа · подошва EVA',
      colors: [{ n: 'Белый', hex: '#f1f1ee', img: 'p-sneakers' }],
      sizes: ['39', '40', '41', '42', '43', '44', '45'],
      desc: 'Минималистичные кожаные кеды на каждый день. Мягкая стелька с эффектом памяти и прошитая подошва, которая не отклеится через сезон.',
      details: [['Верх', 'Натуральная кожа'], ['Подошва', 'EVA и резина, прошита'], ['Стелька', 'Съёмная, пена с памятью'], ['Артикул', 'AR-FW26-05']] },
    { id: 'ala-archa', name: 'Бомбер «Ала-Арча»', type: 'Бомбер', cat: 'clothing', price: 11900, badge: 'new',
      spec: 'Шерсть и нейлон · утеплённый',
      colors: [{ n: 'Чёрный', hex: '#16181d', img: 'p-bomber' }],
      sizes: CLOTH,
      desc: 'Городской бомбер из плотной шерстяной смеси с нейлоновой подкладкой и трикотажными манжетами. Держит форму и не продувается.',
      details: [['Верх', 'Шерсть 60%, полиамид 40%'], ['Подкладка', 'Нейлон, утеплитель 80 г/м²'], ['Сезон', 'Осень и тёплая зима'], ['Артикул', 'AR-FW26-03']] },
    { id: 'karakol', name: 'Кепка «Каракол»', type: 'Кепка', cat: 'acc', price: 2900,
      spec: 'Хлопковый твил · регулируется',
      colors: [{ n: 'Бордо', hex: '#6d1630', img: 'p-cap' }, { n: 'Чёрный', hex: '#1d1d1f', img: 'p-cap-black' }],
      sizes: [ONE],
      desc: 'Шестиклинка из плотного хлопкового твила с изогнутым козырьком. Ремешок с металлической пряжкой подстраивается под любой обхват головы.',
      details: [['Состав', 'Хлопок 100%'], ['Обхват', 'Регулируется, 54–60 см'], ['Козырёк', 'Изогнутый'], ['Артикул', 'AR-FW26-33']] },
    { id: 'suusamyr', name: 'Флис «Суусамыр»', type: 'Флисовая куртка', cat: 'clothing', price: 4450, old: 8900,
      spec: 'Флис 300 г/м² · средний слой',
      colors: [{ n: 'Графит', hex: '#3b3d41', img: 'p-fleece-graphite' }, { n: 'Зелёный', hex: '#1e7a3b', img: 'p-fleece-green' }],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      desc: 'Плотный флис с высоким воротом. Носите его средним слоем под мембрану в горах или отдельно в городе весной и осенью.',
      details: [['Ткань', 'Флис 300 г/м², переработанный полиэстер'], ['Карманы', 'Два боковых на молнии'], ['Посадка', 'Свободная'], ['Артикул', 'AR-SS26-14']] },
    { id: 'issyk-kul', name: 'Бутылка «Иссык-Куль 1L»', type: 'Бутылка', cat: 'acc', price: 1900,
      spec: 'Тритан без BPA · 1 л',
      colors: [{ n: 'Ледяной', hex: '#a7c0d6', img: 'p-bottle' }],
      sizes: [ONE],
      desc: 'Ударопрочная бутылка с широким горлом и карабином на крышке. Выдерживает кипяток и мороз, а шкала на корпусе помогает следить за запасом воды на тропе.',
      details: [['Объём', '1 л'], ['Материал', 'Тритан без BPA'], ['Температура', 'От −20 до +100 °C'], ['Артикул', 'AR-FW26-41']] },
    { id: 'chon-kemin', name: 'Шорты «Чон-Кемин»', type: 'Шорты', cat: 'clothing', price: 4600,
      spec: 'Эластичный нейлон · сохнут за час',
      colors: [{ n: 'Чёрный', hex: '#1c1d22', img: 'p-shorts' }],
      sizes: ['S', 'M', 'L', 'XL'],
      desc: 'Лёгкие шорты для треккинга, бега и жаркого дня в городе. Эластичный пояс со шнурком и карман на молнии для ключей.',
      details: [['Ткань', 'Нейлон 88%, эластан 12%'], ['Длина', 'До колена'], ['Карманы', 'Два боковых и один на молнии'], ['Артикул', 'AR-SS26-07']] },
    { id: 'boom', name: 'Слинг «Боом»', type: 'Сумка-слинг', cat: 'bags', price: 3800,
      spec: '6 л · на груди или за спиной',
      colors: [{ n: 'Чёрный', hex: '#1f2124', img: 'p-sling' }],
      sizes: [ONE],
      desc: 'Компактный слинг на одну лямку. Помещаются телефон, кошелёк, ключи и сложенная ветровка. Лямку можно перестегнуть под левую или правую руку.',
      details: [['Объём', '6 л'], ['Ткань', 'Полиэстер 600D'], ['Карманы', 'Основной, передний и потайной'], ['Артикул', 'AR-FW26-12']] },
    { id: 'kochkor', name: 'Дафл «Кочкор 40L»', type: 'Дорожная сумка', cat: 'bags', price: 6900,
      spec: '40 л · водоотталкивающее дно',
      colors: [{ n: 'Тёмно-синий', hex: '#28304d', img: 'p-duffle' }],
      sizes: [ONE],
      desc: 'Сумка для спортзала и поездок на выходные. Плотное дно не промокает на мокром асфальте, а съёмный ремень позволяет нести её на плече.',
      details: [['Объём', '40 л'], ['Ткань', 'Полиэстер 600D, дно с покрытием'], ['Ремень', 'Съёмный, регулируемый'], ['Артикул', 'AR-SS26-21']] },
    { id: 'chatkal', name: 'Рюкзак «Чаткал 22L»', type: 'Городской рюкзак', cat: 'bags', price: 5920, old: 7400,
      spec: '22 л · отделение для ноутбука 16″',
      colors: [{ n: 'Чёрный', hex: '#26292c', img: 'p-daypack' }],
      sizes: [ONE],
      desc: 'Городской рюкзак с мягкой спинкой и отделением для ноутбука до 16 дюймов. Боковые сетчатые карманы держат бутылку и зонт.',
      details: [['Объём', '22 л'], ['Ноутбук', 'До 16″, отдельное отделение'], ['Вес', '0,8 кг'], ['Артикул', 'AR-SS26-18']] },
    { id: 'talas', name: 'Сумка «Талас»', type: 'Сумка через плечо', cat: 'bags', price: 3430, old: 4900,
      spec: 'Вощёный канвас · 9 л',
      colors: [{ n: 'Серый', hex: '#7c7f79', img: 'p-messenger' }],
      sizes: [ONE],
      desc: 'Сумка-почтальон из вощёного канваса. Со временем ткань красиво стареет и становится мягче. Внутри помещаются планшет и книга.',
      details: [['Объём', '9 л'], ['Ткань', 'Хлопковый канвас с восковой пропиткой'], ['Застёжка', 'Пряжки и магниты'], ['Артикул', 'AR-SS26-23']] },
    { id: 'pobeda', name: 'Часы «Победа»', type: 'Часы-альтиметр', cat: 'acc', price: 9900, badge: 'limited',
      spec: 'Альтиметр · барометр · компас',
      colors: [{ n: 'Олива', hex: '#5f5c45', img: 'p-watch' }],
      sizes: [ONE],
      desc: 'Часы для гор с альтиметром, барометром и компасом. Названы в честь пика Победы, высшей точки Тянь-Шаня (7 439 м).',
      details: [['Функции', 'Высота, давление, компас, секундомер'], ['Защита', 'Водонепроницаемость 10 атм'], ['Батарея', 'До 2 лет'], ['Артикул', 'AR-FW26-45']] }
  ];
  const TABS = [['all', 'Все'], ['clothing', 'Одежда и обувь'], ['bags', 'Сумки'], ['acc', 'Аксессуары'], ['sale', 'Скидки']];

  const POSTS = [
    { img: 'j-layers', tag: 'Гид', date: '24 сентября 2026', read: '6 мин',
      title: 'Система трёх слоёв: как одеться в горы зимой',
      lead: 'Базовый слой отводит влагу, средний держит тепло, внешний защищает от ветра и снега. Разбираем, что выбрать для каждого.',
      body: ['Самая частая ошибка зимой — одна толстая куртка поверх хлопковой футболки. На подъёме вы потеете, а на привале быстро замерзаете. Слои решают эту проблему: у каждого своя задача, и их легко снять или добавить по ходу маршрута.',
        '<strong>Базовый слой.</strong> Термобельё из мериноса или синтетики, которое отводит влагу от кожи. Хлопок не подходит: он впитывает пот и долго сохнет.',
        '<strong>Средний слой.</strong> Флис или лёгкий пуховик, который удерживает тёплый воздух. Для активного подъёма хватит флиса, для стоянки и вершины берите пух.',
        '<strong>Внешний слой.</strong> Мембранная куртка с капюшоном защищает от ветра, снега и дождя и выпускает пар наружу. Ищите водостойкость от 10 000 мм и проклеенные швы.'] },
    { img: 'j-tent', tag: 'Снаряжение', date: '17 сентября 2026', read: '8 мин',
      title: 'Первая ночёвка в палатке: чек-лист для новичка',
      lead: 'Палатка, спальник и коврик работают только вместе. Собрали список вещей, без которых не стоит выходить на маршрут с ночёвкой.',
      body: ['Тепло ночью зависит не только от спальника, но и от коврика: земля забирает тепло быстрее воздуха. Для осени в горах выбирайте коврик с R-value от 3 и спальник с комфортом на 5 градусов ниже прогноза.',
        'Палатку ставьте до темноты, на ровном месте и подальше от русла ручья. Ночью в горах быстро холодает, а реки, которые питаются ледниками, к вечеру заметно поднимаются.',
        'Обязательный минимум: налобный фонарь с запасными батарейками, аптечка, запас воды или фильтр, горелка и тёплая шапка для сна.'] },
    { img: 'j-city', tag: 'Город', date: '10 сентября 2026', read: '4 мин',
      title: 'Горная техника в городе: 5 образов на осень',
      lead: 'Мембрана спасает от осеннего дождя, флис заменяет свитер, а рюкзак на 22 литра вмещает ноутбук и обед.',
      body: ['Технологичная одежда давно вышла за пределы гор. Она лёгкая, не мнётся и защищает от погоды, поэтому в ней удобно и в офисе, и в дороге.',
        'Базовая формула простая: однотонный флис или бомбер, прямые брюки и белые кеды. Добавьте шапку-бини или кепку, и образ готов.',
        'Для дождливых дней берите мембранную куртку на размер свободнее, чтобы под неё поместился тёплый слой. Яркий рюкзак добавит цвета в серый ноябрь.'] }
  ];

  /* ---------- state ---------- */
  const mem = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };
  const byId = id => PRODUCTS.find(p => p.id === id);
  const state = {
    cart: (mem.get('archa.cart', []) || []).filter(l => l && byId(l.id) && byId(l.id).colors[l.ci] && l.qty > 0),
    fav: new Set((mem.get('archa.fav', []) || []).filter(byId)),
    cur: mem.get('archa.cur', 'KGS') === 'USD' ? 'USD' : 'KGS',
    tab: 'all', showAll: false, cardColor: {}, user: null
  };
  const save = () => { mem.set('archa.cart', state.cart); mem.set('archa.fav', [...state.fav]); mem.set('archa.cur', state.cur); };

  /* ---------- backend API ---------- */
  const api = async (url, opts) => {
    let res;
    try { res = await fetch(url, opts); }
    catch (e) { const err = new Error('Нет связи с сервером'); err.status = 0; throw err; }
    let data = null;
    try { data = await res.json(); } catch (e) { /* not JSON */ }
    if (!res.ok) { const err = new Error((data && data.error) || `Ошибка ${res.status}`); err.status = res.status; throw err; }
    return data;
  };
  const jsonPost = (url, body) => api(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const maxFor = p => typeof p.stock === 'number' ? Math.min(20, p.stock) : 20;
  const soldOut = p => typeof p.stock === 'number' && p.stock <= 0;

  const nf = new Intl.NumberFormat('ru-RU');
  const money = v => state.cur === 'USD' ? '$' + Math.round(v / USD_RATE).toLocaleString('en-US') : nf.format(v) + ' сом';
  const pct = p => Math.round((1 - p.price / p.old) * 100);
  const priceHTML = p => p.old
    ? `<span class="sale">${money(p.price)}</span><s>${money(p.old)}</s>`
    : `<span>${money(p.price)}</span>`;
  const badgeHTML = p => p.old ? `<span class="badge badge-sale">−${pct(p)}%</span>`
    : p.badge === 'limited' ? '<span class="badge badge-lim">Limited</span>'
    : p.badge === 'new' ? '<span class="badge">Новинка</span>' : '';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plural = (n, one, few, many) => {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  };

  /* ---------- toast ---------- */
  const toastEl = $('#toast'), toastMsg = $('#toastMsg'), toastAct = $('#toastAct');
  let toastTimer, toastFn = null;
  function toast(msg, actLabel, fn) {
    toastMsg.textContent = msg;
    toastFn = fn || null;
    toastEl.classList.toggle('has-action', !!fn);
    if (fn) toastAct.textContent = actLabel;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 3600);
  }
  toastAct.addEventListener('click', () => { toastEl.classList.remove('is-on'); if (toastFn) toastFn(); });
  const SOON = {
    soon: 'Этот раздел появится после запуска магазина',
    login: 'Личный кабинет появится после запуска магазина',
    size: 'Таблица размеров появится после запуска магазина'
  };

  /* ---------- tabs + grid ---------- */
  const grid = $('#grid'), tabsEl = $('#tabs'), moreBtn = $('#moreBtn'), moreWrap = $('#moreWrap');
  const inTab = (p, t) => t === 'all' ? true : t === 'sale' ? !!p.old : p.cat === t;
  function renderTabs() {
    tabsEl.innerHTML = TABS.map(([k, label]) => `<button class="tab" role="tab" id="tab-${k}" aria-controls="grid" aria-selected="${state.tab === k}" data-tab="${k}">${label}<span>${PRODUCTS.filter(p => inTab(p, k)).length}</span></button>`).join('');
  }
  function cardHTML(p) {
    const ci = state.cardColor[p.id] || 0, c = p.colors[ci], on = state.fav.has(p.id);
    const sw = p.colors.length > 1 ? `<div class="swatches" role="group" aria-label="Цвет">${p.colors.map((col, i) => `<button class="sw" style="--c:${col.hex}" data-sw="${p.id}" data-i="${i}" aria-label="${esc(col.n)}" aria-pressed="${i === ci}"></button>`).join('')}</div>` : '';
    return `<article class="card" data-id="${p.id}">
      <div class="card-media">
        <img src="${IMG(c.img)}" alt="${esc(p.name)}, ${esc(c.n.toLowerCase())}" loading="lazy" width="1000" height="1250" data-quick="${p.id}">
        ${badgeHTML(p)}
        <button class="fav-btn${on ? ' is-on' : ''}" data-fav="${p.id}" aria-pressed="${on}" aria-label="${on ? 'Убрать из избранного' : 'В избранное'}: ${esc(p.name)}">${icon('heart')}</button>
        <button class="quick-btn" data-quick="${p.id}" tabindex="-1">Быстрый просмотр</button>
      </div>
      <div class="card-body">
        <div class="card-txt">
          <h3 class="card-name"><button data-quick="${p.id}">${esc(p.name)}</button></h3>
          <p class="card-spec">${esc(p.spec)}</p>
          <p class="price">${priceHTML(p)}</p>
          ${sw}
        </div>
        <button class="add-btn" data-add="${p.id}" aria-label="Добавить в корзину: ${esc(p.name)}">${icon('bag')}</button>
      </div>
    </article>`;
  }
  function renderGrid() {
    let list = PRODUCTS.filter(p => inTab(p, state.tab));
    const total = list.length;
    const limited = state.tab === 'all' && !state.showAll;
    if (limited) list = list.slice(0, 8);
    grid.innerHTML = list.length ? list.map(cardHTML).join('') : '<p class="grid-empty">В этой категории пока пусто.</p>';
    moreWrap.hidden = state.tab !== 'all';
    moreBtn.textContent = state.showAll ? 'Свернуть' : `Показать все ${total} ${plural(total, 'товар', 'товара', 'товаров')}`;
  }
  function setTab(t, scroll) {
    state.tab = t; if (t !== 'all') state.showAll = false;
    renderTabs(); renderGrid();
    if (scroll) document.getElementById('new').scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
  }
  tabsEl.addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) setTab(b.dataset.tab); });
  tabsEl.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const keys = TABS.map(t => t[0]); let i = keys.indexOf(state.tab);
    i = (i + (e.key === 'ArrowRight' ? 1 : -1) + keys.length) % keys.length;
    setTab(keys[i]); $('#tab-' + keys[i]).focus();
  });
  moreBtn.addEventListener('click', () => {
    state.showAll = !state.showAll; renderGrid();
    if (!state.showAll) document.getElementById('new').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  });

  /* ---------- counts ---------- */
  const cartQty = () => state.cart.reduce((s, l) => s + l.qty, 0);
  const cartSum = () => state.cart.reduce((s, l) => s + byId(l.id).price * l.qty, 0);
  function updateCounts(bump) {
    const n = cartQty(), f = state.fav.size;
    const cc = $('#cartCount'), fc = $('#favCount');
    cc.textContent = n; cc.dataset.n = n; fc.textContent = f; fc.dataset.n = f;
    $('#cartBtn').setAttribute('aria-label', `Корзина, ${n} ${plural(n, 'товар', 'товара', 'товаров')}`);
    $('#favBtn').setAttribute('aria-label', `Избранное, ${f}`);
    if (bump) { const b = $(bump); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  }

  /* ---------- favourites ---------- */
  function toggleFav(id) {
    const p = byId(id), on = !state.fav.has(id);
    if (on) state.fav.add(id); else state.fav.delete(id);
    save(); updateCounts(on ? '#favBtn' : null);
    $$(`[data-fav="${id}"]`).forEach(b => {
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on);
      if (b.classList.contains('fav-btn')) b.setAttribute('aria-label', `${on ? 'Убрать из избранного' : 'В избранное'}: ${p.name}`);
    });
    if (drawerMode === 'fav') renderDrawer();
    toast(on ? `${p.name} в избранном` : `${p.name} убран из избранного`, on ? 'Открыть' : null, on ? () => openDrawer('fav') : null);
  }

  /* ---------- cart ---------- */
  function addToCart(id, ci, size, qty = 1, silent) {
    const p = byId(id);
    if (soldOut(p)) { toast('Этого товара сейчас нет в наличии'); return; }
    qty = Math.min(qty, maxFor(p));
    const key = `${id}|${ci}|${size}`;
    const line = state.cart.find(l => l.key === key);
    if (line) line.qty = Math.min(line.qty + qty, maxFor(p)); else state.cart.push({ key, id, ci, size, qty });
    save(); updateCounts('#cartBtn'); renderDrawer();
    if (!silent) toast(`${byId(id).name} в корзине`, 'Оформить', () => openDrawer('cart'));
  }
  function quickAdd(id) {
    const p = byId(id);
    if (soldOut(p)) { toast('Этого товара сейчас нет в наличии'); return; }
    if (p.sizes.length > 1) openQuick(id, true);
    else addToCart(id, state.cardColor[id] || 0, p.sizes[0]);
  }

  /* ---------- overlays ---------- */
  const scrim = $('#scrim');
  let openLayer = null, lastFocus = null;
  function showLayer(el, focusEl) {
    if (openLayer && openLayer !== el) hideLayer(true); else lastFocus = document.activeElement;
    openLayer = el;
    el.inert = false; el.classList.add('is-open'); scrim.classList.add('is-open');
    document.documentElement.style.overflow = 'hidden';
    closeMega();
    setTimeout(() => (focusEl || el.querySelector('[data-close]') || el).focus({ preventScroll: true }), 60);
  }
  function hideLayer(swap) {
    if (!openLayer) return;
    const el = openLayer; openLayer = null;
    el.classList.remove('is-open'); el.inert = true;
    if (el.id === 'drawer') drawerMode = null;
    if (el.id === 'mnav') $('#burger').setAttribute('aria-expanded', 'false');
    if (!swap) {
      scrim.classList.remove('is-open');
      document.documentElement.style.overflow = '';
      if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    }
  }
  scrim.addEventListener('click', () => hideLayer());
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (openLayer) hideLayer(); else closeMega(); }
    if (e.key === 'Tab' && openLayer) {
      const f = $$('a[href],button:not([disabled]),input,[tabindex]:not([tabindex="-1"])', openLayer).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* drawer: cart + favourites */
  const drawer = $('#drawer'), dBody = $('#drawerBody'), dFoot = $('#drawerFoot'), dTitle = $('#drawerTitle');
  let drawerMode = null;
  function openDrawer(mode) { drawerMode = mode; renderDrawer(); showLayer(drawer); }
  function lineHTML(l) {
    const p = byId(l.id), c = p.colors[l.ci];
    return `<div class="line">
      <img src="${IMG(c.img)}" alt="" width="1000" height="1250" loading="lazy">
      <div>
        <div class="line-top"><p class="line-name">${esc(p.name)}</p><span class="line-price">${money(p.price * l.qty)}</span></div>
        <p class="line-meta">${esc(c.n)} · ${esc(l.size)}</p>
        <div class="line-bot">
          <div class="qty" role="group" aria-label="Количество">
            <button data-dec="${l.key}" aria-label="Меньше">${icon('minus')}</button><output>${l.qty}</output><button data-inc="${l.key}" aria-label="Больше">${icon('plus')}</button>
          </div>
          <button class="link-btn" data-rm="${l.key}">Удалить</button>
        </div>
      </div>
    </div>`;
  }
  function favLineHTML(p) {
    const c = p.colors[state.cardColor[p.id] || 0];
    return `<div class="line">
      <img src="${IMG(c.img)}" alt="" width="1000" height="1250" loading="lazy">
      <div>
        <div class="line-top"><p class="line-name">${esc(p.name)}</p><span class="line-price">${money(p.price)}</span></div>
        <p class="line-meta">${esc(p.spec)}</p>
        <div class="line-bot">
          <button class="btn btn-dark btn-add" data-add="${p.id}">${p.sizes.length > 1 ? 'Выбрать размер' : 'В корзину'}</button>
          <button class="link-btn" data-fav="${p.id}">Удалить</button>
        </div>
      </div>
    </div>`;
  }
  function emptyHTML(title, text) {
    return `<div class="empty"><span class="empty-mark" aria-hidden="true">Λ</span><h3>${title}</h3><p>${text}</p><button class="btn btn-dark" data-goto="all">Смотреть новинки</button></div>`;
  }
  function renderDrawer() {
    if (!drawerMode) return;
    if (drawerMode === 'fav') {
      const list = PRODUCTS.filter(p => state.fav.has(p.id));
      dTitle.innerHTML = `Избранное${list.length ? `<span>${list.length}</span>` : ''}`;
      dBody.innerHTML = list.length ? list.map(favLineHTML).join('') : emptyHTML('Здесь пока пусто', 'Нажмите на сердечко у товара, чтобы сохранить его на потом.');
      dFoot.hidden = true;
      return;
    }
    const n = cartQty(), sum = cartSum();
    dTitle.innerHTML = `Корзина${n ? `<span>${n}</span>` : ''}`;
    if (!n) {
      dBody.innerHTML = emptyHTML('Корзина пуста', 'Добавьте пуховик, рюкзак или шапку, и они появятся здесь.');
      dFoot.hidden = true; return;
    }
    const left = Math.max(0, FREE_SHIP - sum), w = Math.min(100, sum / FREE_SHIP * 100);
    dBody.innerHTML = `<div class="ship">${left ? `До бесплатной доставки по Бишкеку: <b>${money(left)}</b>` : '<b>Доставка по Бишкеку бесплатная</b>'}<div class="ship-bar"><i style="width:${w}%"></i></div></div>` + state.cart.map(lineHTML).join('');
    dFoot.hidden = false;
    dFoot.innerHTML = `<div class="total"><span>Итого</span><b>${money(sum)}</b></div>
      <p class="drawer-note" id="checkoutNote">Укажите имя и e-mail при оформлении — заказ сохранится на сервере.</p>
      <button class="btn btn-dark btn-wide" id="checkoutBtn">Оформить заказ ${icon('arrow', 'i i-sm')}</button>`;
  }
  drawer.addEventListener('click', e => {
    const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]'), rm = e.target.closest('[data-rm]');
    if (inc || dec || rm) {
      const key = (inc || dec || rm).dataset.inc || (inc || dec || rm).dataset.dec || (inc || dec || rm).dataset.rm;
      const line = state.cart.find(l => l.key === key); if (!line) return;
      if (inc) line.qty = Math.min(line.qty + 1, maxFor(byId(line.id)));
      if (dec) line.qty -= 1;
      if (rm || line.qty <= 0) state.cart = state.cart.filter(l => l.key !== key);
      save(); updateCounts(); renderDrawer();
      return;
    }
    if (e.target.closest('#checkoutBtn')) { openCheckout(); }
  });

  /* checkout: user + orders go to the backend */
  function openCheckout() {
    if (!state.cart.length) return;
    mCard.classList.add('is-narrow');
    mBody.onclick = null; mBody.onsubmit = null; modal._repaint = null;
    const n = cartQty(), sum = cartSum(), u = state.user;
    mBody.innerHTML = `<div class="checkout">
      <p class="eyebrow">Оформление заказа</p>
      <h2 id="modalTitle">Ваши данные</h2>
      <p class="checkout-lead">${n} ${plural(n, 'товар', 'товара', 'товаров')} на сумму <b>${money(sum)}</b>. После подтверждения товар спишется со склада.</p>
      <form id="checkoutForm" novalidate>
        <label class="co-lbl" for="coName">Имя и фамилия</label>
        <input class="co-input" id="coName" name="name" autocomplete="name" placeholder="Айбек Осмонов" value="${u ? esc(u.full_name) : ''}">
        <label class="co-lbl" for="coEmail">E-mail</label>
        <input class="co-input" id="coEmail" name="email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com" value="${u ? esc(u.email) : ''}">
        <label class="co-lbl" for="coPhone">Телефон</label>
        <input class="co-input" id="coPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+996 555 00-00-00" value="${u && u.phone ? esc(u.phone) : ''}">
        <p class="form-err" id="coErr" hidden></p>
        <button class="btn btn-dark btn-wide" id="coSubmit" type="submit">Подтвердить заказ ${icon('arrow', 'i i-sm')}</button>
      </form>
    </div>`;
    $('#checkoutForm').addEventListener('submit', submitCheckout);
    showLayer(modal);
  }
  async function submitCheckout(e) {
    e.preventDefault();
    const btn = $('#coSubmit'), err = $('#coErr');
    const name = $('#coName').value.trim(), email = $('#coEmail').value.trim(), phone = $('#coPhone').value.trim();
    const fail = msg => { err.hidden = false; err.textContent = msg; };
    if (name.length < 2) return fail('Напишите имя и фамилию.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Проверьте e-mail: пример you@example.com.');
    if (phone && !/^[+\d][\d\s()-]{5,}$/.test(phone)) return fail('Проверьте номер телефона.');
    err.hidden = true;
    const old = btn.innerHTML;
    btn.disabled = true; btn.textContent = 'Отправляем заказ…';
    if (!state.cart.length) { btn.disabled = false; btn.innerHTML = old; return fail('Корзина пуста.'); }
    try {
      let user = state.user && state.user.email === email.toLowerCase() ? state.user : null;
      if (!user) {
        try { user = await api('/api/users?email=' + encodeURIComponent(email)); }
        catch (ex) { if (ex.status !== 404) throw ex; }
      }
      if (!user) user = await jsonPost('/api/users', { full_name: name, email, phone: phone || null });
      if (!user || !user.id) throw new Error('Сервер не вернул данные покупателя');

      const sum = cartSum(), done = [], problems = [];
      for (const l of [...state.cart]) {
        const p = byId(l.id);
        if (!p.dbId) { problems.push(`${p.name}: нет связи с сервером`); continue; }
        try {
          const r = await jsonPost('/api/orders', { user_id: user.id, product_id: p.dbId, quantity: l.qty });
          p.stock = r.stock_left;
          done.push(l.key);
        } catch (ex) { problems.push(`${p.name}: ${ex.message}`); }
      }
      state.cart = state.cart.filter(l => !done.includes(l.key));
      save(); updateCounts('#cartBtn'); renderDrawer(); renderGrid();
      if (problems.length) {
        btn.disabled = false; btn.innerHTML = old;
        return fail(problems.join('. ') + (done.length ? '. Оформленные позиции убраны из корзины.' : ''));
      }
      openOrderDone(user, done.length, sum);
    } catch (ex) {
      btn.disabled = false; btn.innerHTML = old;
      fail(ex.status === 0 ? 'Нет связи с сервером. Запустите backend (python app.py) и попробуйте снова.' : ex.message);
    }
  }
  function openOrderDone(user, count, sum) {
    mBody.onclick = null; modal._repaint = null;
    mBody.innerHTML = `<div class="checkout checkout-done">
      <span class="empty-mark" aria-hidden="true">Λ</span>
      <h2 id="modalTitle">Заказ оформлен</h2>
      <p class="checkout-lead">${count} ${plural(count, 'позиция', 'позиции', 'позиций')} на сумму <b>${money(sum)}</b> сохранены на сервере и списаны со склада. Подтверждение отправим на <b>${esc(user.email)}</b>.</p>
      <button class="btn btn-dark btn-wide" data-close>Готово</button>
    </div>`;
    showLayer(modal);
  }

  /* account: registration, login, logout */
  function renderAuth() {
    const u = state.user;
    const label = u ? (u.role === 'admin' ? 'Админ' : u.full_name.split(/\s+/)[0]) : 'Войти';
    $$('.auth-lbl').forEach(el => { el.textContent = label; });
  }
  const authErr = ex => ex.status === 0
    ? 'Нет связи с сервером. Запустите backend (python app.py) и попробуйте снова.'
    : ex.status === 401 ? 'Неверный e-mail или пароль.'
    : ex.status === 409 ? 'Этот e-mail уже зарегистрирован. Войдите.'
    : ex.message;
  function authDone(user, msg) {
    state.user = user; renderAuth(); hideLayer();
    toast(msg + (user.role === 'admin' ? ' Вы администратор: откройте личный кабинет.' : ''));
  }
  function openAuth() {
    if (state.user) return openAccount();
    mCard.classList.add('is-narrow');
    mBody.onclick = null; mBody.onsubmit = submitAuth; modal._repaint = null;
    let mode = 'login';
    const paint = () => {
      const reg = mode === 'register';
      mBody.innerHTML = `<div class="auth checkout">
        <p class="eyebrow">${reg ? 'Новый покупатель' : 'Личный кабинет'}</p>
        <h2 id="modalTitle">${reg ? 'Регистрация' : 'Вход'}</h2>
        <div class="auth-tabs" role="tablist" aria-label="Вход или регистрация">
          <button type="button" class="auth-tab" role="tab" data-authmode="login" aria-selected="${!reg}">Вход</button>
          <button type="button" class="auth-tab" role="tab" data-authmode="register" aria-selected="${reg}">Регистрация</button>
        </div>
        <form id="authForm" data-mode="${mode}" novalidate>
          ${reg ? `<label class="co-lbl" for="auName">Имя и фамилия</label>
          <input class="co-input" id="auName" name="name" autocomplete="name" placeholder="Айбек Осмонов">` : ''}
          <label class="co-lbl" for="auEmail">E-mail</label>
          <input class="co-input" id="auEmail" name="email" type="email" inputmode="email" autocomplete="${reg ? 'email' : 'username'}" placeholder="you@example.com">
          ${reg ? `<label class="co-lbl" for="auPhone">Телефон</label>
          <input class="co-input" id="auPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+996 555 00-00-00">` : ''}
          <label class="co-lbl" for="auPass">Пароль</label>
          <input class="co-input" id="auPass" name="password" type="password" autocomplete="${reg ? 'new-password' : 'current-password'}" placeholder="${reg ? 'Не меньше 6 символов' : 'Ваш пароль'}">
          <p class="form-err" id="auErr" hidden></p>
          <button class="btn btn-dark btn-wide" id="auSubmit" type="submit">${reg ? 'Создать аккаунт' : 'Войти'} ${icon('arrow', 'i i-sm')}</button>
        </form>
      </div>`;
    };
    paint();
    mBody.onclick = e => {
      const t = e.target.closest('[data-authmode]');
      if (t && t.dataset.authmode !== mode) { mode = t.dataset.authmode; paint(); }
    };
    showLayer(modal);
  }
  async function submitAuth(e) {
    if (!e.target || e.target.id !== 'authForm') return;
    e.preventDefault();
    const form = e.target, reg = form.dataset.mode === 'register';
    const btn = $('#auSubmit'), err = $('#auErr'), old = btn.innerHTML;
    const email = $('#auEmail').value.trim(), pass = $('#auPass').value;
    const fail = msg => { btn.disabled = false; btn.innerHTML = old; err.hidden = false; err.textContent = msg; };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Проверьте e-mail: пример you@example.com.');
    let body;
    if (reg) {
      const name = $('#auName').value.trim(), phone = $('#auPhone').value.trim();
      if (name.length < 2) return fail('Напишите имя и фамилию.');
      if (phone && !/^[+\d][\d\s()-]{5,}$/.test(phone)) return fail('Проверьте номер телефона.');
      if (pass.length < 6) return fail('Пароль должен быть не короче 6 символов.');
      body = { full_name: name, email, phone: phone || null, password: pass };
    } else body = { email, password: pass };
    err.hidden = true;
    btn.disabled = true; btn.textContent = reg ? 'Создаём аккаунт…' : 'Входим…';
    try {
      const user = await jsonPost(reg ? '/api/register' : '/api/login', body);
      authDone(user, reg ? 'Аккаунт создан.' : 'Вы вошли.');
    } catch (ex) { fail(authErr(ex)); }
  }
  function openAccount() {
    const u = state.user;
    mCard.classList.add('is-narrow');
    mBody.onsubmit = null; mBody.onclick = null; modal._repaint = null;
    mBody.innerHTML = `<div class="auth checkout">
      <p class="eyebrow">Личный кабинет</p>
      <h2 id="modalTitle">${esc(u.full_name)}</h2>
      <p class="checkout-lead">${esc(u.email)}${u.phone ? ' · ' + esc(u.phone) : ''}${u.role === 'admin' ? ' · администратор' : ''}</p>
      ${u.role === 'admin' ? `<a class="btn btn-dark btn-wide" href="/admin">Админ-панель ${icon('arrow', 'i i-sm')}</a>` : ''}
      <button class="btn btn-outline btn-wide" type="button" data-logout>Выйти</button>
    </div>`;
    showLayer(modal);
  }
  async function doLogout() {
    try { await jsonPost('/api/logout', {}); } catch (ex) { /* session may already be gone */ }
    state.user = null; renderAuth(); hideLayer(); toast('Вы вышли из аккаунта');
  }
  async function loadMe() {
    try { const d = await api('/api/me'); state.user = d && d.user ? d.user : null; } catch (ex) { state.user = null; }
    renderAuth();
  }

  /* load prices and stock from the backend */
  async function syncProducts() {
    let data;
    try { data = await api('/api/products'); } catch (e) { return; /* backend offline: keep the built-in catalog */ }
    const byName = new Map((data.products || []).map(row => [row.name, row]));
    PRODUCTS.forEach(p => {
      const row = byName.get(p.name);
      if (row) { p.dbId = row.id; p.price = row.price; p.stock = row.stock; }
    });
    renderTabs(); renderGrid();
    if (drawerMode) renderDrawer();
    if (openLayer === search) renderSearch();
    if (openLayer === modal && modal._repaint) modal._repaint();
  }

  /* quick view */
  const modal = $('#modal'), mBody = $('#modalBody'), mCard = $('#modalCard');
  function openQuick(id, needSize) {
    const p = byId(id);
    const st = { ci: state.cardColor[id] || 0, size: p.sizes.length === 1 ? p.sizes[0] : null, qty: 1 };
    mCard.classList.remove('is-narrow');
    mBody.onsubmit = null;
    const paint = () => {
      const c = p.colors[st.ci], on = state.fav.has(p.id);
      st.qty = Math.min(st.qty, Math.max(1, maxFor(p)));
      const stock = typeof p.stock === 'number' ? p.stock : null, out = stock === 0;
      mBody.innerHTML = `<div class="qv">
        <div class="qv-media"><img src="${IMG(c.img)}" alt="${esc(p.name)}, ${esc(c.n.toLowerCase())}" width="1000" height="1250">${badgeHTML(p)}</div>
        <div class="qv-info">
          <p class="qv-type">${esc(p.type)}</p>
          <h2 class="qv-name" id="modalTitle">${esc(p.name)}</h2>
          <p class="price">${priceHTML(p)}</p>
          ${stock === null ? '' : `<p class="qv-stock">${out ? '<b>Нет в наличии</b>' : `В наличии: <b>${stock} шт.</b>`}</p>`}
          <p class="qv-desc">${esc(p.desc)}</p>
          <div>
            <p class="qv-lbl"><span>Цвет: <b>${esc(c.n)}</b></span></p>
            <div class="swatches" role="group" aria-label="Цвет">${p.colors.map((col, i) => `<button class="sw" style="--c:${col.hex}" data-qsw="${i}" aria-label="${esc(col.n)}" aria-pressed="${i === st.ci}"></button>`).join('')}</div>
          </div>
          <div>
            <p class="qv-lbl"><span>Размер: <b>${st.size ? esc(st.size) : 'не выбран'}</b></span>${p.sizes.length > 1 ? '<button class="link-btn" data-toast="size">Таблица размеров</button>' : ''}</p>
            <div class="sizes" id="qvSizes" role="group" aria-label="Размер">${p.sizes.map(s => `<button class="size" data-size="${esc(s)}" aria-pressed="${s === st.size}">${esc(s)}</button>`).join('')}</div>
            <p class="qv-err" id="qvErr" hidden>Выберите размер, чтобы добавить товар в корзину.</p>
          </div>
          <div class="qv-actions">
            <div class="qty" role="group" aria-label="Количество"><button data-qdec aria-label="Меньше">${icon('minus')}</button><output>${st.qty}</output><button data-qinc aria-label="Больше">${icon('plus')}</button></div>
            <button class="btn btn-dark" data-qadd${out ? ' disabled' : ''}>${out ? 'Нет в наличии' : `В корзину · ${money(p.price * st.qty)}`}</button>
            <button class="icon-btn fav-lg${on ? ' is-on' : ''}" data-fav="${p.id}" aria-pressed="${on}" aria-label="В избранное">${icon('heart')}</button>
          </div>
          <dl class="qv-details">${p.details.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          <p class="qv-note">${icon('truck', 'i i-sm')}Доставка по Бишкеку за 1–2 дня, примерка перед оплатой.</p>
        </div>
      </div>`;
    };
    paint();
    mBody.onclick = e => {
      const sw = e.target.closest('[data-qsw]'), sz = e.target.closest('[data-size]');
      if (sw) { st.ci = +sw.dataset.qsw; state.cardColor[p.id] = st.ci; paint(); renderGrid(); $(`[data-qsw="${st.ci}"]`, mBody).focus(); return; }
      if (sz) { st.size = sz.dataset.size; paint(); $(`[data-size="${CSS.escape(st.size)}"]`, mBody).focus(); return; }
      if (e.target.closest('[data-qinc]')) { st.qty = Math.min(st.qty + 1, maxFor(p)); paint(); $('[data-qinc]', mBody).focus(); return; }
      if (e.target.closest('[data-qdec]')) { st.qty = Math.max(1, st.qty - 1); paint(); $('[data-qdec]', mBody).focus(); return; }
      if (e.target.closest('[data-qadd]')) {
        if (soldOut(p)) { toast('Этого товара сейчас нет в наличии'); return; }
        if (!st.size) { $('#qvErr').hidden = false; $('#qvSizes').classList.add('is-error'); $('.size', mBody).focus(); return; }
        addToCart(p.id, st.ci, st.size, st.qty, true);
        hideLayer();
        toast(`${p.name} в корзине`, 'Оформить', () => openDrawer('cart'));
      }
    };
    modal._repaint = paint;
    showLayer(modal);
    if (needSize) setTimeout(() => { const s = $('.size', mBody); if (s) s.focus({ preventScroll: true }); }, 80);
  }

  /* journal */
  const posts = $('#posts');
  posts.innerHTML = POSTS.map((a, i) => `<article class="post"><button class="post-link" data-article="${i}">
      <div class="post-media"><img src="${IMG(a.img)}" alt="" loading="lazy"></div>
      <p class="post-meta"><b>${a.tag}</b><span>${a.date}</span><span>${a.read}</span></p>
      <h3>${a.title}</h3><p>${a.lead}</p></button></article>`).join('');
  function openArticle(i) {
    const a = POSTS[i];
    mCard.classList.add('is-narrow');
    mBody.onclick = null; mBody.onsubmit = null; modal._repaint = null;
    mBody.innerHTML = `<article class="art"><img src="${IMG(a.img)}" alt=""><div class="art-body">
      <p class="post-meta post-meta-flush"><b>${a.tag}</b><span>${a.date}</span><span>${a.read} чтения</span></p>
      <h2 id="modalTitle">${a.title}</h2>${a.body.map(t => `<p>${t}</p>`).join('')}
      <button class="btn btn-dark art-cta" data-goto="clothing">Подобрать экипировку</button></div></article>`;
    showLayer(modal);
  }

  /* community */
  const likes = [214, 389, 157, 502, 276, 341];
  $('#ugc').innerHTML = likes.map((n, i) => `<div class="ugc-item"><img src="${IMG('u-' + (i + 1))}" alt="Фото покупателя в шапке ARCHA" loading="lazy" width="520" height="720"><span>${icon('heart')}${n}</span></div>`).join('');

  /* search */
  const search = $('#search'), q = $('#q'), sRes = $('#searchRes');
  const norm = s => s.toLowerCase().replace(/ё/g, 'е');
  const stem = w => w.length > 4 ? w.replace(/(ами|ями|ов|ев|ей|ой|ий|ый|ая|ие|ые|и|ы|а|я|у|ю|е|о)$/, '') : w;
  function renderSearch() {
    const terms = norm(q.value).split(/\s+/).filter(Boolean).map(stem);
    const list = terms.length ? PRODUCTS.filter(p => {
      const hay = norm(p.name + ' ' + p.type + ' ' + p.spec + ' ' + p.colors.map(c => c.n).join(' ') + ' ' + TABS.find(t => t[0] === p.cat)[1]);
      return terms.every(t => hay.includes(t));
    }) : PRODUCTS.slice(0, 5);
    sRes.innerHTML = list.length ? list.map(p => `<button class="mini" data-quick="${p.id}"><img src="${IMG(p.colors[0].img)}" alt="" loading="lazy" width="1000" height="1250"><b>${esc(p.name)}</b><span>${money(p.price)}</span></button>`).join('')
      : `<p class="search-empty">По запросу «${esc(q.value.trim())}» ничего не нашлось. Попробуйте «рюкзак» или «шапка».</p>`;
  }
  q.addEventListener('input', renderSearch);
  search.addEventListener('click', e => { const c = e.target.closest('[data-q]'); if (c) { q.value = c.dataset.q; renderSearch(); q.focus(); } });
  $('#searchBtn').addEventListener('click', () => { renderSearch(); showLayer(search, q); });

  /* mobile nav */
  const mnav = $('#mnav');
  $('#burger').addEventListener('click', () => { $('#burger').setAttribute('aria-expanded', 'true'); showLayer(mnav); });
  mnav.addEventListener('click', e => { if (e.target.closest('[data-nav]')) hideLayer(); });

  /* header buttons */
  $('#cartBtn').addEventListener('click', () => openDrawer('cart'));
  $('#favBtn').addEventListener('click', () => openDrawer('fav'));

  /* ---------- global delegation ---------- */
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-fav],[data-add],[data-quick],[data-sw],[data-goto],[data-article],[data-toast],[data-close],[data-open-fav],[data-cur],[data-auth],[data-logout]');
    if (!t) return;
    if (t.dataset.close !== undefined) { hideLayer(); return; }
    if (t.hasAttribute('data-auth')) { openAuth(); return; }
    if (t.hasAttribute('data-logout')) { doLogout(); return; }
    if (t.dataset.fav) { e.preventDefault(); e.stopPropagation(); toggleFav(t.dataset.fav); if (modal._repaint && openLayer === modal) modal._repaint(); return; }
    if (t.dataset.sw) {
      e.stopPropagation();
      const id = t.dataset.sw, i = +t.dataset.i, p = byId(id);
      state.cardColor[id] = i;
      const card = t.closest('.card'), img = $('.card-media img', card);
      img.src = IMG(p.colors[i].img); img.alt = `${p.name}, ${p.colors[i].n.toLowerCase()}`;
      $$('.sw', card).forEach((b, k) => b.setAttribute('aria-pressed', k === i));
      return;
    }
    if (t.dataset.add) { quickAdd(t.dataset.add); return; }
    if (t.dataset.quick) { openQuick(t.dataset.quick); return; }
    if (t.dataset.goto) { e.preventDefault(); if (openLayer) hideLayer(); closeMega(); setTab(t.dataset.goto, true); return; }
    if (t.dataset.article !== undefined) { openArticle(+t.dataset.article); return; }
    if (t.dataset.toast) { toast(SOON[t.dataset.toast] || SOON.soon); return; }
    if (t.dataset.openFav !== undefined) { openDrawer('fav'); return; }
    if (t.dataset.cur) {
      state.cur = t.dataset.cur; save();
      $$('[data-cur]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cur === state.cur));
      renderGrid(); renderDrawer(); if (openLayer === search) renderSearch(); if (modal._repaint && openLayer === modal) modal._repaint();
    }
  });

  /* ---------- mega menu ---------- */
  const hdr = $('#hdr'), mega = $('#mega'), catBtn = $('#catBtn');
  let megaOpen = false, megaT;
  function openMega() { clearTimeout(megaT); megaOpen = true; mega.classList.add('is-open'); catBtn.setAttribute('aria-expanded', 'true'); syncHeader(); }
  function closeMega() { clearTimeout(megaT); if (!megaOpen) return; megaOpen = false; mega.classList.remove('is-open'); catBtn.setAttribute('aria-expanded', 'false'); syncHeader(); }
  catBtn.addEventListener('click', () => megaOpen ? closeMega() : openMega());
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer) {
    catBtn.addEventListener('mouseenter', () => { clearTimeout(megaT); megaT = setTimeout(openMega, 120); });
    hdr.addEventListener('mouseleave', () => { clearTimeout(megaT); megaT = setTimeout(closeMega, 180); });
    mega.addEventListener('mouseenter', () => clearTimeout(megaT));
  }
  mega.addEventListener('click', e => { if (e.target.closest('[data-close-mega]')) closeMega(); });
  document.addEventListener('click', e => { if (megaOpen && !hdr.contains(e.target)) closeMega(); });

  /* ---------- header state + hero parallax ---------- */
  const word = $('#heroWord'), hero = $('.hero');
  let ticking = false;
  function syncHeader() { hdr.classList.toggle('is-solid', window.scrollY > 8 || megaOpen); }
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      syncHeader();
      if (!RM) {
        const y = window.scrollY, h = hero.offsetHeight;
        if (y < h * 1.2) word.style.setProperty('--py', (y * 0.38).toFixed(1) + 'px');
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  syncHeader();

  /* ---------- top bar: rotating messages ---------- */
  const MSGS = [
    'Новый сезон FW26: −10% на первый заказ по промокоду <b>ARCHA10</b>',
    'Бесплатная доставка по Бишкеку при заказе от 10 000 сом',
    'Примерка перед оплатой при доставке курьером'
  ];
  const topMsg = $('#topMsg'); let mi = 0;
  if (!RM) setInterval(() => {
    topMsg.classList.add('is-out');
    setTimeout(() => { mi = (mi + 1) % MSGS.length; topMsg.innerHTML = MSGS[mi]; topMsg.classList.remove('is-out'); }, 380);
  }, 5200);

  /* ---------- newsletter ---------- */
  const form = $('#newsForm'), email = $('#email'), err = $('#newsErr'), field = $('#field');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      err.hidden = false; field.classList.add('is-error'); email.setAttribute('aria-invalid', 'true');
      err.textContent = v ? 'Проверьте адрес: нужен знак @ и домен, например name@mail.kg' : 'Введите e-mail, чтобы подписаться';
      email.focus(); return;
    }
    $('#newsBox').innerHTML = `<div class="done" role="status"><h3>Вы в списке</h3><p>Сайт работает в демо-режиме, поэтому письмо на ${esc(v)} не придёт. Промокод на первый заказ:</p>
      <div class="code-row"><span class="code" id="promo">ARCHA10</span><button class="btn btn-light copy-btn" id="copyBtn">${icon('copy', 'i i-sm')}Скопировать</button></div></div>`;
    $('#copyBtn').addEventListener('click', () => {
      const done = () => toast('Промокод скопирован');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('ARCHA10').then(done).catch(() => { selectText($('#promo')); toast('Код выделен, нажмите Ctrl+C'); });
      } else { selectText($('#promo')); toast('Код выделен, нажмите Ctrl+C'); }
    });
  });
  email.addEventListener('input', () => { err.hidden = true; field.classList.remove('is-error'); email.removeAttribute('aria-invalid'); });
  function selectText(el) { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }

  /* ---------- topographic contours ---------- */
  function makeNoise(seed) {
    const perm = Array.from({ length: 256 }, (_, i) => i);
    let s = seed >>> 0;
    const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
    const p = new Uint8Array(512); for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
    const g = (h, x, y) => { switch (h & 7) { case 0: return x + y; case 1: return -x + y; case 2: return x - y; case 3: return -x - y; case 4: return x; case 5: return -x; case 6: return y; default: return -y; } };
    const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
    return (x, y) => {
      const xi = Math.floor(x), yi = Math.floor(y), X = xi & 255, Y = yi & 255;
      x -= xi; y -= yi;
      const u = fade(x), v = fade(y), a = p[X] + Y, b = p[X + 1] + Y;
      const l1 = g(p[a], x, y) + u * (g(p[b], x - 1, y) - g(p[a], x, y));
      const l2 = g(p[a + 1], x, y - 1) + u * (g(p[b + 1], x - 1, y - 1) - g(p[a + 1], x, y - 1));
      return l1 + v * (l2 - l1);
    };
  }
  const noise = makeNoise(4895);
  function drawTopo() {
    const cv = $('#topo'); if (!cv) return;
    const r = cv.getBoundingClientRect(); if (!r.width) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, r.width, r.height);
    const cell = 8, cols = Math.ceil(r.width / cell) + 2, rows = Math.ceil(r.height / cell) + 2, sc = 1 / 280;
    const f = new Float32Array(cols * rows);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = i * cell * sc, y = j * cell * sc;
      f[j * cols + i] = noise(x, y) * .62 + noise(x * 2.1 + 5.2, y * 2.1 + 1.3) * .26 + noise(x * 4.3 + 9.1, y * 4.3 + 3.7) * .12 + (y - rows * cell * sc * .5) * .06;
    }
    for (let k = -16; k <= 16; k++) {
      const lv = k * .045;
      ctx.beginPath();
      for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
        const a = f[j * cols + i], b = f[j * cols + i + 1], c = f[(j + 1) * cols + i + 1], d = f[(j + 1) * cols + i];
        const code = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (c > lv ? 2 : 0) | (d > lv ? 1 : 0);
        if (code === 0 || code === 15) continue;
        const x = i * cell, y = j * cell, t = (m, n) => (lv - m) / (n - m);
        const T = () => [x + cell * t(a, b), y], R = () => [x + cell, y + cell * t(b, c)], B = () => [x + cell * t(d, c), y + cell], L = () => [x, y + cell * t(a, d)];
        const seg = (P, Q) => { ctx.moveTo(P[0], P[1]); ctx.lineTo(Q[0], Q[1]); };
        switch (code) {
          case 1: case 14: seg(L(), B()); break;
          case 2: case 13: seg(B(), R()); break;
          case 3: case 12: seg(L(), R()); break;
          case 4: case 11: seg(T(), R()); break;
          case 5: seg(T(), R()); seg(L(), B()); break;
          case 6: case 9: seg(T(), B()); break;
          case 7: case 8: seg(L(), T()); break;
          case 10: seg(L(), T()); seg(B(), R()); break;
        }
      }
      const major = k % 4 === 0;
      ctx.strokeStyle = major ? 'rgba(226,236,228,.22)' : 'rgba(226,236,228,.09)';
      ctx.lineWidth = major ? 1.3 : 1;
      ctx.stroke();
    }
  }
  let topoT; drawTopo();
  window.addEventListener('resize', () => { clearTimeout(topoT); topoT = setTimeout(drawTopo, 160); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawTopo);

  /* ---------- init ---------- */
  $$('[data-cur]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cur === state.cur));
  renderTabs(); renderGrid(); updateCounts();
  loadMe();
  syncProducts();
})();
