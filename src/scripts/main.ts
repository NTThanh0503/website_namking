// Toàn bộ tương tác chung của site. Chạy lại sau mỗi lần chuyển trang (View Transitions).
import { langs, locales, switchLangPath, type Lang } from '../i18n';
import { initSearch } from './search';

const currentLang = () => (document.documentElement.lang === 'en' ? 'en' : 'vi') as Lang;
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Sự kiện gắn lên window cho riêng một trang (băng chuyền, kéo thả...): gỡ hết khi rời trang,
// tránh gắn chồng sau mỗi lần chuyển trang (ClientRouter giữ nguyên window).
let pageAbort = new AbortController();
document.addEventListener('astro:before-swap', () => { pageAbort.abort(); pageAbort = new AbortController(); });
const pageSignal = () => pageAbort.signal;

/* ---------- Header: đổi nền khi cuộn + thanh tiến độ ----------
   Trình duyệt mới: thanh tiến độ chạy bằng CSS theo vị trí cuộn (animation-timeline trong global.css),
   thanh menu đổi nền nhờ IntersectionObserver trên một mốc 12px ở đầu trang. Không còn mã chạy mỗi lần cuộn,
   nên cuộn trang do card đồ họa lo trọn, không phải chờ luồng chính (đang bận chạy hiệu ứng các phần) → không khựng.
   Trình duyệt cũ: nghe sự kiện cuộn, gộp mỗi khung một lần; chiều cao trang chỉ đo lại khi trang đổi kích thước. */
const cssProgress = typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline: scroll()');
let scrollBound = false;
let scrollMax = 0, scrolled: boolean | null = null, lastP = -1;
let bodyRO: ResizeObserver | null = null, topIO: IntersectionObserver | null = null;
const setScrolled = (s: boolean) => {
  if (s === scrolled) return;
  scrolled = s;
  document.querySelector<HTMLElement>('[data-header]')?.classList.toggle('is-scrolled', s);
};
function initScroll() {
  scrolled = null; lastP = -1; // trang mới: ghi lại trạng thái lên thanh menu, thanh tiến độ mới
  if (cssProgress && 'IntersectionObserver' in window) {
    // Chuyển trang thay cả thẻ body: đặt lại mốc trong body mới mỗi lần
    const mark = document.createElement('div');
    mark.setAttribute('aria-hidden', 'true');
    mark.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:13px;pointer-events:none;visibility:hidden';
    document.body.prepend(mark);
    topIO?.disconnect();
    topIO = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    topIO.observe(mark);
    return;
  }
  const measure = () => { scrollMax = document.documentElement.scrollHeight - window.innerHeight; };
  const onScroll = () => {
    const y = window.scrollY;
    setScrolled(y > 12);
    const p = scrollMax > 0 ? Math.min(1, y / scrollMax) : 0;
    if (Math.abs(p - lastP) > 0.0005) { lastP = p; document.querySelector<HTMLElement>('[data-progress]')?.style.setProperty('--p', p.toFixed(4)); }
  };
  measure(); onScroll();
  bodyRO?.disconnect();
  bodyRO = new ResizeObserver(() => { measure(); onScroll(); });
  bodyRO.observe(document.body);
  if (scrollBound) return;
  scrollBound = true;
  window.addEventListener('resize', () => { measure(); onScroll(); }, { passive: true });
  // Gộp các lần cuộn vào một khung hình
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; onScroll(); });
  }, { passive: true });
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
  // Nút "Xem tất cả ..." trong menu thả xuống: ẩn khi đang ở chính trang đó (vd. trên trang Tin tức)
  document.querySelectorAll<HTMLAnchorElement>('a.sub-all').forEach((a) => {
    const href = (a.getAttribute('href') || '').replace(/\/$/, '');
    a.closest('li')!.hidden = href === path;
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
    document.addEventListener('astro:after-swap', () => {
      setMenu(false);
      // Bỏ chọn liên kết vừa bấm trên thanh menu (thanh menu được giữ qua các trang) để menu thả xuống đóng lại
      const a = document.activeElement as HTMLElement | null;
      if (a && a.closest('[data-header]')) a.blur();
    });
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
  // Trang con (không phải trang chủ): hiệu ứng lướt rõ hơn; gắn thêm cho các khối nằm thẳng trong section (không có .container)
  const glide = !main.querySelector('.hs');
  document.documentElement.classList.toggle('rv-glide', glide);
  if (glide) {
    main.querySelectorAll(':scope > section:not([data-hero]) > *, :scope > section:not([data-hero]) > * > li').forEach((el) => {
      if (el.matches('.container, ul, ol') || el.closest('[data-reveal]') || el.querySelector('[data-reveal]')) return;
      mark(el, 'up');
    });
  }
  const els = [...main.querySelectorAll<HTMLElement>('[data-reveal]:not(.rv-go)')];
  if (reduceMotion() || !('IntersectionObserver' in window)) return;
  // Hướng lướt: khối hẹp nằm bên trái khối cha thì lướt từ trái, bên phải thì từ phải; khối rộng lướt từ dưới lên
  if (glide) els.forEach((el) => {
    const p = el.parentElement?.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (!p || !r.width || r.width > p.width * 0.62) return;
    const sibs = [...(el.parentElement?.children ?? [])].filter((c) => c !== el && c.getBoundingClientRect().width > 0);
    // chỉ khi cùng hàng có khối khác (bố cục cột), không áp cho danh sách xếp dọc
    if (!sibs.some((c) => { const q = c.getBoundingClientRect(); return Math.abs(q.top - r.top) < 40 && q.left !== r.left; })) return;
    el.dataset.glide = r.left + r.width / 2 < p.left + p.width / 2 ? 'l' : 'r';
  });
  // Nối tiếp theo thứ tự trong cùng khối cha (nếu chưa đặt --d sẵn)
  els.forEach((el) => {
    if (el.style.getPropertyValue('--d')) return;
    const sibs = [...(el.parentElement?.children ?? [])].filter((c) => c.hasAttribute('data-reveal'));
    el.style.setProperty('--d', `calc(var(--rv-step) * ${Math.min(sibs.indexOf(el), 4)})`);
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
  }, { rootMargin: glide ? '0px 0px -8% 0px' : '0px 0px 8% 0px', threshold: 0 });
  pending.forEach((el) => { el.classList.add('rv-wait'); io.observe(el); });
}

/* ---------- Hiệu ứng riêng của từng phần khi cuộn tới (một lần) ----------
   Phần có data-inview: còn ở dưới màn hình thì gắn is-pending (ẩn), khi lộ ~15% thì đổi sang is-in để CSS của phần đó chạy. */
function initInView() {
  if (reduceMotion() || !('IntersectionObserver' in window)) return;
  const vh = window.innerHeight;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.replace('is-pending', 'is-in');
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll<HTMLElement>('[data-inview]:not(.is-in)').forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.75) { el.classList.add('is-in'); return; } // đang thấy sẵn: chạy luôn
    el.classList.add('is-pending');
    io.observe(el);
  });
}

/* ---------- Hiệu ứng lặp mãi (vệt chạy trong sơ đồ, trên đường ray): chỉ chạy khi phần đó đang trên màn hình ----------
   Phần [data-inview] ra khỏi màn hình thì gắn is-off (CSS dừng animation), quay lại thì gỡ. */
function initLoopPause() {
  if (reduceMotion() || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => en.target.classList.toggle('is-off', !en.isIntersecting));
  });
  document.querySelectorAll<HTMLElement>('[data-inview]').forEach((el) => io.observe(el));
  document.addEventListener('astro:before-swap', () => io.disconnect(), { once: true });
}

/* ---------- Đếm số ---------- */
// Số đếm chạy 2 × --rv-dur (tốc độ hiệu ứng chung trong global.css), bằng thời gian một phần hiện xong
const rvDur = () => (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rv-dur')) || 1.3) * 1000;
// Bộ định dạng số tạo một lần cho mỗi ngôn ngữ (toLocaleString tạo lại mỗi lần gọi, rất chậm khi chạy mỗi khung hình)
const numFmts = new Map<string, Intl.NumberFormat>();
const numFmt = () => {
  const l = locales[currentLang()];
  if (!numFmts.has(l)) numFmts.set(l, new Intl.NumberFormat(l));
  return numFmts.get(l)!;
};
function initCounters() {
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  const run = (el: HTMLElement) => {
    const target = Number(el.dataset.count);
    const pad = Number(el.dataset.pad || 0);
    const nf = numFmt();
    const fmt = (n: number) => (pad ? String(n).padStart(pad, '0') : nf.format(n));
    if (reduceMotion()) { el.textContent = fmt(target); return; }
    const dur = 2 * rvDur(); const t0 = performance.now();
    let shown = '';
    const tick = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / dur)); // khung đầu có thể mang thời điểm sớm hơn t0: không để số âm
      const eased = 1 - Math.pow(1 - k, 4);
      const txt = fmt(Math.round(target * eased));
      if (txt !== shown) { shown = txt; el.textContent = txt; } // số không đổi thì không ghi lại chữ (tránh tính lại bố cục)
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (reduceMotion()) return; // giữ nguyên số đã render sẵn
  // Dựng sẵn bộ định dạng lúc rảnh, để lúc số bắt đầu chạy (đang cuộn) không phải chờ
  if (els.length) ('requestIdleCallback' in window ? requestIdleCallback : setTimeout)(() => numFmt());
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

/* ---------- Dải thẻ trượt ngang (kéo chuột, vuốt, nút mũi tên, thanh tiến độ) ---------- */
function initCarousels() {
  const sbw = () => document.documentElement.style.setProperty('--sbw', `${window.innerWidth - document.documentElement.clientWidth}px`);
  const signal = pageSignal();
  sbw(); window.addEventListener('resize', sbw, { signal });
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
    window.addEventListener('resize', update, { signal });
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
    }, { signal });
    window.addEventListener('pointerup', () => {
      if (!down) return; down = false;
      if (moved) {
        track.classList.remove('is-dragging');
        // Bỏ cú nhấp ngay sau khi kéo để không mở liên kết ngoài ý muốn
        track.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); }, { capture: true, once: true });
      }
    }, { signal });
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
  const signal = pageSignal();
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
    }, { signal });
    window.addEventListener('resize', () => place(false), { signal });
    place(false);
  });
}

/* ---------- Video YouTube: chỉ hiện ảnh bìa, bấm phát mới tải trình phát ----------
   Nút [data-yt] (mã video) nằm trong khung [data-yt-box]. Phát video này thì đóng video đang phát ở khung khác. */
let ytBound = false;
function initVideos() {
  if (ytBound) return;
  ytBound = true;
  // Rê chuột/chạm vào nút phát: kết nối trước tới YouTube để video mở nhanh hơn (một lần)
  let warmed = false;
  const warm = () => {
    if (warmed) return; warmed = true;
    ['https://www.youtube-nocookie.com', 'https://i.ytimg.com', 'https://www.google.com'].forEach((href) => {
      const l = document.createElement('link'); l.rel = 'preconnect'; l.href = href; document.head.appendChild(l);
    });
  };
  document.addEventListener('pointerover', (e) => { if ((e.target as Element).closest?.('[data-yt]')) warm(); }, { passive: true });
  document.addEventListener('click', (e) => {
    const btn = (e.target as Element).closest?.<HTMLButtonElement>('[data-yt]');
    const box = btn?.closest<HTMLElement>('[data-yt-box]');
    if (!btn || !box) return;
    warm();
    document.querySelectorAll<HTMLElement>('[data-yt-box].is-on').forEach((o) => { o.classList.remove('is-on'); o.querySelector('.yt-frame')?.remove(); });
    const f = document.createElement('iframe');
    f.className = 'yt-frame';
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(btn.dataset.yt!)}?autoplay=1&rel=0&playsinline=1`;
    f.title = btn.dataset.ytTitle || 'YouTube';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    box.appendChild(f);
    box.classList.add('is-on');
    f.focus();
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
  initLoopPause();
  initCounters();
  initToTop();
  initTabs();
  initHero();
  initCarousels();
  initForms();
  initSteps();
  initProjCarousel();
  initVideos();
});
