/* ==========================================================================
   Pr. Roberto Moreira — Interatividade e Carrossel de Pregações (YouTube)
   ========================================================================== */

const PLAYLIST_ID = 'PLA1_0F-TmdefqJCmHHhn4fIhEeIfZflqO';
const PLAYLIST_URL = `https://youtube.com/playlist?list=${PLAYLIST_ID}`;

/**
 * Lista de pregações no carrossel.
 * Cada item aponta diretamente para um índice da playlist oficial no YouTube.
 * Se desejar fixar um vídeo específico no futuro, basta preencher `videoId: 'SEU_ID_AQUI'`.
 */
const SERMONS = [
  {
    index: 0,
    tag: 'Pregação 01 • YouTube Oficial',
    title: 'Palavra de Fé e Edificação',
    description:
      'Assista à ministração do Pr. Roberto Moreira, fundamentada nas Escrituras para fortalecer sua caminhada espiritual.',
    thumb: 'assets/pr-roberto-retrato.jpg',
    videoId: '6-Sm9h0RCAI',
    watchUrl: 'https://www.youtube.com/live/6-Sm9h0RCAI?si=uWy5n7baHOEiigPb'
  },
  {
    index: 1,
    tag: 'Pregação 02 • Playlist Oficial',
    title: 'Verdade, Graça e Adoração',
    description:
      'Ensino bíblico claro e profundo, livre das amarras da religiosidade, conduzindo o ouvinte a um relacionamento genuíno com Cristo.',
    thumb: 'assets/livro-profanadores-do-altar.jpg',
    videoId: 'I5agYmTx5pA',
    watchUrl: 'https://www.youtube.com/watch?v=I5agYmTx5pA&list=PLA1_0F-TmdefqJCmHHhn4fIhEeIfZflqO&index=2'
  },
  {
    index: 2,
    tag: 'Pregação 03 • Playlist Oficial',
    title: 'Crescimento Espiritual nas Escrituras',
    description:
      'Fruto de mais de 40 anos de ministério da Palavra e dedicação à Escola Bíblica Dominical, trazendo conselhos práticos para o dia a dia.',
    thumb: 'assets/livro-comentarios-vol1.jpg',
    videoId: 'Ex5hk3vlgts',
    watchUrl: 'https://www.youtube.com/watch?v=Ex5hk3vlgts&list=PLA1_0F-TmdefqJCmHHhn4fIhEeIfZflqO&index=4'
  },
  {
    index: 3,
    tag: 'Pregação 04 • Playlist Oficial',
    title: 'O Tesouro do Evangelho Genuíno',
    description:
      'Uma proclamação firme da Palavra de Deus para despertar a igreja e renovar o compromisso com o altar e com as Escrituras.',
    thumb: 'assets/livro-comentarios-vol2.jpg',
    videoId: 'QVubLnqhtWE',
    watchUrl: 'https://www.youtube.com/watch?v=QVubLnqhtWE&list=PLA1_0F-TmdefqJCmHHhn4fIhEeIfZflqO&index=6'
  }
];

function getEmbedUrl(sermon, autoplay = true) {
  const auto = autoplay ? '&autoplay=1' : '';
  if (sermon.videoId) {
    return `https://www.youtube.com/embed/${sermon.videoId}?rel=0${auto}`;
  }
  return `https://www.youtube.com/embed/videoseries?list=${PLAYLIST_ID}&index=${sermon.index}&rel=0${auto}`;
}

function renderVideoFacade(sermon, idx) {
  const thumbSrc = sermon.videoId
    ? `https://img.youtube.com/vi/${sermon.videoId}/hqdefault.jpg`
    : sermon.thumb;

  return `
    <div class="video-facade" role="button" tabindex="0" data-play-index="${idx}" aria-label="Reproduzir ${sermon.title}">
      <img class="video-facade-bg" src="${thumbSrc}" onerror="this.onerror=null;this.src='${sermon.thumb}'" alt="${sermon.title}" loading="lazy" />
      <div class="video-facade-overlay"></div>
      <span class="play-trigger" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="7 4 20 12 7 20 7 4" />
        </svg>
      </span>
      <span class="video-facade-label">Assistir Pregação</span>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initSermonsCarousel();
  initRevealAnimations();
  initScrollEffects();
  initAnimatedCounters();
  initScrollParallax();
});

function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav-links');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initSermonsCarousel() {
  const track = document.getElementById('carousel-track');
  const tabsContainer = document.getElementById('sermon-tabs');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const counter = document.getElementById('carousel-counter');
  const viewport = document.getElementById('carousel-viewport');

  if (!track || !tabsContainer) return;

  let currentIndex = 0;

  if (counter) {
    counter.textContent = `01 / 0${SERMONS.length}`;
  }

  // Render slides with real YouTube thumbnails
  track.innerHTML = SERMONS.map(
    (sermon, idx) => `
      <article class="sermon-slide" data-slide-index="${idx}">
        <div class="video-wrapper" id="sermon-video-${idx}">
          ${renderVideoFacade(sermon, idx)}
        </div>
        <div class="sermon-info">
          <span class="sermon-index">${sermon.tag}</span>
          <h3>${sermon.title}</h3>
          <p>${sermon.description}</p>
          <a href="${sermon.watchUrl || PLAYLIST_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
            Assistir no YouTube ↗
          </a>
        </div>
      </article>
    `
  ).join('');

  // Delegate play click to mount YouTube iframe
  const mountPlayer = (idx) => {
    const wrapper = document.getElementById(`sermon-video-${idx}`);
    const sermon = SERMONS[idx];
    if (!wrapper || !sermon) return;
    wrapper.innerHTML = `
      <iframe
        src="${getEmbedUrl(sermon, true)}"
        title="${sermon.title} — Pr. Roberto Moreira"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen>
      </iframe>
    `;
  };

  track.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-play-index]');
    if (!trigger) return;
    mountPlayer(Number(trigger.dataset.playIndex));
  });

  track.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const trigger = e.target.closest('[data-play-index]');
    if (!trigger) return;
    e.preventDefault();
    mountPlayer(Number(trigger.dataset.playIndex));
  });

  // Render tabs
  tabsContainer.innerHTML = SERMONS.map(
    (sermon, idx) => `
      <button
        type="button"
        class="sermon-tab ${idx === 0 ? 'is-active' : ''}"
        data-tab-index="${idx}"
        aria-label="Ir para ${sermon.title}">
        <span class="sermon-tab-num">Mensagem 0${idx + 1}</span>
        <span class="sermon-tab-title">${sermon.title}</span>
      </button>
    `
  ).join('');

  const tabButtons = Array.from(tabsContainer.querySelectorAll('.sermon-tab'));

  function updateCarousel(newIndex) {
    const previousIndex = currentIndex;
    currentIndex = (newIndex + SERMONS.length) % SERMONS.length;

    // Move track
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Restore facade on previous slide so audio stops cleanly
    if (previousIndex !== currentIndex) {
      const prevWrapper = document.getElementById(`sermon-video-${previousIndex}`);
      if (prevWrapper) {
        prevWrapper.innerHTML = renderVideoFacade(SERMONS[previousIndex], previousIndex);
      }
    }

    // Update counter & tabs
    if (counter) {
      counter.textContent = `0${currentIndex + 1} / 0${SERMONS.length}`;
    }

    tabButtons.forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === currentIndex);
    });
  }

  prevBtn?.addEventListener('click', () => updateCarousel(currentIndex - 1));
  nextBtn?.addEventListener('click', () => updateCarousel(currentIndex + 1));

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.tabIndex);
      if (!Number.isNaN(idx)) {
        updateCarousel(idx);
      }
    });
  });

  // Touch swipe support
  let touchStartX = 0;
  viewport?.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  viewport?.addEventListener(
    'touchend',
    (e) => {
      const deltaX = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(deltaX) > 48) {
        updateCarousel(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    },
    { passive: true }
  );
}

function initRevealAnimations() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

function initScrollEffects() {
  const progressBar = document.getElementById('scroll-progress');
  const header = document.querySelector('.site-header');
  const backToTop = document.getElementById('back-to-top');

  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }
    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 24);
    }
    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollTop > 520);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initAnimatedCounters() {
  const counters = document.querySelectorAll('[data-count-to]');
  if (!counters.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) return;

  const animate = (el) => {
    const target = Number(el.dataset.countTo);
    const prefix = el.dataset.countPrefix || '';
    const suffix = el.dataset.countSuffix || '';
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const value = Math.round(eased * target);
      el.textContent = `${prefix}${value}${suffix}`;
      if (ratio < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}

function initScrollParallax() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const images = Array.from(document.querySelectorAll('.book-media img, .pillar-image img'));
  if (!images.length) return;

  let ticking = false;
  const update = () => {
    const vh = window.innerHeight || 800;
    images.forEach((img) => {
      const rect = img.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > vh) return;
      const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      const offset = Math.max(-14, Math.min(14, progress * -22));
      img.style.transform = `translateY(${offset.toFixed(1)}px) scale(1.06)`;
    });
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
}
