(function () {
  'use strict';
  var doc = document;
  doc.documentElement.classList.add('js');

  // Mobile menu
  var t = doc.getElementById('nav-toggle'), n = doc.getElementById('mobile-nav');
  function setMenu(open) {
    n.hidden = !open;
    t.setAttribute('aria-expanded', String(open));
    t.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
  }
  t.addEventListener('click', function () { setMenu(n.hidden); });
  n.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });

  // Scroll reveal
  var items = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }

  doc.getElementById('yr').textContent = new Date().getFullYear();

  // Pick service from card
  var service = doc.getElementById('service');
  doc.querySelectorAll('[data-service]').forEach(function (a) {
    a.addEventListener('click', function () { service.value = a.getAttribute('data-service'); });
  });

  // Booking form -> WhatsApp
  var form = doc.getElementById('book'), ok = doc.getElementById('ok');
  function setErr(id, msg) {
    var f = doc.getElementById(id), p = doc.getElementById(id + '-e');
    if (msg) { p.querySelector('span').textContent = msg; p.hidden = false; f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', id + '-e'); }
    else { p.hidden = true; f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); }
    return !!msg;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault(); ok.textContent = '';
    var v = function (id) { return doc.getElementById(id).value.trim(); };
    var phone = v('phone').replace(/[\s-]/g, '');
    var bad = [
      setErr('name', v('name').length < 2 ? 'اكتب اسمك (حرفان على الأقل).' : ''),
      setErr('phone', /^(05\d{8}|\+?9665\d{8}|009665\d{8})$/.test(phone) ? '' : 'اكتب رقم جوال سعودي صحيحًا، مثل 05XXXXXXXX.'),
      setErr('oven', v('oven') ? '' : 'اختر نوع الفرن.'),
      setErr('service', v('service') ? '' : 'اختر الخدمة المطلوبة.')
    ];
    if (bad.some(Boolean)) { var f = form.querySelector('[aria-invalid="true"]'); if (f) f.focus(); return; }
    var lines = ['السلام عليكم، أرغب بطلب صيانة من شركة رواد المنزل:', 'الاسم: ' + v('name'), 'رقم الجوال: ' + phone, 'نوع الفرن: ' + v('oven'), 'الخدمة المطلوبة: ' + v('service')];
    if (v('notes')) lines.push('تفاصيل إضافية: ' + v('notes'));
    window.open('https://wa.me/966539044327?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    ok.textContent = 'تم تجهيز طلبك وفتح واتساب لإرساله.';
  });
})();
