(() => {
  const I18N = {
    en: {
      htmlLang: 'en',
      title: 'HK Bus Interchange Fare Calculator — KMB BBI',
      appTitle: 'HK Bus Interchange Fare Calculator',
      appSubtitle: '九巴八達通及電子支付巴士轉乘車資計算器 · Official BBI master table',
      next: 'Next',
      presetLabel: 'Try example:',
      presets: {
        '33-38': '-$4.2 Discount',
        '1-296D': 'Full Trip $10.8',
        '6-296D': 'Pay $5.0',
        '59X-59M': 'Rebate $1.3',
        'A41-FREE': 'Free 2nd Leg',
      },
      legStep: (n) => `LEG ${n}`,
      leg1Heading: 'First Bus · 第一程',
      leg2Heading: 'Second Bus · 第二程',
      leg3Heading: 'Third Bus · 第三程',
      routeNo: 'Route No.',
      route1Placeholder: 'e.g. 33, 59X, A41',
      route2Placeholder: 'e.g. 38',
      route3Placeholder: 'e.g. 2A',
      dir1Label: 'Direction (KMB F1 / B1)',
      dirLabel: 'Direction',
      stop1Label: 'Boarding Stop (section fare)',
      stop2Label: 'Boarding Stop ',
      stop2Hint: '(defaults to suggested interchange stop)',
      stop3Label: 'Boarding Stop',
      autoStop: 'Auto (suggested interchange stop section fare)',
      transferGap: 'Transfer gap',
      minUnit: 'min',
      gap23: 'Gap (min)',
      bbiDefaultLabel: 'Eligible KMB 2nd-leg routes',
      bbiCountLabel: (n, r) => `${n} eligible 2nd-leg rule${n === 1 ? '' : 's'} from ${r}`,
      bbiErrorLabel: (r) => `Eligible 2nd-leg rules from ${r}`,
      bbiFilterPlaceholder: 'Filter route, dest, stop...',
      bbiEmptyEnter: 'Enter a first-leg KMB route number.',
      bbiEmptyError: 'No BBI rules found for this route.',
      bbiEmptyFilter: 'No matching KMB interchange rules.',
      anyEligibleStop: 'Any eligible stop',
      addLeg3: '+ Add 3rd Leg (for chained BBI rules)',
      remove: 'Remove',
      paxLabel: 'Passenger Category',
      paxAdult: 'Adult',
      paxStudent: 'Student',
      paxHalf: 'Child/Senior ½',
      pax2dol: '$2 Scheme',
      payLabel: 'Payment Method',
      payOctopus: 'Octopus',
      payEpay: 'E-Payment',
      payCash: 'Cash',
      totalLabel: 'TOTAL PAYABLE',
      normalLabel: 'Normal combined fare:',
      saved: (amt) => `Saved ${amt}`,
      noDiscount: 'No BBI discount',
      legWord: (n) => `Leg ${n}`,
      boardLabel: 'Board:',
      adultRef: (amt) => `Adult ref ${amt}`,
      windowLabel: (m) => `Window ${m}m`,
      chainMax: (n) => `Chain max ${n}`,
      ruleApplied: (badge, stop, win, chain) => `✓ ${badge} via ${stop} · ${win}${chain}`,
      ruleNotApplied: (badge) => `⚠ Rule exists (${badge}) but not applied`,
      legendTitle: 'KMB Time Limit Symbols:',
      lgBlank: 'blank',
      lgMin: (m) => `${m}m`,
      dirTo: (dest) => `to ${dest}`,
      bbiTag: (n) => `(${n} BBI)`,
      footnoteFallback:
        'Source: <a href="https://www.kmb.hk/interchange_bbi.html" target="_blank" rel="noopener">kmb.hk/interchange_bbi.html</a> master tables &amp; HK bus fare dataset.',
      footnoteLoaded: (rules, routes) =>
        `Loaded <strong>${rules.toLocaleString()}</strong> KMB BBI rules across <strong>${routes}</strong> routes from ` +
        `<a href="https://www.kmb.hk/interchange_bbi.html" target="_blank" rel="noopener">kmb.hk/interchange_bbi.html</a>.`,
      badgeFree: 'FREE',
      badgeDiscount: (a) => `-$${a}`,
      badgeCombined: (a) => `Total $${a}`,
      badgeFixed: (a) => `Pay $${a}`,
      badgeRebate: (a) => `Rebate $${a}`,
      toggleAria: 'Switch language to Traditional Chinese (繁體中文)',
    },
    tc: {
      htmlLang: 'zh-Hant',
      title: '香港巴士轉乘車資計算器 — 九巴八達通及電子支付轉乘計劃',
      appTitle: '香港巴士轉乘車資計算器',
      appSubtitle: '九巴官方 BBI 轉乘主表 · HK Bus Interchange Fare Calculator',
      next: '即將推出',
      presetLabel: '快速範例：',
      presets: {
        '33-38': '減 $4.2',
        '1-296D': '兩程合共 $10.8',
        '6-296D': '付 $5.0',
        '59X-59M': '回贈 $1.3',
        'A41-FREE': '第二程免費',
      },
      legStep: (n) => `第 ${n} 程`,
      leg1Heading: '第一程巴士',
      leg2Heading: '第二程巴士',
      leg3Heading: '第三程巴士',
      routeNo: '路線號碼',
      route1Placeholder: '例如：33、59X、A41',
      route2Placeholder: '例如：38',
      route3Placeholder: '例如：2A',
      dir1Label: '行車方向（九巴 F1 / B1）',
      dirLabel: '行車方向',
      stop1Label: '上車站（分段收費）',
      stop2Label: '上車站 ',
      stop2Hint: '（預設自動配對建議轉車站）',
      stop3Label: '上車站',
      autoStop: '自動（建議轉車站分段收費）',
      transferGap: '轉乘時間',
      minUnit: '分鐘',
      gap23: '轉乘（分鐘）',
      bbiDefaultLabel: '合資格九巴第二程路線',
      bbiCountLabel: (n, r) => `${r} 共有 ${n} 條合資格第二程轉乘規則`,
      bbiErrorLabel: (r) => `${r} 的合資格第二程轉乘規則`,
      bbiFilterPlaceholder: '搜尋路線、目的地或轉車站…',
      bbiEmptyEnter: '請輸入第一程九巴路線號碼。',
      bbiEmptyError: '未能找到此路線的轉乘規則。',
      bbiEmptyFilter: '沒有符合搜尋條件的九巴轉乘規則。',
      anyEligibleStop: '任何能接駁的巴士站',
      addLeg3: '+ 新增第三程（適用於連環轉乘優惠）',
      remove: '移除',
      paxLabel: '乘客類別',
      paxAdult: '成人',
      paxStudent: '學生',
      paxHalf: '小童／長者半價',
      pax2dol: '$2 優惠計劃',
      payLabel: '付款方式',
      payOctopus: '八達通',
      payEpay: '電子支付',
      payCash: '現金',
      totalLabel: '應付總車資',
      normalLabel: '原價合計：',
      saved: (amt) => `節省 ${amt}`,
      noDiscount: '沒有額外轉乘優惠',
      legWord: (n) => `第 ${n} 程`,
      boardLabel: '上車站：',
      adultRef: (amt) => `成人參考 ${amt}`,
      windowLabel: (m) => `限時 ${m} 分鐘`,
      chainMax: (n) => `最多連環 ${n} 次`,
      ruleApplied: (badge, stop, win, chain) => `✓ ${badge} · 轉車站：${stop} · ${win}${chain}`,
      ruleNotApplied: (badge) => `⚠ 符合轉乘規則（${badge}）但未套用`,
      legendTitle: '九巴轉乘時限符號：',
      lgBlank: '空白',
      lgMin: (m) => `${m} 分鐘`,
      dirTo: (dest) => `往 ${dest}`,
      bbiTag: (n) => `（${n} 項轉乘）`,
      footnoteFallback:
        '資料來源：<a href="https://www.kmb.hk/interchange_bbi.html" target="_blank" rel="noopener">kmb.hk/interchange_bbi.html</a> 官方轉乘主表及香港巴士車資數據。',
      footnoteLoaded: (rules, routes) =>
        `已載入 <strong>${rules.toLocaleString()}</strong> 條九巴轉乘規則（涵蓋 <strong>${routes}</strong> 條路線），資料源自 ` +
        `<a href="https://www.kmb.hk/interchange_bbi.html" target="_blank" rel="noopener">kmb.hk/interchange_bbi.html</a>。`,
      badgeFree: '免費',
      badgeDiscount: (a) => `減 $${a}`,
      badgeCombined: (a) => `兩程合共 $${a}`,
      badgeFixed: (a) => `付 $${a}`,
      badgeRebate: (a) => `回贈 $${a}`,
      toggleAria: '切換語言至英文 (English)',
    },
  };

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem('kmb_bbi_lang');
      if (saved === 'en' || saved === 'tc') return saved;
    } catch {
      // Ignore storage failures
    }
    return 'en';
  }

  const state = {
    lang: detectInitialLang(),
    passengerType: 'adult',
    paymentMethod: 'octopus',
    leg3Enabled: false,
    routeCache: {},
    bbiRules: [],
    bbiTotal: null,
    bbiRoute: '',
    bbiError: null,
    lastResult: null,
    metaStats: null,
  };

  const els = {
    langToggle: document.getElementById('lang-toggle'),
    datalist: document.getElementById('route-datalist'),
    leg1Route: document.getElementById('leg1-route'),
    leg1Dir: document.getElementById('leg1-dir'),
    leg1Stop: document.getElementById('leg1-stop'),
    leg1Chip: document.getElementById('leg1-fare-chip'),
    leg2Route: document.getElementById('leg2-route'),
    leg2Dir: document.getElementById('leg2-dir'),
    leg2Stop: document.getElementById('leg2-stop'),
    leg2Chip: document.getElementById('leg2-fare-chip'),
    leg3Card: document.getElementById('leg3-card'),
    leg3Route: document.getElementById('leg3-route'),
    leg3Dir: document.getElementById('leg3-dir'),
    leg3Stop: document.getElementById('leg3-stop'),
    toggleLeg3Btn: document.getElementById('toggle-leg3-btn'),
    removeLeg3Btn: document.getElementById('remove-leg3-btn'),
    addLegWrap: document.getElementById('add-leg-wrap'),
    minutes12: document.getElementById('minutes-12'),
    minutes23: document.getElementById('minutes-23'),
    bbiCountLabel: document.getElementById('bbi-count-label'),
    bbiFilter: document.getElementById('bbi-filter'),
    bbiList: document.getElementById('bbi-list'),
    totalPayable: document.getElementById('total-payable'),
    totalNormal: document.getElementById('total-normal'),
    savingsPill: document.getElementById('savings-pill'),
    breakdownList: document.getElementById('breakdown-list'),
    alerts: document.getElementById('alerts'),
    dataFootnote: document.getElementById('data-footnote'),
  };

  const t = () => I18N[state.lang];
  const money = (v) => `HK$${Number(v || 0).toFixed(2)}`;
  const pickName = (en, tc) => (state.lang === 'tc' ? (tc || en || '') : (en || tc || ''));

  function ruleBadge(rule) {
    const tr = t();
    const amt = Number(rule.amount).toFixed(1);
    switch (rule.discount_type) {
      case 'free': return { text: tr.badgeFree, cls: 'disc-badge free' };
      case 'discount': return { text: tr.badgeDiscount(amt), cls: 'disc-badge' };
      case 'combined_fare': return { text: tr.badgeCombined(amt), cls: 'disc-badge' };
      case 'fixed_fare': return { text: tr.badgeFixed(amt), cls: 'disc-badge' };
      case 'rebate': return { text: tr.badgeRebate(amt), cls: 'disc-badge rebate' };
      default: return { text: rule.discount_type, cls: 'disc-badge' };
    }
  }

  function translateMessage(msg, leg) {
    if (state.lang !== 'tc') return msg;
    const m = String(msg || '');
    if (m.startsWith('Same Octopus card or e-payment account')) {
      return '所有車程必須使用同一張八達通卡或同一電子支付帳戶。';
    }
    if (m.startsWith('KMB BBI discounts cannot be combined with KMB regional two-way')) {
      return '九巴轉乘優惠不可與九巴區域性雙向分段收費回贈同時使用。';
    }
    if (m.startsWith('Cash payments are NOT eligible')) {
      return '現金付款不適用於九巴巴士轉乘優惠。';
    }
    if (m.startsWith('The HK $2 Scheme')) {
      return '「$2 優惠計劃」（樂悠咭／殘疾人士八達通）只適用於八達通；已改以成人車資計算。';
    }
    if (m.startsWith('Effective 3 April 2026')) {
      return '2026 年 4 月 3 日起生效：$2 優惠計劃於扣除轉乘優惠後，成人車資 $10 或以下收 $2.00；高於 $10 收成人車資之 20%（四捨五入至最接近 $0.10）。';
    }
    if (m.startsWith('Auto-selected interchange stop section fare:')) {
      const stopName = (leg && (leg.boarding_stop_tc || leg.boarding_stop_en)) || '';
      const fareMatch = m.match(/\$([0-9.]+)/);
      const fareStr = fareMatch ? `$${fareMatch[1]}` : '';
      return `已自動選取建議轉車站分段收費：${stopName}${fareStr ? `（${fareStr}）` : ''}。`;
    }
    if (m.startsWith('Rebate of ')) {
      const amtMatch = m.match(/\$([0-9.]+)/);
      return `此程可獲 ${amtMatch ? `$${amtMatch[1]}` : ''} 車資回贈（以上顯示扣除回贈後之淨車資）。`;
    }
    if (m.startsWith('Condition: ')) {
      if (leg && leg.rule && leg.rule.spec_remark_tc) return `優惠條件：${leg.rule.spec_remark_tc}`;
      return `優惠條件：${m.slice('Condition: '.length)}`;
    }
    if (m.startsWith('KMB remark: ')) {
      if (leg && leg.rule && leg.rule.detail_tc) return `九巴備註：${leg.rule.detail_tc}`;
      return `九巴備註：${m.slice('KMB remark: '.length)}`;
    }
    if (m.startsWith('No KMB BBI discount rule found for ')) {
      const rest = m.slice('No KMB BBI discount rule found for '.length).replace(/\.$/, '');
      return `未能找到 ${rest} 的九巴轉乘優惠規則。`;
    }
    if (m.startsWith('Interchange discount not applied: ')) {
      const reasons = m.slice('Interchange discount not applied: '.length).replace(/\.$/, '').split('; ');
      const mapped = reasons.map((r) => {
        if (r === 'Paid in cash') return '使用現金付款';
        const sameM = r.match(/^Same route \((.+)\) interchange is not eligible$/);
        if (sameM) return `不可轉乘同一路線（${sameM[1]}）`;
        const timeM = r.match(/^Exceeded (\d+)-min interchange window \((\d+) min\)$/);
        if (timeM) return `超過 ${timeM[1]} 分鐘轉乘時限（輸入 ${timeM[2]} 分鐘）`;
        const chainM = r.match(/^Max successive interchange discounts \((\d+)\) already reached$/);
        if (chainM) return `已達最多連環轉乘優惠次數（${chainM[1]} 次）`;
        return r;
      });
      return `未套用轉乘優惠：${mapped.join('；')}。`;
    }
    const jointM = m.match(/^Route (.+) is jointly operated \((.+)\)\. E-payment/);
    if (jointM) {
      return `路線 ${jointM[1]} 為聯營路線（${jointM[2]}）。電子支付轉乘優惠只適用於兩程均由九巴或龍運營運的班次。`;
    }
    const nfM = m.match(/^Route (.+) not found in KMB\/LWB fare database/);
    if (nfM) {
      return `九巴／龍運車資資料庫未找到路線 ${nfM[1]}，暫以 $0.00 計算。`;
    }
    return m;
  }

  function applyStaticTranslations() {
    const tr = t();
    document.documentElement.lang = tr.htmlLang;
    document.title = tr.title;
    document.getElementById('app-title').textContent = tr.appTitle;
    document.getElementById('app-subtitle').textContent = tr.appSubtitle;
    document.getElementById('next-ctb').textContent = tr.next;
    document.getElementById('next-nlb').textContent = tr.next;
    document.getElementById('preset-label').textContent = tr.presetLabel;
    Object.entries(tr.presets).forEach(([k, text]) => {
      const el = document.getElementById(`preset-${k}`);
      if (el) el.textContent = text;
    });

    document.getElementById('leg1-step').textContent = tr.legStep(1);
    document.getElementById('leg2-step').textContent = tr.legStep(2);
    document.getElementById('leg3-step').textContent = tr.legStep(3);
    document.getElementById('leg1-heading').textContent = tr.leg1Heading;
    document.getElementById('leg2-heading').textContent = tr.leg2Heading;
    document.getElementById('leg3-heading').textContent = tr.leg3Heading;
    document.getElementById('leg1-route-label').textContent = tr.routeNo;
    document.getElementById('leg2-route-label').textContent = tr.routeNo;
    document.getElementById('leg3-route-label').textContent = tr.routeNo;
    els.leg1Route.placeholder = tr.route1Placeholder;
    els.leg2Route.placeholder = tr.route2Placeholder;
    els.leg3Route.placeholder = tr.route3Placeholder;
    document.getElementById('leg1-dir-label').textContent = tr.dir1Label;
    document.getElementById('leg2-dir-label').textContent = tr.dirLabel;
    document.getElementById('leg3-dir-label').textContent = tr.dirLabel;
    document.getElementById('leg1-stop-label').textContent = tr.stop1Label;
    const stop2Label = document.getElementById('leg2-stop-label');
    stop2Label.firstChild.textContent = tr.stop2Label;
    document.getElementById('leg2-stop-hint').textContent = tr.stop2Hint;
    document.getElementById('leg3-stop-label').textContent = tr.stop3Label;
    document.getElementById('transfer-gap-label').textContent = tr.transferGap;
    document.getElementById('transfer-min-unit').textContent = tr.minUnit;
    document.getElementById('gap23-label').textContent = tr.gap23;
    els.bbiFilter.placeholder = tr.bbiFilterPlaceholder;
    els.toggleLeg3Btn.textContent = tr.addLeg3;
    els.removeLeg3Btn.textContent = tr.remove;

    document.getElementById('pax-label').textContent = tr.paxLabel;
    document.getElementById('pax-adult').textContent = tr.paxAdult;
    document.getElementById('pax-student').textContent = tr.paxStudent;
    document.getElementById('pax-half').textContent = tr.paxHalf;
    document.getElementById('pax-2dol').textContent = tr.pax2dol;
    document.getElementById('pay-label').textContent = tr.payLabel;
    document.getElementById('pay-octopus').textContent = tr.payOctopus;
    document.getElementById('pay-epay').textContent = tr.payEpay;
    document.getElementById('pay-cash').textContent = tr.payCash;
    document.getElementById('total-label').textContent = tr.totalLabel;
    document.getElementById('normal-label').textContent = tr.normalLabel;
    document.getElementById('legend-title').textContent = tr.legendTitle;
    document.getElementById('lg-blank').textContent = tr.lgBlank;
    ['30', '60', '90', '120', '150'].forEach((m) => {
      document.querySelectorAll(`.lg-${m}`).forEach((el) => {
        el.textContent = tr.lgMin(m);
      });
    });

    if (state.metaStats) {
      els.dataFootnote.innerHTML = tr.footnoteLoaded(state.metaStats.rules, state.metaStats.routes);
    } else {
      els.dataFootnote.innerHTML = tr.footnoteFallback;
    }

    els.langToggle.setAttribute('aria-label', tr.toggleAria);
    els.langToggle.querySelectorAll('.lang-opt').forEach((span) => {
      span.classList.toggle('active', span.dataset.lang === state.lang);
    });
  }

  function updateLanguageInPlace() {
    applyStaticTranslations();
    // Re-label existing dropdown options while preserving selected values
    const r1 = els.leg1Route.value.trim().toUpperCase();
    const r2 = els.leg2Route.value.trim().toUpperCase();
    const r3 = els.leg3Route.value.trim().toUpperCase();

    if (state.routeCache[r1]) {
      const prevD1 = els.leg1Dir.value;
      const prevS1 = els.leg1Stop.value;
      populateDirections(els.leg1Dir, state.routeCache[r1], prevD1);
      populateStops(els.leg1Stop, state.routeCache[r1], els.leg1Dir, null, prevS1);
    }
    if (state.routeCache[r2]) {
      const prevD2 = els.leg2Dir.value;
      const prevS2 = els.leg2Stop.value;
      populateDirections(els.leg2Dir, state.routeCache[r2], prevD2);
      populateStops(els.leg2Stop, state.routeCache[r2], els.leg2Dir, t().autoStop, prevS2);
    }
    if (state.routeCache[r3]) {
      const prevD3 = els.leg3Dir.value;
      const prevS3 = els.leg3Stop.value;
      populateDirections(els.leg3Dir, state.routeCache[r3], prevD3);
      populateStops(els.leg3Stop, state.routeCache[r3], els.leg3Dir, t().autoStop, prevS3);
    }

    updateBbiCountLabel();
    renderBbiList();
    if (state.lastResult) renderResult(state.lastResult);
  }

  function updateBbiCountLabel() {
    const tr = t();
    if (!state.bbiRoute) {
      els.bbiCountLabel.textContent = tr.bbiDefaultLabel;
    } else if (state.bbiError) {
      els.bbiCountLabel.textContent = tr.bbiErrorLabel(state.bbiRoute);
    } else if (state.bbiTotal !== null) {
      els.bbiCountLabel.textContent = tr.bbiCountLabel(state.bbiTotal, state.bbiRoute);
    } else {
      els.bbiCountLabel.textContent = tr.bbiDefaultLabel;
    }
  }

  async function fetchJson(url, opts) {
    const res = await fetch(url, opts);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  async function loadRoute(routeNo) {
    const r = (routeNo || '').trim().toUpperCase();
    if (!r) return null;
    if (state.routeCache[r]) return state.routeCache[r];
    try {
      const data = await fetchJson(`/api/route/${encodeURIComponent(r)}`);
      state.routeCache[r] = data;
      return data;
    } catch {
      return null;
    }
  }

  function populateDirections(selectEl, data, preferDest) {
    const tr = t();
    selectEl.innerHTML = '';
    if (!data) return;
    const dirs = (data.bbi_directions && data.bbi_directions.length > 0)
      ? data.bbi_directions.map((d) => ({
          value: d.dest_en,
          label: `[${d.bound_key}] ${tr.dirTo(pickName(d.dest_en, d.dest_tc))} ${tr.bbiTag(d.rule_count)}`,
          variantKey: d.variant_key,
        }))
      : (data.variants || []).map((v) => ({
          value: v.dest_en,
          label: tr.dirTo(pickName(v.dest_en, v.dest_tc)),
          variantKey: v.key,
        }));

    dirs.forEach((d) => {
      const opt = document.createElement('option');
      opt.value = d.value;
      opt.textContent = d.label;
      opt.dataset.variantKey = d.variantKey || '';
      selectEl.appendChild(opt);
    });

    if (preferDest) {
      const target = preferDest.toUpperCase();
      const match = [...selectEl.options].find(
        (o) => o.value.toUpperCase().includes(target) || target.includes(o.value.toUpperCase())
      );
      if (match) selectEl.value = match.value;
    }
  }

  function populateStops(selectEl, data, dirSelectEl, autoLabel, preferStopId) {
    selectEl.innerHTML = '';
    if (autoLabel) {
      const autoOpt = document.createElement('option');
      autoOpt.value = '';
      autoOpt.textContent = autoLabel;
      selectEl.appendChild(autoOpt);
    }
    if (!data || !data.variants || data.variants.length === 0) return;

    const chosenOpt = dirSelectEl.options[dirSelectEl.selectedIndex];
    const variantKey = chosenOpt?.dataset?.variantKey;
    const chosenDest = (dirSelectEl.value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

    let variant = data.variants.find((v) => variantKey && v.key === variantKey);
    if (!variant && chosenDest) {
      variant = data.variants.find((v) =>
        v.dest_en.toUpperCase().replace(/[^A-Z0-9]/g, '').includes(chosenDest)
      );
    }
    if (!variant) variant = data.variants[0];

    variant.stops.forEach((s, idx) => {
      if (s.adult_fare === null || s.adult_fare === undefined) return;
      const opt = document.createElement('option');
      opt.value = s.stop_id;
      const stopName = state.lang === 'tc'
        ? `${s.name_tc || s.name_en}`
        : `${s.name_en}${s.name_tc ? ` (${s.name_tc})` : ''}`;
      opt.textContent = `${idx + 1}. ${stopName} — HK$${Number(s.adult_fare).toFixed(2)}`;
      selectEl.appendChild(opt);
    });

    if (preferStopId !== undefined && preferStopId !== null) {
      const exists = [...selectEl.options].some((o) => o.value === preferStopId);
      if (exists) selectEl.value = preferStopId;
    }
  }

  async function refreshBbiList() {
    const r1 = els.leg1Route.value.trim().toUpperCase();
    const d1 = els.leg1Dir.value;
    const q = els.bbiFilter.value.trim();
    state.bbiRoute = r1;
    if (!r1) {
      state.bbiRules = [];
      state.bbiTotal = 0;
      state.bbiError = null;
      updateBbiCountLabel();
      els.bbiList.innerHTML = `<div class="bbi-empty">${t().bbiEmptyEnter}</div>`;
      return;
    }
    try {
      const params = new URLSearchParams({ limit: '250' });
      if (d1) params.set('dest', d1);
      if (q) params.set('q', q);
      const data = await fetchJson(`/api/bbi/${encodeURIComponent(r1)}?${params}`);
      state.bbiRules = data.rules || [];
      state.bbiTotal = data.total;
      state.bbiError = null;
      updateBbiCountLabel();
      renderBbiList();
    } catch {
      state.bbiRules = [];
      state.bbiTotal = null;
      state.bbiError = true;
      updateBbiCountLabel();
      els.bbiList.innerHTML = `<div class="bbi-empty">${t().bbiEmptyError}</div>`;
    }
  }

  function renderBbiList() {
    const tr = t();
    if (!state.bbiRoute) {
      els.bbiList.innerHTML = `<div class="bbi-empty">${tr.bbiEmptyEnter}</div>`;
      return;
    }
    if (state.bbiError) {
      els.bbiList.innerHTML = `<div class="bbi-empty">${tr.bbiEmptyError}</div>`;
      return;
    }
    const activeR2 = els.leg2Route.value.trim().toUpperCase();
    const activeD2 = els.leg2Dir.value.trim().toUpperCase();
    if (state.bbiRules.length === 0) {
      els.bbiList.innerHTML = `<div class="bbi-empty">${tr.bbiEmptyFilter}</div>`;
      return;
    }
    els.bbiList.innerHTML = '';
    state.bbiRules.slice(0, 120).forEach((rule) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isSelected = rule.second_route === activeR2 &&
        (!activeD2 || rule.second_dest_en.toUpperCase().includes(activeD2) || activeD2.includes(rule.second_dest_en.toUpperCase()));
      btn.className = `bbi-item${isSelected ? ' selected' : ''}`;
      const badge = ruleBadge(rule);
      const destText = pickName(rule.second_dest_en, rule.second_dest_tc);
      const stopText = pickName(rule.xchange_en, rule.xchange_tc) || tr.anyEligibleStop;
      btn.innerHTML = `
        <div class="bbi-item-top">
          <span class="route-badge">${rule.second_route}</span>
          <span class="${badge.cls}">${badge.text}</span>
        </div>
        <div class="bbi-item-dest">→ ${destText}</div>
        <div class="bbi-item-stop">${stopText} · ${tr.lgMin(rule.time_limit_min)}</div>
      `;
      btn.addEventListener('click', async () => {
        els.leg2Route.value = rule.second_route;
        const d2 = await loadRoute(rule.second_route);
        populateDirections(els.leg2Dir, d2, rule.second_dest_en);
        populateStops(els.leg2Stop, d2, els.leg2Dir, t().autoStop);
        renderBbiList();
        await calculate();
      });
      els.bbiList.appendChild(btn);
    });
  }

  async function calculate() {
    const r1 = els.leg1Route.value.trim().toUpperCase();
    const r2 = els.leg2Route.value.trim().toUpperCase();
    if (!r1) return;

    const legs = [
      {
        route: r1,
        dest: els.leg1Dir.value || null,
        boarding_stop_id: els.leg1Stop.value || null,
      },
    ];
    if (r2) {
      legs.push({
        route: r2,
        dest: els.leg2Dir.value || null,
        boarding_stop_id: els.leg2Stop.value || null,
        minutes_since_prev_leg: els.minutes12.value === '' ? null : Number(els.minutes12.value),
      });
    }
    if (state.leg3Enabled && els.leg3Route.value.trim()) {
      legs.push({
        route: els.leg3Route.value.trim().toUpperCase(),
        dest: els.leg3Dir.value || null,
        boarding_stop_id: els.leg3Stop.value || null,
        minutes_since_prev_leg: els.minutes23.value === '' ? null : Number(els.minutes23.value),
      });
    }

    try {
      const res = await fetchJson('/api/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          operator: 'kmb',
          passenger_type: state.passengerType,
          payment_method: state.paymentMethod,
          legs,
        }),
      });
      state.lastResult = res;
      renderResult(res);
    } catch (err) {
      els.alerts.innerHTML = `<div class="alert">${err.message}</div>`;
    }
  }

  function renderResult(res) {
    const tr = t();
    els.totalPayable.textContent = money(res.total_after_bbi_passenger);
    els.totalNormal.textContent = money(res.total_normal_passenger);

    const saved = Number(res.total_savings_passenger || 0);
    if (saved > 0) {
      els.savingsPill.textContent = tr.saved(money(saved));
      els.savingsPill.classList.remove('none');
    } else {
      els.savingsPill.textContent = tr.noDiscount;
      els.savingsPill.classList.add('none');
    }

    if (res.legs[0]) els.leg1Chip.textContent = money(res.legs[0].passenger_fare_after_bbi);
    els.leg2Chip.textContent = res.legs[1] ? money(res.legs[1].passenger_fare_after_bbi) : '—';

    els.breakdownList.innerHTML = '';
    const allWarnings = (res.warnings || []).map((w) => translateMessage(w, null));
    const allNotes = (res.notes || []).map((n) => translateMessage(n, null));

    res.legs.forEach((leg) => {
      const div = document.createElement('div');
      div.className = 'bd-leg';
      const discounted = Number(leg.passenger_discount) > 0;
      const destLabel = pickName(leg.dest_en, leg.dest_tc);
      const boardLabel = state.lang === 'tc'
        ? (leg.boarding_stop_tc || leg.boarding_stop_en || '—')
        : `${leg.boarding_stop_en || '—'}${leg.boarding_stop_tc ? ` (${leg.boarding_stop_tc})` : ''}`;

      const ruleHtml = leg.rule
        ? (leg.eligible
            ? `<div class="bd-rule">${tr.ruleApplied(
                ruleBadge(leg.rule).text,
                pickName(leg.rule.xchange_en, leg.rule.xchange_tc) || tr.anyEligibleStop,
                tr.windowLabel(leg.rule.time_limit_min),
                leg.rule.max_change > 1 ? ` · ${tr.chainMax(leg.rule.max_change)}` : ''
              )}</div>`
            : `<div class="bd-rule ineligible">${tr.ruleNotApplied(ruleBadge(leg.rule).text)}</div>`)
        : '';

      div.innerHTML = `
        <div class="bd-row">
          <div class="bd-title">
            <span class="route-badge">${leg.route}</span>
            <span>${tr.legWord(leg.leg_number)} → ${destLabel}</span>
          </div>
          <div class="bd-price">
            ${discounted ? `<span class="bd-strike">${money(leg.normal_passenger_fare)}</span>` : ''}
            ${money(leg.passenger_fare_after_bbi)}
          </div>
        </div>
        <div class="bd-sub">${tr.boardLabel} ${boardLabel} · ${tr.adultRef(money(leg.adult_fare_after_bbi))}</div>
        ${ruleHtml}
      `;
      els.breakdownList.appendChild(div);
      (leg.warnings || []).forEach((w) => allWarnings.push(`${tr.legWord(leg.leg_number)}：${translateMessage(w, leg)}`));
      (leg.notes || []).forEach((n) => allNotes.push(`${tr.legWord(leg.leg_number)}：${translateMessage(n, leg)}`));
    });

    els.alerts.innerHTML = '';
    allWarnings.forEach((w) => {
      const el = document.createElement('div');
      el.className = 'alert';
      el.textContent = w;
      els.alerts.appendChild(el);
    });
    allNotes.slice(0, 3).forEach((n) => {
      const el = document.createElement('div');
      el.className = 'alert note';
      el.textContent = n;
      els.alerts.appendChild(el);
    });
  }

  async function applyPreset(r1, d1, r2, d2, minutes = 30) {
    els.leg1Route.value = r1;
    els.leg2Route.value = r2;
    els.minutes12.value = minutes;
    const [data1, data2] = await Promise.all([loadRoute(r1), loadRoute(r2)]);
    populateDirections(els.leg1Dir, data1, d1);
    populateStops(els.leg1Stop, data1, els.leg1Dir);
    populateDirections(els.leg2Dir, data2, d2);
    populateStops(els.leg2Stop, data2, els.leg2Dir, t().autoStop);
    await refreshBbiList();
    await calculate();
  }

  async function bindEvents() {
    els.langToggle.addEventListener('click', () => {
      state.lang = state.lang === 'en' ? 'tc' : 'en';
      try {
        localStorage.setItem('kmb_bbi_lang', state.lang);
      } catch {
        // Ignore storage errors
      }
      updateLanguageInPlace();
    });

    els.leg1Route.addEventListener('change', async () => {
      const d = await loadRoute(els.leg1Route.value);
      populateDirections(els.leg1Dir, d);
      populateStops(els.leg1Stop, d, els.leg1Dir);
      await refreshBbiList();
      await calculate();
    });
    els.leg1Dir.addEventListener('change', async () => {
      const d = await loadRoute(els.leg1Route.value);
      populateStops(els.leg1Stop, d, els.leg1Dir);
      await refreshBbiList();
      await calculate();
    });
    els.leg1Stop.addEventListener('change', calculate);

    els.leg2Route.addEventListener('change', async () => {
      const d = await loadRoute(els.leg2Route.value);
      populateDirections(els.leg2Dir, d);
      populateStops(els.leg2Stop, d, els.leg2Dir, t().autoStop);
      renderBbiList();
      await calculate();
    });
    els.leg2Dir.addEventListener('change', async () => {
      const d = await loadRoute(els.leg2Route.value);
      populateStops(els.leg2Stop, d, els.leg2Dir, t().autoStop);
      renderBbiList();
      await calculate();
    });
    els.leg2Stop.addEventListener('change', calculate);

    els.leg3Route.addEventListener('change', async () => {
      const d = await loadRoute(els.leg3Route.value);
      populateDirections(els.leg3Dir, d);
      populateStops(els.leg3Stop, d, els.leg3Dir, t().autoStop);
      await calculate();
    });
    els.leg3Dir.addEventListener('change', async () => {
      const d = await loadRoute(els.leg3Route.value);
      populateStops(els.leg3Stop, d, els.leg3Dir, t().autoStop);
      await calculate();
    });
    els.leg3Stop.addEventListener('change', calculate);

    els.minutes12.addEventListener('input', calculate);
    els.minutes23.addEventListener('input', calculate);

    let filterTimer;
    els.bbiFilter.addEventListener('input', () => {
      clearTimeout(filterTimer);
      filterTimer = setTimeout(refreshBbiList, 160);
    });

    els.toggleLeg3Btn.addEventListener('click', () => {
      state.leg3Enabled = true;
      els.leg3Card.classList.remove('hidden');
      els.addLegWrap.style.display = 'none';
    });
    els.removeLeg3Btn.addEventListener('click', async () => {
      state.leg3Enabled = false;
      els.leg3Card.classList.add('hidden');
      els.addLegWrap.style.display = '';
      await calculate();
    });

    document.querySelectorAll('#pax-toggle .seg-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        document.querySelectorAll('#pax-toggle .seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.passengerType = btn.dataset.val;
        await calculate();
      });
    });

    document.querySelectorAll('#pay-toggle .seg-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        document.querySelectorAll('#pay-toggle .seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.paymentMethod = btn.dataset.val;
        await calculate();
      });
    });

    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const key = btn.dataset.preset;
        if (key === '33-38') await applyPreset('33', 'TSUEN WAN WEST', '38', 'KWAI SHING', 35);
        else if (key === '1-296D') await applyPreset('1', 'STAR FERRY', '296D', 'KOWLOON STATION', 25);
        else if (key === '6-296D') await applyPreset('6', 'STAR FERRY', '296D', 'KOWLOON STATION', 20);
        else if (key === '59X-59M') await applyPreset('59X', 'TUEN MUN', '59M', 'TUEN MUN PIER', 20);
        else if (key === 'A41-FREE') await applyPreset('A41', 'SHEK MUN', '81K', 'SUI WO', 30);
      });
    });
  }

  async function init() {
    applyStaticTranslations();
    try {
      const [metaData, routesData] = await Promise.all([
        fetchJson('/api/meta'),
        fetchJson('/api/routes?limit=800'),
      ]);
      els.datalist.innerHTML = (routesData.routes || [])
        .map((r) => `<option value="${r.route}">${r.orig_en} ↔ ${r.dest_en}</option>`)
        .join('');
      const bs = metaData?.meta?.bbi_stats;
      if (bs) {
        state.metaStats = bs;
        els.dataFootnote.innerHTML = t().footnoteLoaded(bs.rules, bs.routes);
      }
    } catch {
      // Non-fatal
    }
    await bindEvents();
    await applyPreset('33', 'TSUEN WAN WEST', '38', 'KWAI SHING', 35);
  }

  init();
})();
