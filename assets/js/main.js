/* Alfredo's Pizza King - Phase 1 */
(function () {
  'use strict';

  var TRACK_URL = 'https://alfredos-pizza-api.jasonmarcial95.workers.dev/api/call-click';
  var LANG_KEY = 'apk-lang';

  var I18N = {
    en: {
      skip: 'Skip to content',
      topbarLate: 'Open Late: 10 AM - 3 AM Sun-Thu \u00b7 10 AM - 5 AM Fri-Sat',
      navDeals: 'Deals', navMenu: 'Menu', navFavorites: 'Favorites', navVisit: 'Hours & Location',
      heroEyebrow: 'Atlantic City \u00b7 Pickup & Delivery',
      heroTitle1: 'Hot pizza, cheesesteaks', heroTitle2: '& tacos, open late.',
      heroLead: "Alfredo's Pizza King on Atlantic Avenue. Call ahead for pickup or delivery, any night of the week.",
      heroCall: 'Call to Order \u2014 (609) 340-8000', heroMenu: 'View Full Menu',
      rating: '3.9 on Google \u00b7 583 Reviews', heroSince: 'Serving Atlantic City since 1962',
      lateEyebrow: 'Late-Night Atlantic City', lateTitle: 'Open Late',
      sunThu: 'Sunday \u2013 Thursday', friSat: 'Friday \u2013 Saturday', sunTue: 'Sunday \u2013 Tuesday', wedSat: 'Wednesday \u2013 Saturday',
      pickupDelivery: 'Pickup & Delivery',
      favEyebrow: 'From the Kitchen', favTitle: 'House Favorites',
      favSub: 'Pizza, cheesesteaks, steak tacos and pork chop dinners, made fresh to order.',
      favPizza: 'Pepperoni Pizza', favSteak: 'Cheesesteak', favTacos: 'Steak Tacos', favPork: 'Pork Chops w/ Rice & Beans', favChicken: 'Chicken Cheesesteak & Fries',
      favSeePizza: 'See pizza menu', favSeeSubs: 'See subs & cheesesteaks', favSeeTacos: 'See tacos', favSeeCombos: 'See family meals',
      dealsEyebrow: 'Save More', dealsTitle: 'Deals & Specials', dealsSub: 'Pizza, wings and combo deals for the whole table.',
      dealsCall: 'Order a Deal \u2014 (609) 340-8000',
      menuEyebrow: 'Full Menu', menuTitle: 'Our Menu', menuSub: 'Breakfast, lunch and dinner. Search or pick a category.',
      searchPh: 'Search pizza, cheesesteak, wings...',
      priceNote: 'Prices shown are from the August 2026 menu and are subject to in-store confirmation.',
      menuCall: 'Call to Order \u2014 (609) 340-8000',
      visitEyebrow: 'Visit Us', visitTitle: 'Hours & Location',
      storeHours: 'Store Hours', deliveryHours: 'Delivery Hours', takeoutHours: 'Takeout Hours',
      holidayNote: 'Holiday hours may vary.',
      accessNote: 'Wheelchair accessible entrance and parking lot.',
      callShort: 'Call (609) 340-8000', directions: 'Directions',
      stickyCall: 'Call Now \u00b7 (609) 340-8000',
      tabDeals: 'Deals & Specials', dealsHeading: 'Deals', specialsHeading: 'Specials',
      resultsFor: '{n} results for "{q}"', noResults: 'No menu items match "{q}". Try another word or call us.',
      itemCount: '{n} items', allItems: 'Full menu'
    },
    es: {
      skip: 'Saltar al contenido',
      topbarLate: 'Abierto hasta tarde: 10 AM - 3 AM Dom-Jue \u00b7 10 AM - 5 AM Vie-S\u00e1b',
      navDeals: 'Ofertas', navMenu: 'Men\u00fa', navFavorites: 'Favoritos', navVisit: 'Horario y Ubicaci\u00f3n',
      heroEyebrow: 'Atlantic City \u00b7 Para Llevar y Entrega a Domicilio',
      heroTitle1: 'Pizza caliente, cheesesteaks', heroTitle2: 'y tacos, hasta tarde.',
      heroLead: "Alfredo's Pizza King en Atlantic Avenue. Llame para ordenar para llevar o a domicilio, cualquier noche de la semana.",
      heroCall: 'Llame para Ordenar \u2014 (609) 340-8000', heroMenu: 'Ver Men\u00fa Completo',
      rating: '3.9 en Google \u00b7 583 Rese\u00f1as', heroSince: 'Sirviendo a Atlantic City desde 1962',
      lateEyebrow: 'Atlantic City de Noche', lateTitle: 'Abierto hasta Tarde',
      sunThu: 'Domingo \u2013 Jueves', friSat: 'Viernes \u2013 S\u00e1bado', sunTue: 'Domingo \u2013 Martes', wedSat: 'Mi\u00e9rcoles \u2013 S\u00e1bado',
      pickupDelivery: 'Para Llevar y Entrega a Domicilio',
      favEyebrow: 'De la Cocina', favTitle: 'Favoritos de la Casa',
      favSub: 'Pizza, cheesesteaks, tacos de carne y chuletas de cerdo, preparados al momento.',
      favPizza: 'Pizza de Pepperoni', favSteak: 'Cheesesteak', favTacos: 'Tacos de Carne', favPork: 'Chuletas de Cerdo con Arroz y Frijoles', favChicken: 'Cheesesteak de Pollo con Papas Fritas',
      favSeePizza: 'Ver men\u00fa de pizza', favSeeSubs: 'Ver subs y cheesesteaks', favSeeTacos: 'Ver tacos', favSeeCombos: 'Ver comidas familiares',
      dealsEyebrow: 'Ahorre M\u00e1s', dealsTitle: 'Ofertas y Especiales', dealsSub: 'Ofertas de pizza, alitas y combos para toda la mesa.',
      dealsCall: 'Ordene una Oferta \u2014 (609) 340-8000',
      menuEyebrow: 'Men\u00fa Completo', menuTitle: 'Nuestro Men\u00fa', menuSub: 'Desayuno, almuerzo y cena. Busque o elija una categor\u00eda.',
      searchPh: 'Buscar pizza, cheesesteak, alitas...',
      priceNote: 'Los precios mostrados son del men\u00fa de agosto de 2026 y est\u00e1n sujetos a confirmaci\u00f3n en el local.',
      menuCall: 'Llame para Ordenar \u2014 (609) 340-8000',
      visitEyebrow: 'Vis\u00edtenos', visitTitle: 'Horario y Ubicaci\u00f3n',
      storeHours: 'Horario del Local', deliveryHours: 'Horario de Entrega', takeoutHours: 'Horario para Llevar',
      holidayNote: 'El horario puede variar en d\u00edas festivos.',
      accessNote: 'Entrada y estacionamiento accesibles para sillas de ruedas.',
      callShort: 'Llame (609) 340-8000', directions: 'C\u00f3mo Llegar',
      stickyCall: 'Llame Ahora \u00b7 (609) 340-8000',
      tabDeals: 'Ofertas y Especiales', dealsHeading: 'Ofertas', specialsHeading: 'Especiales',
      resultsFor: '{n} resultados para "{q}"', noResults: 'Ning\u00fan art\u00edculo coincide con "{q}". Pruebe otra palabra o ll\u00e1menos.',
      itemCount: '{n} art\u00edculos', allItems: 'Men\u00fa completo'
    }
  };

  var COLS = { es: { 'Med': 'Med', 'Lg': 'Gde', 'X-Lg': 'X-Gde', 'Reg': 'Reg', 'Large': 'Gde', 'Sm': 'Peq' } };

  var lang = 'en';
  try { var saved = localStorage.getItem(LANG_KEY); if (saved === 'es' || saved === 'en') lang = saved; } catch (e) {}

  var menu = null;
  var activeTab = 'all';
  var query = '';

  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }
  function L(obj, field) {
    if (!obj) return '';
    if (lang === 'es' && obj[field + '_es']) return obj[field + '_es'];
    return obj[field] || '';
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function money(p) { var n = parseFloat(p); return isNaN(n) ? esc(p) : '$' + n.toFixed(2); }
  function colLabel(c) { return (lang === 'es' && COLS.es[c]) || c; }

  /* ---------- language ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder'))); });
    document.querySelectorAll('.lang-btn').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
  }
  function setLang(next) {
    if (next !== 'en' && next !== 'es') return;
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    applyStatic();
    renderTabs();
    renderMenu();
    renderDealsSection();
  }
  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  /* ---------- call tracking ---------- */
  function trackCall(placement) {
    var payload = JSON.stringify({ placement: placement, lang: lang, page: location.pathname, ts: Date.now() });
    try {
      if (navigator.sendBeacon) {
        var blob = new Blob([payload], { type: 'text/plain;charset=UTF-8' });
        if (navigator.sendBeacon(TRACK_URL, blob)) return;
      }
    } catch (e) {}
    try {
      fetch(TRACK_URL, { method: 'POST', body: payload, keepalive: true, headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, mode: 'cors' }).catch(function () {});
    } catch (e) {}
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="tel:"]');
    if (!a) return;
    trackCall(a.getAttribute('data-call-placement') || 'other');
  }, true);

  /* ---------- deals ---------- */
  function dealCard(d) {
    return '<div class="deal"><span class="deal-name">' + esc(L(d, 'name')) + '</span><span class="deal-price">' + money(d.price) + '</span></div>';
  }
  function dealKey(d) {
    return norm(d.name).replace(/\b2\s*l\b/g, '2 liter').replace(/&/g, 'and').replace(/[^a-z0-9]/g, '') + '|' + d.price;
  }
  function uniqueDeals() {
    if (!menu) return [];
    var seen = {}, out = [];
    (menu.specials || []).concat(menu.deals || []).forEach(function (d) {
      var k = dealKey(d);
      if (!seen[k]) { seen[k] = 1; out.push(d); }
    });
    return out;
  }
  function renderDealsSection() {
    var grid = document.getElementById('deal-grid');
    if (grid && menu) grid.innerHTML = uniqueDeals().map(dealCard).join('');
  }

  /* ---------- menu ---------- */
  function tabsList() {
    var tabs = [{ id: 'all', label: lang === 'es' ? 'Todo' : 'All' }, { id: 'deals', label: t('tabDeals') }];
    if (menu) menu.categories.forEach(function (c) { tabs.push({ id: c.id, label: L(c, 'name') }); });
    return tabs;
  }
  function renderTabs() {
    var box = document.getElementById('menu-tabs');
    box.innerHTML = tabsList().map(function (tb) {
      return '<button type="button" class="tab" role="tab" data-tab="' + esc(tb.id) + '" aria-selected="' + (tb.id === activeTab && !query) + '">' + esc(tb.label) + '</button>';
    }).join('');
  }
  document.getElementById('menu-tabs').addEventListener('click', function (ev) {
    var b = ev.target.closest('.tab');
    if (!b) return;
    activeTab = b.getAttribute('data-tab');
    query = '';
    document.getElementById('menu-search').value = '';
    renderTabs(); renderMenu();
    b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  });
  document.getElementById('menu-search').addEventListener('input', function (ev) {
    query = ev.target.value.trim();
    renderTabs(); renderMenu();
  });
  document.querySelectorAll('[data-goto]').forEach(function (a) {
    a.addEventListener('click', function () {
      activeTab = a.getAttribute('data-goto'); query = '';
      var s = document.getElementById('menu-search'); if (s) s.value = '';
      renderTabs(); renderMenu();
    });
  });

  function itemMatches(it, groupName, catName, q) {
    var hay = [it.name, it.name_es, it.description, it.description_es, groupName, catName].map(norm).join(' | ');
    return q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function renderGroup(g, items) {
    var cols = g.price_columns;
    var html = '<div class="group">';
    if (g.name) html += '<h4 class="group-title">' + esc(L(g, 'name')) + '</h4>';
    html += '<table class="ptable">';
    if (cols && cols.length) {
      html += '<thead><tr><th></th>' + cols.map(function (c) { return '<th scope="col">' + esc(colLabel(c)) + '</th>'; }).join('') + '</tr></thead>';
    }
    html += '<tbody>';
    items.forEach(function (it) {
      var desc = L(it, 'description');
      html += '<tr><td><span class="item-name">' + esc(L(it, 'name')) + '</span>' + (desc ? '<span class="item-desc">' + esc(desc) + '</span>' : '') + '</td>';
      if (Array.isArray(it.price) && !(cols && cols.length)) {
        // two unlabeled prices (steak fries / cheese fries): show both without inventing size names
        html += '<td class="price price-multi">' + it.price.map(money).join(' / ') + '</td>';
      } else if (Array.isArray(it.price)) {
        var n = cols && cols.length ? cols.length : it.price.length;
        for (var i = 0; i < n; i++) html += '<td class="price">' + (it.price[i] != null ? money(it.price[i]) : '&ndash;') + '</td>';
      } else if (Array.isArray(it.price)) {
        // two unlabeled prices (steak fries / cheese fries): show both without inventing size names
        html += '<td class="price price-multi">' + it.price.map(money).join(' / ') + '</td>';
      } else {
        html += '<td class="price"' + (cols && cols.length > 1 ? ' colspan="' + cols.length + '"' : '') + '>' + money(it.price) + '</td>';
      }
      html += '</tr>';
    });
    html += '</tbody></table></div>';
    return html;
  }

  function renderCategory(c, q) {
    var groups = [];
    c.groups.forEach(function (g) {
      var items = q ? g.items.filter(function (it) { return itemMatches(it, (g.name || '') + ' ' + (g.name_es || ''), c.name + ' ' + c.name_es, q); }) : g.items;
      if (items.length) groups.push({ g: g, items: items });
    });
    if (!groups.length) return { html: '', count: 0 };
    var count = groups.reduce(function (s, x) { return s + x.items.length; }, 0);
    var html = '<section class="cat" id="cat-' + esc(c.id) + '"><div class="cat-head"><h3>' + esc(L(c, 'name')) + '</h3></div>';
    if (c.note && !q) html += '<p class="cat-note">' + esc(L(c, 'note')) + '</p>';
    var single = groups.length === 1;
    html += '<div class="menu-cols' + (single ? ' single' : '') + '">';
    if (single && !groups[0].g.price_columns && groups[0].items.length > 8) {
      var its = groups[0].items, half = Math.ceil(its.length / 2);
      var g2 = Object.assign({}, groups[0].g, { name: null, name_es: null });
      html = html.replace('<div class="menu-cols single">', '<div class="menu-cols">');
      html += '<div>' + renderGroup(groups[0].g, its.slice(0, half)) + '</div><div>' + renderGroup(g2, its.slice(half)) + '</div>';
    } else if (single) {
      html += renderGroup(groups[0].g, groups[0].items);
    } else {
      // balance groups into two columns
      var colsHtml = ['', ''], sizes = [0, 0];
      groups.forEach(function (x) {
        var i = sizes[0] <= sizes[1] ? 0 : 1;
        colsHtml[i] += renderGroup(x.g, x.items);
        sizes[i] += x.items.length + 2;
      });
      html += '<div>' + colsHtml[0] + '</div><div>' + colsHtml[1] + '</div>';
    }
    html += '</div></section>';
    return { html: html, count: count };
  }

  function renderDealsPanel(q) {
    var html = '', count = 0;
    if (!q) {
      var deals = menu.deals || [], specials = menu.specials || [];
      count = deals.length + specials.length;
      html += '<section class="cat"><div class="cat-head"><h3>' + esc(t('tabDeals')) + '</h3></div>';
      html += '<h4 class="sub-head">' + esc(t('specialsHeading')) + '</h4><div class="deal-list">' + specials.map(dealCard).join('') + '</div>';
      html += '<h4 class="sub-head">' + esc(t('dealsHeading')) + '</h4><div class="deal-list">' + deals.map(dealCard).join('') + '</div></section>';
      return { html: html, count: count };
    }
    var matched = uniqueDeals().filter(function (d) { return itemMatches(d, 'deals specials ofertas especiales', '', q); });
    if (!matched.length) return { html: '', count: 0 };
    html = '<section class="cat"><div class="cat-head"><h3>' + esc(t('tabDeals')) + '</h3></div><div class="deal-list">' + matched.map(dealCard).join('') + '</div></section>';
    return { html: html, count: matched.length };
  }

  function renderMenu() {
    var panels = document.getElementById('menu-panels');
    var status = document.getElementById('menu-status');
    if (!menu) return;
    var q = norm(query);
    var html = '', count = 0;
    if (q) {
      var d = renderDealsPanel(q); html += d.html; count += d.count;
      menu.categories.forEach(function (c) { var r = renderCategory(c, q); html += r.html; count += r.count; });
      status.textContent = count ? t('resultsFor').replace('{n}', count).replace('{q}', query) : '';
      if (!count) html = '<p class="no-results">' + esc(t('noResults').replace('{q}', query)) + '</p>';
    } else if (activeTab === 'deals') {
      var dd = renderDealsPanel(''); html = dd.html; status.textContent = '';
    } else if (activeTab === 'all') {
      menu.categories.forEach(function (c) { html += renderCategory(c, '').html; });
      status.textContent = '';
    } else {
      var cat = menu.categories.filter(function (c) { return c.id === activeTab; })[0] || menu.categories[0];
      html = renderCategory(cat, '').html; status.textContent = '';
    }
    panels.innerHTML = html;
  }

  /* ---------- init ---------- */
  document.getElementById('year').textContent = String(new Date().getFullYear());
  applyStatic();
  renderTabs();

  fetch('assets/menu.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error('menu ' + r.status); return r.json(); })
    .then(function (data) { menu = data; renderTabs(); renderMenu(); renderDealsSection(); })
    .catch(function () {
      document.getElementById('menu-panels').innerHTML = '<p class="no-results">Menu unavailable. Call <a href="tel:+16093408000" data-call-placement="menu">(609) 340-8000</a>.</p>';
    });
})();
