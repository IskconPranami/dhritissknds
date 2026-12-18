(function () {
  const C = window.DHRITI || {};
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* ---------- People ---------- */
  const people = C.people || [];
  if (people.length) {
    $('people').hidden = false;
    $('people-grid').innerHTML = people.map(p => {
      const initials = esc((p.name || '?').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase());
      return `<figure class="person">
        <div class="avatar" data-initials="${initials}"><img src="${esc(p.photo || '')}" alt="${esc(p.name || '')}" loading="lazy"></div>
        <figcaption><strong>${esc(p.name || '')}</strong><span>${esc(p.role || '')}</span></figcaption>
      </figure>`;
    }).join('');
    document.querySelectorAll('.avatar img').forEach(img => img.addEventListener('error', () => img.remove()));
  }

  /* ---------- Gallery + lightbox ---------- */
  const gallery = C.gallery || [];
  if (gallery.length) {
    $('gallery').hidden = false;
    $('nav-gallery').hidden = false;
    $('gallery-grid').innerHTML = gallery.map((g, i) =>
      `<button type="button" class="shot" data-i="${i}" aria-label="Open photo: ${esc(g.caption || i + 1)}">
         <img src="${esc(g.src)}" alt="${esc(g.caption || '')}" loading="lazy">
         ${g.caption ? `<span>${esc(g.caption)}</span>` : ''}
       </button>`).join('');

    const lb = document.createElement('div');
    lb.className = 'lightbox'; lb.hidden = true;
    lb.innerHTML = '<button class="lb-close" aria-label="Close">×</button><button class="lb-prev" aria-label="Previous">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-next" aria-label="Next">›</button>';
    document.body.appendChild(lb);
    const img = lb.querySelector('img'), cap = lb.querySelector('figcaption');
    let cur = 0;
    const show = i => { cur = (i + gallery.length) % gallery.length; img.src = gallery[cur].src; img.alt = gallery[cur].caption || ''; cap.textContent = gallery[cur].caption || ''; };
    const open = i => { show(i); lb.hidden = false; document.documentElement.style.overflow = 'hidden'; };
    const close = () => { lb.hidden = true; document.documentElement.style.overflow = ''; };
    $('gallery-grid').addEventListener('click', e => { const b = e.target.closest('.shot'); if (b) open(+b.dataset.i); });
    lb.querySelector('.lb-close').onclick = close;
    lb.querySelector('.lb-prev').onclick = () => show(cur - 1);
    lb.querySelector('.lb-next').onclick = () => show(cur + 1);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') show(cur - 1); else if (e.key === 'ArrowRight') show(cur + 1);
    });
  }

  /* ---------- Payment ---------- */
  const pay = C.payment || {};
  function showPayment() { $('payment').hidden = false; }
  if (pay.upiId) {
    showPayment();
    $('pay-upi').hidden = false; $('pay-upi-id').textContent = pay.upiId;
    $('pay-copy').onclick = async () => {
      try { await navigator.clipboard.writeText(pay.upiId); $('pay-copy').textContent = 'Copied'; setTimeout(() => $('pay-copy').textContent = 'Copy', 1800); } catch (e) {}
    };
  }
  if (pay.payeeName && (pay.upiId || pay.qr)) { $('pay-payee').hidden = false; $('pay-payee').textContent = pay.payeeName; }
  if (pay.qr) {
    const t = new Image();
    t.onload = () => { showPayment(); $('pay-qr').src = pay.qr; $('pay-qr').hidden = false; if (pay.payeeName) { $('pay-payee').hidden = false; $('pay-payee').textContent = pay.payeeName; } };
    t.src = pay.qr;
  }

  /* ---------- Enquiry form -> WhatsApp ---------- */
  const form = $('patient-form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const err = $('form-error'); err.hidden = true;
    const f = new FormData(form);
    const g = k => (f.get(k) || '').toString().trim();
    const missing = [];
    if (!g('name')) missing.push('full name');
    if (!g('age')) missing.push('age');
    if (!g('phone')) missing.push('mobile number');
    if (!g('concern')) missing.push('main health concern');
    if (missing.length || !form.consent.checked) {
      err.textContent = missing.length ? 'Please fill in: ' + missing.join(', ') + '.' : 'Please tick the confirmation box to continue.';
      err.hidden = false; return;
    }
    const lines = [
      'PATIENT ENQUIRY – Dhriti SSKNDS Sadhana Kendra', '',
      ['Name', g('name')], ['Age', g('age')], ['Gender', g('gender')], ['Mobile', g('phone')], ['Email', g('email')], ['City/State', g('city')],
      ['Height (cm)', g('height')], ['Weight (kg)', g('weight')], '',
      ['Main concern', g('concern')], ['Since', g('duration')], ['Known conditions', g('conditions')], ['Medicines', g('medicines')],
      ['Allergies', g('allergies')], ['Diet', g('diet')], ['Fasting experience', g('fasting')],
      ['Pregnant/breastfeeding/child/elderly', g('special')], '',
      ['Programme', g('program')], ['Mode', g('mode')], ['Preferred date', g('date')], ['Emergency contact', g('emergency')], ['Notes', g('message')]
    ].map(x => Array.isArray(x) ? (x[1] ? `${x[0]}: ${x[1]}` : null) : x).filter(x => x !== null).join('\n');
    const url = 'https://wa.me/' + (C.whatsapp || '919160975384') + '?text=' + encodeURIComponent(lines);
    if (C.emailKey) {
      const body = new FormData(); body.append('access_key', C.emailKey);
      body.append('subject', 'New patient enquiry: ' + g('name')); body.append('from_name', 'Dhriti website'); body.append('message', lines);
      fetch('https://api.web3forms.com/submit', { method: 'POST', body }).catch(() => {});
    }
    window.open(url, '_blank', 'noopener');
  });
})();
