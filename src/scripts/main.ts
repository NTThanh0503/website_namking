// Toàn bộ tương tác chung của site. Chạy lại sau mỗi lần chuyển trang (View Transitions).
import { langs, locales, switchLangPath, type Lang } from '../i18n';
import { initSearch } from './search';

const currentLang = () => (document.documentElement.lang === 'en' ? 'en' : 'vi') as Lang;
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Header: đổi nền khi cuộn + thanh tiến độ ---------- */
let scrollBound = false;
function initScroll() {
  const onScroll = () => {
    const header = document.querySelector<HTMLElement>('[data-header]');
    const bar = document.querySelector<HTMLElement>('[data-progress]');
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 12);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar?.style.setProperty('--p', String(max > 0 ? y / max : 0));
  };
  onScroll();
  if (scrollBound) return;
  scrollBound = true;
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- Đánh dấu menu đang active (header được giữ nguyên giữa các trang) ---------- */
function syncNav() {
  const path = location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll<HTMLAnchorElement>('[data-nav]').forEach((a) => {
    const href = a.getAttribute('href') || '/';
    const active = href === '/' || href === '/en' ? path === href : path.startsWith(href);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

/* ---------- Nút chọn ngôn ngữ: trỏ tới đúng trang hiện tại ở ngôn ngữ kia ---------- */
function syncLangLinks() {
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]').forEach((a) => {
    const l = a.dataset.langLink as Lang;
    if (langs.includes(l)) a.href = switchLangPath(location.pathname, l) + location.search + location.hash;
  });
}

/* ---------- Menu di động ---------- */
// Header được giữ nguyên giữa các trang cùng ngôn ngữ, nhưng đổi ngôn ngữ sẽ tạo header mới
function setMenu(open: boolean) {
  const btn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!btn || !menu) return;
  btn.setAttribute('aria-expanded', String(open));
  header?.classList.toggle('menu-open', open);
  document.documentElement.classList.toggle('menu-locked', open);
  if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); }
  else { menu.classList.remove('is-open'); menu.hidden = true; }
}
let menuDocBound = false;
function initMenu() {
  if (!menuDocBound) {
    menuDocBound = true;
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    document.addEventListener('astro:after-swap', () => setMenu(false));
  }
  const btn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
  if (!btn || !menu || btn.dataset.bound) return;
  btn.dataset.bound = '1';
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    // Nút mũi tên: mở/đóng menu con
    const toggle = target.closest<HTMLButtonElement>('[data-sub-toggle]');
    if (toggle) {
      const sub = document.getElementById(toggle.getAttribute('aria-controls') || '');
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      if (sub) sub.hidden = !open;
      return;
    }
    if (target.closest('a')) setMenu(false);
  });
}

/* ---------- Xuất hiện khi cuộn tới (một lần) ----------
   Tự gắn data-reveal cho các khối chính của mọi trang: "img" (thẻ ảnh: hé lộ từ dưới lên + ảnh thu về khung),
   "up" (chữ, thẻ: trượt lên và hiện dần). Phần tử cùng hàng hiện nối tiếp nhau. */
const RV_IMG = ['.stack-card', '.aud-card', '.proj-item', '.news-grid > *', '.facts-art', '.about-art', '.word-band'];
const RV_UP = ['.proj-grid > *', '.eco-intro > *', '.eco-strip', '.head-row', '[data-tabs]', '.about-copy > .eyebrow', '.about-copy > h2', '.about-copy > .link', '.eco > li', '.section-head', '.facts-copy > h2', '.facts-copy > .link', '.stat', '.tiers > li', '.process > li', '.process-title', '.chain > li', '.diffs > *', '.faq-grid > *', '.car-ctl'];
function initReveal() {
  const main = document.querySelector('main');
  if (!main) return;
  const mark = (el: Element, kind: string) => {
    // Phần có data-inview tự lo hiệu ứng riêng (CSS của trang) nên không gắn hiệu ứng chung
    if (el.hasAttribute('data-reveal') || el.closest('[data-hero]') || el.closest('[data-inview]')) return;
    el.setAttribute('data-reveal', kind);
  };
  RV_IMG.forEach((sel) => main.querySelectorAll(sel).forEach((el) => mark(el, 'img')));
  RV_UP.forEach((sel) => main.querySelectorAll(sel).forEach((el) => mark(el, 'up')));
  // Các trang khác: mọi khối con trực tiếp của .container trong từng section
  main.querySelectorAll('section .container > *').forEach((el) => {
    if (el.closest('[data-reveal]') || el.querySelector('[data-reveal]')) return;
    mark(el, 'up');
  });
  const els = [...main.querySelectorAll<HTMLElement>('[data-reveal]:not(.rv-go)')];
  if (reduceMotion() || !('IntersectionObserver' in window)) return;
  // Nối tiếp theo thứ tự trong cùng khối cha (nếu chưa đặt --d sẵn)
  els.forEach((el) => {
    if (el.style.getPropertyValue('--d')) return;
    const sibs = [...(el.parentElement?.children ?? [])].filter((c) => c.hasAttribute('data-reveal'));
    el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 4) * 60}ms`);
  });
  // Chỉ chờ hiệu ứng với khối còn ở phía dưới màn hình; khối đang thấy hoặc đã cuộn qua (mở lại trang, bấm liên kết #mục) hiện ngay
  const vh = window.innerHeight;
  const pending = els.filter((el) => { const r = el.getBoundingClientRect(); return r.top >= vh; });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.remove('rv-wait');
      en.target.classList.add('rv-go');
      io.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px 8% 0px', threshold: 0 });
  pending.forEach((el) => { el.classList.add('rv-wait'); io.observe(el); });
}

/* ---------- Hiệu ứng riêng của từng phần khi cuộn tới (một lần) ----------
   Phần có data-inview: còn ở dưới màn hình thì gắn is-pending (ẩn), khi lộ ~25% thì đổi sang is-in để CSS của phần đó chạy. */
function initInView() {
  if (reduceMotion() || !('IntersectionObserver' in window)) return;
  const vh = window.innerHeight;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.replace('is-pending', 'is-in');
      io.unobserve(en.target);
    });
  }, { threshold: 0.25 });
  document.querySelectorAll<HTMLElement>('[data-inview]:not(.is-in)').forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.75) { el.classList.add('is-in'); return; } // đang thấy sẵn: chạy luôn
    el.classList.add('is-pending');
    io.observe(el);
  });
}

/* ---------- Đếm số ---------- */
function initCounters() {
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  const run = (el: HTMLElement) => {
    const target = Number(el.dataset.count);
    const pad = Number(el.dataset.pad || 0);
    const fmt = (n: number) => (pad ? String(n).padStart(pad, '0') : n.toLocaleString(locales[currentLang()]));
    if (reduceMotion()) { el.textContent = fmt(target); return; }
    const dur = 1600; const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 4);
      el.textContent = fmt(Math.round(target * eased));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (reduceMotion()) return; // giữ nguyên số đã render sẵn
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { run(en.target as HTMLElement); io.unobserve(en.target); } });
  }, { threshold: 0.6 });
  els.forEach((el) => { if (el.dataset.counted) return; el.dataset.counted = '1'; el.textContent = Number(el.dataset.pad) ? '0'.padStart(Number(el.dataset.pad), '0') : '0'; io.observe(el); });
}

/* ---------- Nút lên đầu trang ---------- */
function initToTop() {
  document.querySelectorAll<HTMLButtonElement>('[data-to-top]').forEach((b) => {
    b.onclick = () => window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' });
  });
}

/* ---------- Tab dịch vụ ---------- */
function initTabs() {
  document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
    const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const panels = [...root.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
    const select = (i: number, focus = false) => {
      tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; });
      panels.forEach((p, j) => { p.hidden = i !== j; });
      root.style.setProperty('--active', String(i));
      if (focus) tabs[i].focus();
    };
    const hover = root.hasAttribute('data-tabs-hover');
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      // data-tabs-hover: rê chuột lên mục cũng chọn mục (danh sách chữ lớn)
      if (hover) t.addEventListener('mouseenter', () => select(i));
      t.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); select((i + 1) % tabs.length, true); }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); select((i - 1 + tabs.length) % tabs.length, true); }
      });
    });
  });
}

/* ---------- Lọc dự án ---------- */
function initFilter() {
  document.querySelectorAll<HTMLElement>('[data-filter]').forEach((root) => {
    const buttons = root.querySelectorAll<HTMLButtonElement>('[data-filter-btn]');
    const items = root.querySelectorAll<HTMLElement>('[data-cat]');
    const count = root.querySelector<HTMLElement>('[data-filter-count]');
    const apply = (b: HTMLButtonElement) => {
      const cat = b.dataset.filterBtn!;
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      let n = 0;
      items.forEach((it) => {
        const show = cat === 'all' || it.dataset.cat === cat;
        if (show) n++;
        it.classList.toggle('is-hidden', !show);
        if (show) { it.classList.remove('pop'); void it.offsetWidth; it.classList.add('pop'); }
      });
      if (count) count.textContent = `${n} ${count.dataset.unit || ''}`.trim();
    };
    buttons.forEach((b) => b.addEventListener('click', () => {
      apply(b);
      // Ghi lĩnh vực đang lọc lên địa chỉ trang để có thể chia sẻ link
      const url = new URL(location.href);
      if (b.dataset.filterBtn === 'all') url.searchParams.delete('linh-vuc'); else url.searchParams.set('linh-vuc', b.dataset.filterBtn!);
      history.replaceState(history.state, '', url);
      syncLangLinks();
    }));
    // Mở sẵn lĩnh vực từ link, vd: /du-an?linh-vuc=diem-den-so (menu Dự án dẫn tới đây)
    const preset = new URLSearchParams(location.search).get('linh-vuc');
    const presetBtn = [...buttons].find((b) => b.dataset.filterBtn === preset);
    if (presetBtn) apply(presetBtn);
  });
}

/* ---------- Slider cảm nhận khách hàng ---------- */
function initSlider() {
  document.querySelectorAll<HTMLElement>('[data-slider]').forEach((root) => {
    const track = root.querySelector<HTMLElement>('[data-track]');
    const slides = root.querySelectorAll<HTMLElement>('[data-slide]');
    const dots = root.querySelectorAll<HTMLButtonElement>('[data-dot]');
    if (!track || !slides.length) return;
    let i = 0; let timer: number | undefined;
    const go = (n: number) => {
      i = (n + slides.length) % slides.length;
      track.style.transform = `translateX(${-i * 100}%)`;
      slides.forEach((s, j) => s.setAttribute('aria-hidden', String(j !== i)));
      dots.forEach((d, j) => d.setAttribute('aria-current', String(j === i)));
    };
    const auto = () => { clearInterval(timer); if (!reduceMotion()) timer = window.setInterval(() => go(i + 1), 6500); };
    root.querySelector('[data-prev]')?.addEventListener('click', () => { go(i - 1); auto(); });
    root.querySelector('[data-next]')?.addEventListener('click', () => { go(i + 1); auto(); });
    dots.forEach((d, j) => d.addEventListener('click', () => { go(j); auto(); }));
    // Vuốt trên điện thoại
    let x0: number | null = null;
    track.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    window.addEventListener('pointerup', (e) => {
      if (x0 === null) return; const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) { go(dx < 0 ? i + 1 : i - 1); auto(); }
    });
    root.addEventListener('mouseenter', () => clearInterval(timer));
    root.addEventListener('mouseleave', auto);
    go(0); auto();
    document.addEventListener('astro:before-swap', () => clearInterval(timer), { once: true });
  });
}

/* ---------- Slider ảnh toàn màn hình ở đầu trang chủ ---------- */
function initHeroSlider() {
  // Ảnh đầu trang toàn màn hình: thanh menu trong suốt đè lên ảnh
  document.documentElement.classList.toggle('has-hero', !!document.querySelector('[data-hs]'));
}

/* ---------- Dải thẻ trượt ngang (kéo chuột, vuốt, nút mũi tên, thanh tiến độ) ---------- */
function initCarousels() {
  const sbw = () => document.documentElement.style.setProperty('--sbw', `${window.innerWidth - document.documentElement.clientWidth}px`);
  sbw(); window.addEventListener('resize', sbw);
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
    if (root.dataset.bound) return;
    root.dataset.bound = '1';
    const track = root.querySelector<HTMLElement>('[data-car-track]');
    const prog = root.querySelector<HTMLElement>('[data-car-prog]');
    if (!track) return;
    const step = () => {
      const item = track.firstElementChild as HTMLElement | null;
      return item ? item.offsetWidth + (parseFloat(getComputedStyle(track).columnGap) || 0) : track.clientWidth * 0.8;
    };
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const p = max > 0 ? track.scrollLeft / max : 1;
      if (prog) prog.style.width = `${Math.max(track.clientWidth / track.scrollWidth, 0.08) * 100 + p * (100 - Math.max(track.clientWidth / track.scrollWidth, 0.08) * 100)}%`;
      root.querySelector<HTMLButtonElement>('[data-car-prev]')?.toggleAttribute('disabled', track.scrollLeft < 4);
      root.querySelector<HTMLButtonElement>('[data-car-next]')?.toggleAttribute('disabled', track.scrollLeft > max - 4);
    };
    root.querySelector('[data-car-prev]')?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    root.querySelector('[data-car-next]')?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    // Kéo bằng chuột trên máy tính
    let down = false; let x0 = 0; let s0 = 0; let moved = false;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false; x0 = e.clientX; s0 = track.scrollLeft;
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 4 && !moved) { moved = true; track.classList.add('is-dragging'); }
      if (moved) track.scrollLeft = s0 - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!down) return; down = false;
      if (moved) {
        track.classList.remove('is-dragging');
        // Bỏ cú nhấp ngay sau khi kéo để không mở liên kết ngoài ý muốn
        track.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); }, { capture: true, once: true });
      }
    });
    track.addEventListener('dragstart', (e) => e.preventDefault());
    update();
  });
}

/* ---------- Hero: đánh dấu đã sẵn sàng (dùng cho hiệu ứng tải trang) ---------- */
function initHero() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (hero) requestAnimationFrame(() => hero.classList.add('is-ready'));
  // Phần đầu trang chủ: mô hình 3D đình làng (tải riêng, chỉ khi trang có khung vẽ)
  const m3 = document.querySelector<HTMLCanvasElement>('[data-m3]');
  if (m3 && !m3.dataset.bound) {
    m3.dataset.bound = '1';
    import('./model3d').then((m) => m.mountModel(m3, reduceMotion()));
  }
}

/* ---------- Chuỗi giá trị (trang chủ): rê chuột / chọn một bước thì tô tầng tương ứng trong hình năm tầng ---------- */
function initSteps() {
  document.querySelectorAll<HTMLElement>('[data-steps]').forEach((root) => {
    if (root.dataset.bound) return;
    root.dataset.bound = '1';
    const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')];
    const slabs = [...root.querySelectorAll<SVGGElement>('.slab')];
    const set = (i: number) => {
      steps.forEach((s, j) => s.classList.toggle('is-now', j === i));
      slabs.forEach((g) => { const k = Number(g.dataset.i); g.classList.toggle('is-now', k === i); g.classList.toggle('is-on', k < i); });
    };
    steps.forEach((s, i) => {
      s.addEventListener('mouseenter', () => set(i));
      s.addEventListener('focusin', () => set(i));
    });
    set(0);
  });
}

/* ---------- Băng chuyền dự án (trang chủ): ảnh giữa lớn, hai bên hé ảnh kề, lướt vòng không có điểm cuối ----------
   Nhân bản slide đầu và cuối (và thêm một vòng nếu ít slide) để hai bên luôn có ảnh; khi trượt tới bản sao thì
   nhảy về slide thật tương ứng mà không có chuyển động. Hỗ trợ nút, phím mũi tên và vuốt/kéo. */
function initProjCarousel() {
  document.querySelectorAll<HTMLElement>('[data-pcar]').forEach((root) => {
    if (root.dataset.bound) return;
    root.dataset.bound = '1';
    const track = root.querySelector<HTMLElement>('[data-pcar-track]');
    const real = [...root.querySelectorAll<HTMLElement>('[data-pcar-slide]')];
    if (!track || real.length < 2) return;
    const n = real.length;
    const ghost = (el: HTMLElement) => { const c = el.cloneNode(true) as HTMLElement; c.setAttribute('aria-hidden', 'true'); c.setAttribute('inert', ''); c.removeAttribute('aria-label'); return c; };
    // Trước: hai slide cuối; sau: hai slide đầu (đủ cho hai bên hé ra kể cả khi chỉ có 2 dự án)
    const before = [real[(n - 2 + n) % n], real[n - 1]].map(ghost);
    const after = [real[0], real[1 % n]].map(ghost);
    before.forEach((c) => track.insertBefore(c, real[0]));
    after.forEach((c) => track.appendChild(c));
    const all = [...track.children] as HTMLElement[];
    const off = before.length;
    let i = off;
    const place = (anim: boolean) => {
      const s = all[i];
      const view = track.parentElement!;
      const x = s.offsetLeft - (view.clientWidth - s.offsetWidth) / 2;
      track.classList.toggle('is-anim', anim && !reduceMotion());
      track.style.transform = `translate3d(${-x}px,0,0)`;
      all.forEach((el, j) => el.classList.toggle('is-current', j === i));
      real.forEach((el) => el.toggleAttribute('inert', el !== all[i]));
    };
    const settle = () => {
      if (i < off) i += n; else if (i >= off + n) i -= n; else return;
      place(false);
    };
    let timer = 0;
    // transitionend có thể không tới (tab ẩn, giảm chuyển động): hẹn giờ dự phòng để luôn về slide thật
    const go = (d: number) => { settle(); void track.offsetWidth; i += d; place(true); clearTimeout(timer); timer = window.setTimeout(settle, 760); };
    track.addEventListener('transitionend', (e) => { if (e.target === track) settle(); });
    root.querySelector('[data-pcar-prev]')?.addEventListener('click', () => go(-1));
    root.querySelector('[data-pcar-next]')?.addEventListener('click', () => go(1));
    root.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'ArrowRight') go(1); });
    // Vuốt / kéo ngang
    let sx = 0, sy = 0, down = false;
    root.addEventListener('pointerdown', (e) => { if ((e.target as Element).closest('a, button')) return; down = true; sx = e.clientX; sy = e.clientY; });
    window.addEventListener('pointerup', (e) => {
      if (!down) return; down = false;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - sy)) go(dx < 0 ? 1 : -1);
    });
    window.addEventListener('resize', () => place(false));
    place(false);
  });
}

/* ---------- Form liên hệ (Web3Forms – không cần backend) ---------- */
function initForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-contact]').forEach((form) => {
    if (form.dataset.bound) return; form.dataset.bound = '1';
    const status = form.querySelector<HTMLElement>('[data-status]');
    const msg = form.dataset;
    const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      form.classList.add('was-validated');
      if (!form.checkValidity()) {
        status!.dataset.state = 'error';
        status!.textContent = msg.msgInvalid || '';
        form.querySelector<HTMLElement>(':invalid')?.focus();
        return;
      }
      btn!.disabled = true; btn!.dataset.loading = '1';
      status!.dataset.state = ''; status!.textContent = msg.msgSending || '';
      try {
        const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
        const json = await res.json();
        if (!json.success) throw new Error(json.message);
        form.reset(); form.classList.remove('was-validated');
        status!.dataset.state = 'success';
        status!.textContent = msg.msgSuccess || '';
      } catch {
        status!.dataset.state = 'error';
        status!.textContent = msg.msgError || '';
      } finally { btn!.disabled = false; delete btn!.dataset.loading; }
    });
  });
}

document.addEventListener('astro:page-load', () => {
  initMenu();
  initSearch();
  syncNav();
  syncLangLinks();
  initScroll();
  initReveal();
  initInView();
  initCounters();
  initToTop();
  initTabs();
  initFilter();
  initSlider();
  initHero();
  initHeroSlider();
  initCarousels();
  initForms();
  initSteps();
  initProjCarousel();
});
