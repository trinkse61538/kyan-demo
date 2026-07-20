
(() => {
  const body = document.body;
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  const current = body.dataset.page || '';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.dataset.page === current) link.classList.add('active');
  });

  const topButton = document.querySelector('.float-top');
  if (topButton) {
    const updateTop = () => topButton.classList.toggle('show', window.scrollY > 500);
    updateTop();
    window.addEventListener('scroll', updateTop, { passive: true });
    topButton.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
  }

  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const productCards = [...document.querySelectorAll('[data-category]')];
  const searchInput = document.querySelector('#product-search');
  const emptyState = document.querySelector('#empty-state');
  let activeFilter = 'all';
  const applyFilter = () => {
    const term = (searchInput?.value || '').trim().toLowerCase();
    let shown = 0;
    productCards.forEach(card => {
      const categoryMatch = activeFilter === 'all' || card.dataset.category.split(' ').includes(activeFilter);
      const termMatch = !term || card.textContent.toLowerCase().includes(term);
      const visible = categoryMatch && termMatch;
      card.hidden = !visible;
      if (visible) shown++;
    });
    if (emptyState) emptyState.hidden = shown !== 0;
  };
  filterButtons.forEach(btn => btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle('active', item === btn));
    applyFilter();
  }));
  searchInput?.addEventListener('input', applyFilter);

  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const open = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
    });
  });

  const toast = document.querySelector('#toast');
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  };

  document.querySelectorAll('[data-demo-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      showToast('Đã ghi nhận thông tin trong bản demo. Website thật sẽ gửi yêu cầu về Zalo hoặc email doanh nghiệp.');
      form.reset();
    });
  });

  const calculator = document.querySelector('#quote-calculator');
  if (calculator) {
    const inputs = calculator.querySelectorAll('input, select');
    const fmt = n => new Intl.NumberFormat('vi-VN').format(Math.round(n));
    const calculate = () => {
      const type = calculator.querySelector('#material-type').value;
      const qty = Math.max(0, Number(calculator.querySelector('#quantity').value || 0));
      const distance = Math.max(0, Number(calculator.querySelector('#distance').value || 0));
      const urgency = Number(calculator.querySelector('#urgency').value || 1);
      const rates = {catda:420000, ximang:98000, gach:1650, satthep:15800, betong:1250000, ton:135000};
      const units = {catda:'m³', ximang:'bao', gach:'viên', satthep:'kg', betong:'m³', ton:'m²'};
      const material = qty * rates[type] * urgency;
      const delivery = qty > 0 ? Math.max(150000, distance * 18000) : 0;
      const total = material + delivery;
      calculator.querySelector('#unit-label').textContent = units[type];
      document.querySelector('#material-cost').textContent = fmt(material) + ' đ';
      document.querySelector('#delivery-cost').textContent = fmt(delivery) + ' đ';
      document.querySelector('#estimate-total').textContent = fmt(total) + ' đ';
    };
    inputs.forEach(input => input.addEventListener('input', calculate));
    calculate();
  }

  const lightbox = document.querySelector('#lightbox');
  if (lightbox) {
    const lightboxImg = lightbox.querySelector('img');
    document.querySelectorAll('[data-lightbox]').forEach(item => item.addEventListener('click', () => {
      lightboxImg.src = item.querySelector('img').src;
      lightboxImg.alt = item.querySelector('img').alt;
      lightbox.classList.add('open');
      body.style.overflow = 'hidden';
    }));
    const close = () => { lightbox.classList.remove('open'); body.style.overflow = ''; };
    lightbox.querySelector('.lightbox-close').addEventListener('click', close);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }
})();
