const D = window.DATA;
const fmt = n => n.toLocaleString('en-US');
const priceHTML = (n, cls = '') => `<span class="price ${cls}"><span class="num">${fmt(n)}</span><span class="cur">ج.م</span></span>`;
const S = (p, w = 1.7) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I = {
  search: S('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/>'),
  cart: S('<path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
  heart: S('<path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9Z"/>'),
  home: S('<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'),
  grid: S('<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>'),
  user: S('<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.6-3.4 3.4-5.2 7-5.2s6.4 1.8 7 5.2"/>'),
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.5 9.8l5.9-.8z"/></svg>',
  chev: S('<path d="m14 6-6 6 6 6"/>', 2),
  arrowL: S('<path d="M15 6l-6 6 6 6"/>', 2),
  arrowR: S('<path d="m9 6 6 6-6 6"/>', 2),
  plus: S('<path d="M12 5v14M5 12h14"/>', 2),
  truck: S('<path d="M3 16V6h11v10"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/>'),
  shield: S('<path d="M12 3.5 19 6v6c0 4-3 6.6-7 8.5-4-1.9-7-4.5-7-8.5V6z"/><path d="m9 12 2 2 4-4"/>'),
  clock: S('<circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 1.8"/>'),
  gift: S('<rect x="3.5" y="8.5" width="17" height="12" rx="2.5"/><path d="M3.5 12.5h17M12 8.5V20.5"/><path d="M12 8.5C10 8.5 7.5 7.4 7.5 5.6A2.1 2.1 0 0 1 11.3 4c1 1 1.7 4.5 1.7 4.5s.7-3.5 1.7-4.5a2.1 2.1 0 0 1 3.8 1.6c0 1.8-2.5 2.9-4.5 2.9"/>'),
  card: S('<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h4"/>'),
  cash: S('<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 12h.01M18 12h.01"/>'),
  phone: S('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>'),
  bank: S('<path d="M3.5 10 12 4.5 20.5 10"/><path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 20.5h18"/>'),
  send: S('<path d="M4 12 20 5l-6.5 15-2.2-6.3z"/>', 1.8),
  spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z"/><path d="M18.5 15.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z"/></svg>',
  wa: '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.36.68 4.55 1.86 6.4L4 29l7.74-1.82a12 12 0 0 0 4.3.8C22.68 27.98 28 22.6 28 15.96 28 9.32 22.68 3 16.04 3zm0 21.9c-1.4 0-2.74-.28-3.96-.8l-.6-.26-4.6 1.08 1.1-4.44-.3-.62a9.86 9.86 0 0 1-1.5-5.22c0-5.5 4.46-9.94 9.96-9.94 5.5 0 9.9 4.44 9.9 9.94 0 5.5-4.4 9.9-9.9 9.9z"/><path d="M22.1 18.2c-.3-.16-1.9-.94-2.2-1.04-.3-.12-.52-.16-.74.16-.22.32-.86 1.04-1.06 1.26-.2.22-.4.24-.7.08-.3-.16-1.3-.48-2.48-1.54-.92-.82-1.54-1.84-1.72-2.14-.18-.32-.02-.5.14-.66.14-.14.3-.36.46-.54.14-.18.2-.3.3-.5.1-.2.04-.38-.02-.54-.06-.16-.74-1.78-1.02-2.42-.26-.62-.54-.54-.74-.54h-.62c-.22 0-.58.08-.88.4-.3.32-1.14 1.1-1.14 2.68 0 1.58 1.16 3.1 1.32 3.32.16.22 2.26 3.46 5.48 4.72 3.22 1.26 3.22.84 3.8.78.58-.06 1.9-.76 2.16-1.5.26-.74.26-1.38.18-1.5-.08-.14-.28-.22-.58-.38z"/></svg>',
  cell: '<svg viewBox="0 0 18 12" width="16" height="11" fill="currentColor"><rect x="0" y="7" width="3" height="5" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>',
  wifi: '<svg viewBox="0 0 20 14" width="15" height="11" fill="currentColor"><path d="M10 12.6 7.6 10a3.4 3.4 0 0 1 4.8 0zM5.2 7.6 3.6 6a9 9 0 0 1 12.8 0l-1.6 1.6a6.7 6.7 0 0 0-9.6 0zM2 4.4 0 2.6a13.6 13.6 0 0 1 20 0l-2 1.8A11 11 0 0 0 2 4.4z"/></svg>',
  batt: '<svg viewBox="0 0 26 12" width="24" height="11"><rect x="0.5" y="0.5" width="21" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="17" height="8" rx="2" fill="currentColor"/><path d="M23 4.2v3.6c1.2-.3 1.7-1 1.7-1.8s-.5-1.5-1.7-1.8z" fill="currentColor" opacity=".5"/></svg>'
};

const statusBar = () => `<div class="status"><span>9:41</span><span class="icons">${I.cell}${I.wifi}${I.batt}</span></div>`;
const tabbar = active => `<div class="tabbar">
  <div class="tab ${active === 'home' ? 'on' : ''}">${I.home}<span>الرئيسية</span>${active === 'home' ? '<span class="dot"></span>' : ''}</div>
  <div class="tab ${active === 'occ' ? 'on' : ''}">${I.gift}<span>المناسبات</span>${active === 'occ' ? '<span class="dot"></span>' : ''}</div>
  <div class="tab">${I.search}<span>بحث</span></div>
  <div class="tab">${I.heart}<span>المفضلة</span></div>
  <div class="tab">${I.user}<span>حسابي</span></div>
</div>`;
const fabs = () => `<div class="fabs"><div class="fab-ai">${I.spark}</div><div class="fab-wa">${I.wa}</div></div>`;
const topbar = () => `<div class="top">
  <div class="brand"><div class="logo">ل</div><div><div class="mark">لفّة</div><div class="sub">هدايا بتتحكي</div></div></div>
  <div class="top-actions"><div class="icon-btn">${I.search}</div><div class="icon-btn">${I.cart}<span class="badge">1</span></div></div>
</div>`;

const card = p => `<div class="card">
  <div class="ph"><img src="${p.img}">${p.old ? '<span class="tag sale">خصم</span>' : (p.tag ? `<span class="tag">${p.tag}</span>` : '')}<span class="fav">${I.heart}</span></div>
  <div class="nm">${p.name}</div>
  <div class="prow">${priceHTML(p.price)}<span class="rate">${I.star}${p.rating}</span></div>
</div>`;

const screens = {};

screens.home = () => {
  const best = D.products.filter(p => p.price < 900).slice(0, 4);
  return `<div id="app">${statusBar()}${topbar()}
  <div class="hero">
    <img src="${D.im('gift_box_wrapped_ribbon', 0)}">
    <div class="grad"></div>
    <div class="body">
      <span class="eyebrow">توصيل نفس اليوم داخل القاهرة</span>
      <h1>هدية تفرح<br>من أول نظرة</h1>
      <span class="cta">اختار مناسبتك ${I.arrowL}</span>
    </div>
  </div>
  <div class="occrow">
    ${D.occ.slice(0, 5).map(o => `<div class="occt"><div class="ph"><img src="${D.im(o.folder, 2)}"><div class="ov"></div></div><div class="lb">${o.name}</div></div>`).join('')}
  </div>
  <div class="sec"><h2>هدايا حسب ميزانيتك</h2><span class="more">${D.products.length} هدية</span></div>
  <div class="budget">
    ${D.budgets.map((b, i) => `<div class="bp ${i === 1 ? 'on' : ''}"><b>${b.label}</b><small>${D.products.filter(p => p.price >= b.min && p.price < b.max).length} هدية</small></div>`).join('')}
  </div>
  <div class="sec"><h2>الأكثر طلباً</h2><span class="more">كل الهدايا ${I.arrowL}</span></div>
  <div class="hscroll">${best.map(p => card(p)).join('')}</div>
  <div style="height:104px"></div>
  ${tabbar('home')}${fabs()}</div>`;
};

screens.occ = () => `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:8px">
    <div class="icon-btn">${I.arrowR}</div>
    <div class="brand"><div class="mark" style="font-size:19px">تصفح بالمناسبة</div></div>
    <div class="top-actions"><div class="icon-btn">${I.search}</div></div>
  </div>
  <div class="occgrid">
    ${D.occ.map((o, i) => `<div class="occcard" style="${i === 6 ? 'grid-column: span 2;height:120px' : ''}">
      <img src="${o.id === 'thanks' ? 'imgs/pexels_photo_greeting_card_envelope/8716065.jpg' : o.id === 'grad' ? 'imgs/pexels_photo_graduation_gift/7713354.jpg' : D.im(o.folder, 4)}"><div class="ov"></div>
      <div class="lb"><b>${o.name}</b><small>${D.products.filter(p => p.occs.includes(o.id)).length} هدية</small></div>
    </div>`).join('')}
  </div>
  ${tabbar('occ')}${fabs()}</div>`;

screens.list = () => {
  const items = D.products.filter(p => p.price >= 600 && p.price < 1000);
  return `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:6px">
    <div class="icon-btn">${I.arrowR}</div>
    <div class="brand"><div><div class="mark" style="font-size:18px">هدايا من 600 لـ 1000 ج.م</div><div class="sub">${items.length} هدية مناسبة</div></div></div>
    <div class="top-actions"><div class="icon-btn">${I.cart}<span class="badge">1</span></div></div>
  </div>
  <div class="chips">
    ${D.budgets.map((b, i) => `<div class="chip ${i === 2 ? 'on' : ''}">${b.label}</div>`).join('')}
  </div>
  <div class="chips" style="padding-top:8px">
    <div class="chip on">كل المناسبات</div><div class="chip">عيد ميلاد</div><div class="chip">زفاف</div><div class="chip">مولود</div>
  </div>
  <div class="head-row">
    <div class="sel">الترتيب: الأكثر مبيعاً ${I.chev}</div>
    <div class="sel">تغليف ${I.chev}</div>
    <span class="count">${items.length} نتيجة</span>
  </div>
  <div class="grid" style="padding-top:10px">${items.slice(0, 4).map(p => card(p)).join('')}</div>
  <div class="morebtn">شوف ${items.length - 4} هدية تانية ${I.arrowL}</div>
  <div style="height:104px"></div>
  ${tabbar('occ')}${fabs()}</div>`;
};

screens.product = () => {
  const p = D.products[1];
  return `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:8px">
    <div class="icon-btn">${I.arrowR}</div>
    <div class="top-actions"><div class="icon-btn">${I.heart}</div><div class="icon-btn">${I.cart}<span class="badge">1</span></div></div>
  </div>
  <div class="gal">
    <img src="${p.img}">
    <span class="cnt" dir="ltr">1 / 4</span>
    <div class="dots"><i class="on"></i><i></i><i></i><i></i></div>
  </div>
  <div class="pd">
    <div class="kick"><span>رومانسي</span><span>•</span><span class="rate">${I.star} 4.9 (218 تقييم)</span><span style="margin-inline-start:auto;color:var(--accent);font-weight:700">جاهزة للتوصيل</span></div>
    <h1>بوكس شوكولاتة بلجيكي 24 قطعة</h1>
    <div class="prices">${priceHTML(620)}<span class="old">750 ج.م</span><span class="save">توفير 130 ج.م</span></div>
    <div class="box-in">
      <div class="h">البوكس فيه</div>
      <div class="it"><span class="d"></span>24 قطعة شوكولاتة بلجيكي (حليب، داكن، بندق)</div>
      <div class="it"><span class="d"></span>كارت إهداء مكتوب بخط اليد</div>
      <div class="it"><span class="d"></span>تغليف حرير بلون من اختيارك + شريطة</div>
    </div>
    <div class="opts">
      <div class="opt on">${I.gift} تغليف فاخر</div>
      <div class="opt">${I.card} كارت بخط اليد</div>
      <div class="opt">${I.clock} نفس اليوم</div>
    </div>
    <div class="rows">
      <div class="row">${I.truck}<span>توصيل <b>نفس اليوم</b> لو الأوردر قبل 4 العصر</span></div>
      <div class="row">${I.shield}<span>لو الهدية مش عاجبة، <b>استبدال مجاني</b> خلال 48 ساعة</span></div>
    </div>
  </div>
  <div class="buybar">
    <div class="btn wa">${I.wa}</div>
    <div class="btn">${I.cart} أضف للسلة • 620 ج.م</div>
  </div></div>`;
};

screens.cart = () => {
  const items = [D.products[1], D.products[2]];
  const sub = items.reduce((s, p) => s + p.price, 0);
  return `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:10px">
    <div class="brand"><div><div class="mark" style="font-size:19px">سلة الهدايا</div><div class="sub">2 هدية</div></div></div>
    <div class="top-actions"><div class="icon-btn">${I.arrowR}</div></div>
  </div>
  <div style="padding:0 20px">
    ${items.map(p => `<div class="citem"><img src="${p.img}"><div class="i"><div><div class="n">${p.name}</div><div class="m">تغليف حرير • كارت إهداء</div></div><div style="display:flex;align-items:center;justify-content:space-between"><div class="qty" dir="ltr"><span class="s">−</span>1<span class="s">+</span></div>${priceHTML(p.price)}</div></div></div>`).join('')}
    <div class="rows" style="margin:2px 0 10px">
      <div class="row">${I.gift}<span>تغليف هدايا فاخر <b>+ 40 ج.م</b></span><span style="margin-inline-start:auto;color:var(--accent);font-weight:700">مضاف</span></div>
      <div class="row">${I.card}<span>كارت إهداء بخط اليد <b>مجاناً</b></span><span style="margin-inline-start:auto;color:var(--accent);font-weight:700">مضاف</span></div>
    </div>
    <div class="coupon"><div class="f">كود الخصم</div><div class="b">تطبيق</div></div>
    <div class="sum">
      <div class="l"><span>المجموع الفرعي</span><span>${fmt(sub)} ج.م</span></div>
      <div class="l"><span>التغليف</span><span>40 ج.م</span></div>
      <div class="l"><span>التوصيل</span><span style="color:var(--accent)">مجاني</span></div>
      <div class="l total"><span>الإجمالي</span><span>${fmt(sub + 40)} ج.م</span></div>
    </div>
    <div class="rows" style="margin-top:12px">
      <div class="row">${I.clock}<span>لو الأوردر قبل <b>4 العصر</b> التوصيل نفس اليوم</span></div>
      <div class="row">${I.card}<span>هتكتب <b>نص كارت الإهداء</b> في الخطوة الجاية</span></div>
    </div>
  </div>
  <div class="buybar"><div class="btn">إتمام الشراء • ${fmt(sub + 40)} ج.م</div></div>
  </div>`;
};

screens.checkout = () => `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:10px">
    <div class="brand"><div class="mark" style="font-size:19px">إتمام الطلب</div></div>
    <div class="top-actions"><div class="icon-btn">${I.arrowR}</div></div>
  </div>
  <div style="padding:0 20px">
    <div class="sum">
      <div class="l" style="align-items:flex-start"><span>بيانات المستلم</span><span style="color:var(--muted);font-size:10.5px">تعديل</span></div>
      <div style="font-size:12px;font-weight:500;line-height:1.65;padding-top:2px">سارة محمد • 011 2345 6789<br>شارع 9، المقطم، القاهرة</div>
    </div>
    <div class="label">موعد التوصيل</div>
    <div class="pay"><div class="pm on">السبت 19 ديسمبر<br><span style="font-size:9px;color:var(--muted)">10 ص – 2 م</span></div><div class="pm">الأحد 20 ديسمبر<br><span style="font-size:9px;color:var(--muted)">2 م – 6 م</span></div></div>
    <div class="label">نص كارت الإهداء</div>
    <div class="sum" style="padding:12px 14px">
      <div style="font-size:11.5px;line-height:1.7;color:var(--ink-2)">كل سنة وانتي طيبة يا ماما، بحبك أكتر من أي حاجة.<br><span style="color:var(--muted);font-size:10.5px">— من محمد</span></div>
    </div>
    <div class="label">طريقة الدفع</div>
    <div class="pay"><div class="pm on"><span class="g">${I.cash}</span>عند الاستلام</div><div class="pm"><span class="g">${I.phone}</span>فودافون كاش</div><div class="pm"><span class="g">${I.bank}</span>فوري</div></div>
    <div class="sum" style="margin-top:12px">
      <div class="l"><span>2 هدية + تغليف</span><span>2,110 ج.م</span></div>
      <div class="l"><span>التوصيل</span><span style="color:var(--accent)">مجاني</span></div>
      <div class="l total"><span>الإجمالي</span><span>2,110 ج.م</span></div>
    </div>
    <div class="rows" style="margin-top:12px">
      <div class="row">${I.gift}<span>التغليف والكارت <b>مشمولين</b> في السعر</span></div>
      <div class="row">${I.clock}<span>هيوصلك SMS وواتساب <b>بتأكيد الطلب</b></span></div>
    </div>
  </div>
  <div class="buybar"><div class="btn">${I.shield} تأكيد الطلب</div></div>
  ${fabs()}</div>`;

screens.ai = () => `<div id="app">${statusBar()}
  <div class="top" style="padding-bottom:4px">
    <div class="icon-btn">${I.arrowR}</div>
    <div class="brand"><div class="mark" style="font-size:17px">مساعد لفّة</div></div>
    <div class="top-actions"><div class="icon-btn">${I.phone}</div></div>
  </div>
  <div class="chat-head">
    <div class="av">${I.spark}</div>
    <div><div class="nm">مساعد لفّة</div><div class="st">متصل • بيرد في ثواني</div></div>
  </div>
  <div class="msgs">
    <div class="msg bot">أهلاً بيك، أنا مساعد لفّة. قولي المناسبة والميزانية وأنا أرشحلك هدايا جاهزة.</div>
    <div class="msg me">عايز هدية لماما في عيد ميلادها، ميزانيتي حوالي 700 جنيه</div>
    <div class="msg bot">تمام! عيد ميلاد + ميزانية 700 ج.م — دي 3 اقتراحات مناسبة، وكلها بتتغلف وتوصل بنفس اليوم:</div>
    <div class="sugg">
      ${[D.products[15], D.products[31], D.products[4]].map(p => `<div class="s"><img src="${p.img}"><div class="t">${p.name}<div style="margin-top:3px">${priceHTML(p.price)}</div></div><div class="add">${I.plus}</div></div>`).join('')}
    </div>
    <div style="display:flex;gap:7px;flex-wrap:wrap;padding-top:2px">
      <span class="chip">تحت 500 ج.م</span><span class="chip">هدية زفاف</span><span class="chip">توزيعات</span><span class="chip">توصيل بكرة</span>
    </div>
  </div>
  <div class="inputbar"><div class="f">اكتب رسالتك…</div><div class="send">${I.send}</div></div>
  </div>`;

function render() {
  const s = new URLSearchParams(location.search).get('s') || 'home';
  document.getElementById('app').outerHTML = (screens[s] || screens.home)();
}
render();
