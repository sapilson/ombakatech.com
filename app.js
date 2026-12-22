(function () {
  var EMAIL = 'adaldinosapi@gmail.com';

  // Header shadow on scroll
  var header = document.querySelector('.header');
  var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var mnav = document.getElementById('mobile-nav');
  function setMenu(open) {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mnav.hidden = !open;
  }
  btn.addEventListener('click', function () { setMenu(mnav.hidden); });
  mnav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

  // Need finder
  var answers = {
    audit: { need: 'assessment', title: 'Security risk assessment',
      body: 'We review how your business is set up today and give you a short, clear report you can share with clients, insurers, or partners.',
      list: ['Review of accounts, devices, network, and data', 'Risks ranked by impact and cost to fix', 'Leadership-ready summary and action plan'] },
    phish: { need: 'team', title: 'Security awareness training',
      body: 'Ombaka Tech Academy trains your staff to spot scams and phishing, with short, practical sessions built around real examples.',
      list: ['Live or online sessions for all staff', 'Practice phishing exercises', 'Simple habits people actually keep'] },
    cloud: { need: 'cloud', title: 'Cloud and AI security',
      body: 'We help you set up Microsoft 365, Google Workspace, AWS, or Azure securely, and adopt AI tools without exposing your data.',
      list: ['Secure identity, login, and access settings', 'Backup and data protection review', 'AI acceptable-use policy and safe tool choices'] },
    compliance: { need: 'compliance', title: 'Compliance readiness',
      body: 'We compare where you are against the rules you need to meet and build a practical path to get there.',
      list: ['Gap analysis against NIST CSF, HIPAA, PCI DSS, or CMMC', 'Written policies and procedures', 'Evidence checklist for audits'] },
    noit: { need: 'vciso', title: 'Virtual security lead (vCISO)',
      body: 'Get experienced security leadership on a part-time basis, so someone owns the plan without a full-time salary.',
      list: ['Monthly security plan and check-ins', 'Vendor and tool guidance', 'A trusted contact when questions come up'] },
    infra: { need: 'infrastructure', title: 'Fiber, physical infrastructure, and data center',
      body: 'We coordinate the physical layer, from fiber and cabling to data center space and power, and connect it to your cloud and security plan.',
      list: ['Project coordination for fiber and network builds', 'Data center planning and development', 'A clear path from physical layer to cloud'] },
    procure: { need: 'procurement', title: 'Procurement and supply chain',
      body: 'We source network, server, security, and data center equipment for customers around the world, from vendor selection to delivery.',
      list: ['Vendor selection and quotes', 'Order tracking and logistics', 'Equipment matched to your technical plan'] },
    career: { need: 'career', title: 'Ombaka Tech Academy',
      body: 'Start with hands-on cyber foundations, then follow a pathway toward certifications and an entry-level security role.',
      list: ['Beginner-friendly, no IT background required', 'Hands-on labs and certification prep', 'Resume and interview support'] }
  };
  var panel = document.getElementById('answer');
  var chips = document.querySelectorAll('.chip');
  var cta = panel.querySelector('.answer__cta');
  function show(key) {
    var a = answers[key];
    chips.forEach(function (c) { c.setAttribute('aria-selected', String(c.dataset.key === key)); });
    panel.querySelector('.answer__title').textContent = a.title;
    panel.querySelector('.answer__body').textContent = a.body;
    var ul = panel.querySelector('.answer__list'); ul.innerHTML = '';
    a.list.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
    cta.dataset.need = a.need;
    panel.classList.remove('is-swap'); void panel.offsetWidth; panel.classList.add('is-swap');
  }
  chips.forEach(function (c) { c.addEventListener('click', function () { show(c.dataset.key); }); });
  show('audit');

  // Preselect the contact form need from any CTA with data-need
  var select = document.getElementById('need');
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-need]');
    if (el && el.getAttribute('href') === '#contact') select.value = el.dataset.need;
    else if (el && el.classList.contains('path')) select.value = el.dataset.need;
  });

  // Contact form: validates, then opens a pre-filled email
  var form = document.getElementById('contact-form');
  var status = form.querySelector('.form__status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = [];
    ['name', 'email', 'need'].forEach(function (n) {
      var f = form.elements[n]; var ok = f.value.trim() && (n !== 'email' || /\S+@\S+\.\S+/.test(f.value));
      f.classList.toggle('is-invalid', !ok); if (!ok) bad.push(f);
    });
    if (bad.length) { status.className = 'form__status err'; status.textContent = 'Please add your name, a valid email, and what you\u2019re interested in.'; bad[0].focus(); return; }
    var f = form.elements;
    var needText = f.need.options[f.need.selectedIndex].text;
    var body = 'Name: ' + f.name.value + '\nEmail: ' + f.email.value +
      (f.phone.value ? '\nPhone: ' + f.phone.value : '') +
      (f.org.value ? '\nOrganization: ' + f.org.value : '') +
      '\nInterested in: ' + needText + '\n\n' + f.message.value;
    var href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Consult request: ' + needText) + '&body=' + encodeURIComponent(body);
    window.location.href = href;
    status.className = 'form__status ok';
    status.textContent = 'Thanks, ' + f.name.value.split(' ')[0] + '. Your email app should open with your request ready to send.';
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
