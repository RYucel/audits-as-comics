import { COMIC_BOOKS } from '../data/comics.js';

/**
 * Interactive Comic Book Reader
 * Page index mapping for any book:
 *   0                       -> Cover
 *   1 .. book.pages.length  -> Comic spread pages
 *   book.pages.length + 1   -> Back Cover (Audit Scorecard & Youth Mini Quiz)
 */

const state = {
  bookIndex: 0,
  pageIndex: 0,
  soundEnabled: true,
  activeTermIndex: null,
  quizIndex: 0,
  quizSelected: null,
  quizScore: 0,
  quizDone: false,
  zoomScale: 1,
  isFlipping: false,
};

// DOM references
const els = {
  topbarReportCode: document.getElementById('topbarReportCode'),
  topbarReportTitle: document.getElementById('topbarReportTitle'),
  brandHomeBtn: document.getElementById('brandHomeBtn'),
  bookFrame: document.getElementById('bookFrame'),
  bookViewport: document.getElementById('bookViewport'),
  pageFlipOverlay: document.getElementById('pageFlipOverlay'),
  pageCurlBtn: document.getElementById('pageCurlBtn'),
  companionPanel: document.getElementById('companionPanel'),
  pageStepper: document.getElementById('pageStepper'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn'),
  nextBtnLabel: document.getElementById('nextBtnLabel'),
  sidePrevBtn: document.getElementById('sidePrevBtn'),
  sideNextBtn: document.getElementById('sideNextBtn'),
  soundToggleBtn: document.getElementById('soundToggleBtn'),
  fullscreenBtn: document.getElementById('fullscreenBtn'),
  shareBookBtn: document.getElementById('shareBookBtn'),
  shareToast: document.getElementById('shareToast'),
  libraryToggleBtn: document.getElementById('libraryToggleBtn'),
  libraryDrawer: document.getElementById('libraryDrawer'),
  drawerBackdrop: document.getElementById('drawerBackdrop'),
  drawerCloseBtn: document.getElementById('drawerCloseBtn'),
  libraryList: document.getElementById('libraryList'),
  zoomLightbox: document.getElementById('zoomLightbox'),
  lightboxImg: document.getElementById('lightboxImg'),
  lightboxCaption: document.getElementById('lightboxCaption'),
  zoomInBtn: document.getElementById('zoomInBtn'),
  zoomOutBtn: document.getElementById('zoomOutBtn'),
  zoomResetBtn: document.getElementById('zoomResetBtn'),
  zoomLevelText: document.getElementById('zoomLevelText'),
  lightboxCloseBtn: document.getElementById('lightboxCloseBtn'),
};

let audioCtx = null;

function playPageFlipSound() {
  if (!state.soundEnabled) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    // Synthesize a subtle paper-rustle burst using filtered white noise
    const duration = 0.14;
    const bufferSize = Math.floor(audioCtx.sampleRate * duration);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.22;
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, audioCtx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(750, audioCtx.currentTime + duration);
    filter.Q.value = 1.2;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.32, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start();
  } catch {
    // Audio playback is optional
  }
}

function getCurrentBook() {
  return COMIC_BOOKS[state.bookIndex];
}

function getLastPageIndex(book = getCurrentBook()) {
  return book.pages.length + 1;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ==========================================================================
   Navigation & 3D Flip Transition
   ========================================================================== */

function goToPage(targetIndex, { animate = true } = {}) {
  const book = getCurrentBook();
  const maxIndex = getLastPageIndex(book);
  const clamped = Math.max(0, Math.min(maxIndex, targetIndex));

  if (clamped === state.pageIndex && els.bookViewport.innerHTML.trim() !== '') {
    return;
  }

  const direction = clamped > state.pageIndex ? 'next' : 'prev';

  if (animate && !state.isFlipping) {
    state.isFlipping = true;
    playPageFlipSound();

    els.pageFlipOverlay.classList.remove('flip-next', 'flip-prev', 'is-flipping');
    // Force reflow so animation restarts cleanly
    void els.pageFlipOverlay.offsetWidth;
    els.pageFlipOverlay.classList.add('is-flipping', direction === 'next' ? 'flip-next' : 'flip-prev');

    window.setTimeout(() => {
      state.pageIndex = clamped;
      state.activeTermIndex = null;
      renderBookView();
      renderControls();
    }, 150);

    window.setTimeout(() => {
      els.pageFlipOverlay.classList.remove('is-flipping', 'flip-next', 'flip-prev');
      state.isFlipping = false;
    }, 470);
  } else {
    state.pageIndex = clamped;
    state.activeTermIndex = null;
    renderBookView();
    renderControls();
  }
}

function selectBook(index, { pushHistory = true } = {}) {
  if (index < 0 || index >= COMIC_BOOKS.length) return;
  state.bookIndex = index;
  state.pageIndex = 0;
  state.activeTermIndex = null;
  resetQuiz();
  syncUrl(getCurrentBook(), { push: pushHistory });
  renderAll();
  closeLibraryDrawer();
}

function resetQuiz() {
  state.quizIndex = 0;
  state.quizSelected = null;
  state.quizScore = 0;
  state.quizDone = false;
}

/* ==========================================================================
   Rendering: Cover, Comic Spreads, Back Cover
   ========================================================================== */

function renderBookView() {
  const book = getCurrentBook();
  const lastIndex = getLastPageIndex(book);

  els.topbarReportCode.textContent = book.reportCode;
  els.topbarReportTitle.textContent = book.title;

  if (state.pageIndex === 0) {
    renderCover(book);
    els.companionPanel.hidden = true;
    els.pageCurlBtn.hidden = false;
    return;
  }

  if (state.pageIndex === lastIndex) {
    renderBackCover(book);
    els.companionPanel.hidden = true;
    els.pageCurlBtn.hidden = true;
    return;
  }

  const page = book.pages[state.pageIndex - 1];
  renderComicPage(book, page);
  renderCompanionPanel(page);
  els.pageCurlBtn.hidden = false;
}

function renderCover(book) {
  const tagsHtml = book.tags
    .map((tag) => `<span class="cover-tag">${escapeHtml(tag)}</span>`)
    .join('');

  els.bookViewport.innerHTML = `
    <article class="cover-view">
      <div class="cover-editorial">
        <div class="cover-kicker-row">
          <span class="cover-stamp">${escapeHtml(book.reportCode)}</span>
          <span class="cover-period">${escapeHtml(book.auditPeriod)}</span>
        </div>
        <h1 class="cover-title">${escapeHtml(book.title)}</h1>
        <p class="cover-institution">${escapeHtml(book.institution)}</p>
        <p class="cover-subtitle">${escapeHtml(book.subtitle)}</p>
        <div class="cover-meta-row">${tagsHtml}</div>
        <div class="cover-cta-row">
          <button type="button" class="open-book-btn" id="openBookBtn">
            <span>Kitabı Aç</span>
            <span aria-hidden="true">→</span>
          </button>
          <button type="button" class="cover-share-btn" id="coverShareBtn" title="Bu sayının direkt linkini paylaş">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            <span>Paylaş</span>
          </button>
          <span class="cover-reading-info">${book.pages.length} sayfa · ${escapeHtml(book.readingTime)}</span>
        </div>
      </div>

      <div class="cover-art-col">
        <div class="cover-art-frame" id="coverArtTrigger" role="button" tabindex="0" aria-label="Kitabı aç ve 1. sayfaya geç">
          <img
            id="activeCoverImg"
            src="${escapeHtml(book.coverImage)}"
            alt="${escapeHtml(book.title)} kapak önizlemesi"
            width="1024"
            height="576"
            fetchpriority="high"
            decoding="async"
          />
          <div class="cover-art-caption">
            <span>İnteraktif Çizgi Rapor</span>
            <strong>Özet + Mini Test Dahil</strong>
          </div>
        </div>
      </div>
    </article>
  `;

  prioritizeVisibleImage(document.getElementById('activeCoverImg'), book, 1);

  document.getElementById('openBookBtn')?.addEventListener('click', () => goToPage(1));
  document.getElementById('coverShareBtn')?.addEventListener('click', () => shareBook(book));
  const coverArt = document.getElementById('coverArtTrigger');
  coverArt?.addEventListener('click', () => goToPage(1));
  coverArt?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      goToPage(1);
    }
  });
}

function renderComicPage(book, page) {
  els.bookViewport.innerHTML = `
    <figure class="comic-page-view">
      <div class="page-badge-top">
        <span class="page-badge-num">${page.number} / ${book.pages.length}</span>
        <span>${escapeHtml(page.title)}</span>
      </div>
      <button type="button" class="zoom-trigger-btn" id="zoomTriggerBtn" title="Yakınlaştır (Z)">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
          <line x1="11" y1="8" x2="11" y2="14" />
          <line x1="8" y1="11" x2="14" y2="11" />
        </svg>
        <span>Büyüt</span>
      </button>
      <img
        class="comic-page-img"
        id="activeComicImg"
        src="${escapeHtml(page.image)}"
        alt="${escapeHtml(page.alt)}"
        width="1024"
        height="576"
        fetchpriority="high"
        decoding="async"
      />
    </figure>
  `;

  const activeImg = document.getElementById('activeComicImg');
  prioritizeVisibleImage(activeImg, book, page.number);

  const openCurrentZoom = () => openLightbox(page.image, `Sayfa ${page.number}: ${page.title}`);
  document.getElementById('zoomTriggerBtn')?.addEventListener('click', openCurrentZoom);
  activeImg?.addEventListener('dblclick', openCurrentZoom);
}

function renderCompanionPanel(page) {
  els.companionPanel.hidden = false;

  const chipsHtml = (page.terms || [])
    .map((item, idx) => {
      const expanded = state.activeTermIndex === idx ? 'true' : 'false';
      return `
        <button
          type="button"
          class="term-chip"
          data-term-idx="${idx}"
          aria-expanded="${expanded}"
        >
          <span>${escapeHtml(item.term)}</span>
          <span aria-hidden="true">?</span>
        </button>
      `;
    })
    .join('');

  const activeTerm =
    state.activeTermIndex !== null && page.terms[state.activeTermIndex]
      ? page.terms[state.activeTermIndex]
      : null;

  const definitionHtml = activeTerm
    ? `
      <div class="term-definition-card" role="region" aria-live="polite">
        <strong>${escapeHtml(activeTerm.term)}:</strong>
        ${escapeHtml(activeTerm.definition)}
      </div>
    `
    : '';

  els.companionPanel.innerHTML = `
    <div class="companion-top">
      <div class="companion-heading-wrap">
        <span class="companion-kicker">BU SAYFADA NE OLUYOR? — GENÇ DİLİYLE ÖZET</span>
        <p class="companion-summary">${escapeHtml(page.summary)}</p>
        ${page.callout ? `<p class="companion-callout">${escapeHtml(page.callout)}</p>` : ''}
      </div>
    </div>
    <div class="terms-row">
      <span class="terms-label">Terimlere Tıkla-Öğren:</span>
      ${chipsHtml}
    </div>
    ${definitionHtml}
  `;

  els.companionPanel.querySelectorAll('.term-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.termIdx);
      state.activeTermIndex = state.activeTermIndex === idx ? null : idx;
      renderCompanionPanel(page);
    });
  });
}

function renderBackCover(book) {
  const metricsHtml = book.keyMetrics
    .map(
      (m) => `
      <div class="metric-card" data-tone="${escapeHtml(m.tone)}">
        <span class="metric-label">${escapeHtml(m.label)}</span>
        <span class="metric-value">${escapeHtml(m.value)}</span>
      </div>
    `
    )
    .join('');

  els.bookViewport.innerHTML = `
    <article class="backcover-view">
      <div class="scorecard-col">
        <div>
          <p class="section-eyebrow">DENETİM KARNESİ · ${escapeHtml(book.reportCode)}</p>
          <h2 class="backcover-heading">Raporun Kısa Özeti</h2>
        </div>

        <div class="metrics-grid">${metricsHtml}</div>

        <div class="takeaway-box">
          <strong>Bu rapor bize neden önemli bir şey anlatıyor?</strong>
          ${escapeHtml(book.takeaway || '')}
        </div>

        <div class="backcover-actions">
          <button type="button" class="secondary-action-btn" id="rereadBookBtn">↺ Baştan Oku</button>
          <button type="button" class="secondary-action-btn" id="endShareBtn">Bu Sayıyı Paylaş</button>
          <button type="button" class="secondary-action-btn" id="openLibraryFromEndBtn">Kitaplığı Aç</button>
          ${
            state.bookIndex < COMIC_BOOKS.length - 1
              ? `<button type="button" class="secondary-action-btn" id="nextBookFromEndBtn" style="background:var(--crimson);color:#fff;border-color:var(--crimson);">Sonraki Sayı: ${escapeHtml(COMIC_BOOKS[state.bookIndex + 1].reportCode)} →</button>`
              : ''
          }
        </div>
      </div>

      <div class="quiz-col" id="quizContainer"></div>
    </article>
  `;

  document.getElementById('rereadBookBtn')?.addEventListener('click', () => goToPage(0));
  document.getElementById('endShareBtn')?.addEventListener('click', () => shareBook(book));
  document.getElementById('openLibraryFromEndBtn')?.addEventListener('click', openLibraryDrawer);
  document.getElementById('nextBookFromEndBtn')?.addEventListener('click', () => selectBook(state.bookIndex + 1));
  renderQuiz(book);
}

function renderQuiz(book) {
  const container = document.getElementById('quizContainer');
  if (!container) return;

  const questions = book.quiz || [];
  if (!questions.length) {
    container.innerHTML = '<p>Bu sayı için henüz test eklenmedi.</p>';
    return;
  }

  if (state.quizDone) {
    const perfect = state.quizScore === questions.length;
    container.innerHTML = `
      <div class="quiz-header">
        <p class="section-eyebrow">MİNİ DENETÇİ TESTİ</p>
        <span class="quiz-progress">Tamamlandı</span>
      </div>
      <div class="quiz-badge-result">
        <h3 class="quiz-badge-title">
          ${perfect ? 'Genç Sayıştay Denetçisi Rozeti Kazandın!' : 'Harika Bir Denetim Turuydu!'}
        </h3>
        <p style="margin:0; font-size:0.88rem; line-height:1.5;">
          ${questions.length} sorudan <strong>${state.quizScore}</strong> tanesini doğru yanıtladın.
          Artık ${escapeHtml(book.reportCode)} bulgularını arkadaşlarına bile tek nefeste anlatabilirsin!
        </p>
        <button type="button" class="secondary-action-btn" id="retryQuizBtn">Testi Tekrar Çöz</button>
      </div>
    `;

    document.getElementById('retryQuizBtn')?.addEventListener('click', () => {
      resetQuiz();
      renderQuiz(book);
    });
    return;
  }

  const currentQ = questions[state.quizIndex];
  const answered = state.quizSelected !== null;

  const optionsHtml = currentQ.options
    .map((opt, idx) => {
      let cls = 'quiz-option-btn';
      if (answered) {
        if (idx === currentQ.correctIndex) cls += ' is-correct';
        else if (idx === state.quizSelected) cls += ' is-wrong';
      }
      return `
        <button
          type="button"
          class="${cls}"
          data-opt-idx="${idx}"
          ${answered ? 'disabled' : ''}
        >
          ${escapeHtml(opt)}
        </button>
      `;
    })
    .join('');

  const isCorrect = state.quizSelected === currentQ.correctIndex;
  const feedbackHtml = answered
    ? `
      <div class="quiz-feedback ${isCorrect ? 'is-correct' : ''}">
        ${escapeHtml(currentQ.explanation)}
      </div>
      <button type="button" class="quiz-next-btn" id="quizNextBtn">
        ${state.quizIndex < questions.length - 1 ? 'Sonraki Soru →' : 'Sonucu Gör →'}
      </button>
    `
    : '';

  container.innerHTML = `
    <div class="quiz-header">
      <p class="section-eyebrow">MİNİ DENETÇİ TESTİ</p>
      <span class="quiz-progress">Soru ${state.quizIndex + 1} / ${questions.length}</span>
    </div>
    <h3 class="quiz-question">${escapeHtml(currentQ.question)}</h3>
    <div class="quiz-options">${optionsHtml}</div>
    ${feedbackHtml}
  `;

  container.querySelectorAll('.quiz-option-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.optIdx);
      state.quizSelected = idx;
      if (idx === currentQ.correctIndex) {
        state.quizScore += 1;
      }
      renderQuiz(book);
    });
  });

  document.getElementById('quizNextBtn')?.addEventListener('click', () => {
    if (state.quizIndex < questions.length - 1) {
      state.quizIndex += 1;
      state.quizSelected = null;
    } else {
      state.quizDone = true;
    }
    renderQuiz(book);
  });
}

/* ==========================================================================
   Bottom Stepper & Controls
   ========================================================================== */

function renderControls() {
  const book = getCurrentBook();
  const lastIndex = getLastPageIndex(book);

  const atStart = state.pageIndex === 0;
  const atEnd = state.pageIndex === lastIndex;

  els.prevBtn.disabled = atStart;
  els.sidePrevBtn.disabled = atStart;
  els.nextBtn.disabled = atEnd;
  els.sideNextBtn.disabled = atEnd;

  if (atStart) {
    els.nextBtnLabel.textContent = 'Kitabı Aç';
  } else if (state.pageIndex === book.pages.length) {
    els.nextBtnLabel.textContent = 'Karne & Test';
  } else {
    els.nextBtnLabel.textContent = 'Sonraki';
  }

  const steps = [
    { index: 0, label: 'Kapak' },
    ...book.pages.map((p) => ({ index: p.number, label: String(p.number) })),
    { index: lastIndex, label: 'Karne' },
  ];

  els.pageStepper.innerHTML = steps
    .map(
      (step) => `
      <button
        type="button"
        class="step-btn"
        role="tab"
        aria-selected="${step.index === state.pageIndex ? 'true' : 'false'}"
        data-step-index="${step.index}"
      >
        ${escapeHtml(step.label)}
      </button>
    `
    )
    .join('');

  els.pageStepper.querySelectorAll('.step-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      goToPage(Number(btn.dataset.stepIndex));
    });
  });
}

/* ==========================================================================
   Library Drawer
   ========================================================================== */

function renderLibrary() {
  const labelEl = els.libraryToggleBtn.querySelector('.btn-label');
  if (labelEl) {
    labelEl.textContent = `Kitaplık (${COMIC_BOOKS.length})`;
  }

  const drawerOpen = els.libraryDrawer.classList.contains('is-open');

  const booksHtml = COMIC_BOOKS.map((book, idx) => {
    const thumbSrc = escapeHtml(book.thumbImage || book.coverImage);
    const imgAttr = drawerOpen ? `src="${thumbSrc}"` : `data-src="${thumbSrc}"`;
    return `
      <button
        type="button"
        class="library-book-card ${idx === state.bookIndex ? 'is-active' : ''}"
        data-book-index="${idx}"
      >
        <img
          class="library-thumb"
          ${imgAttr}
          alt="${escapeHtml(book.title)}"
          width="320"
          height="180"
          loading="lazy"
          decoding="async"
        />
        <div class="library-book-meta">
          <span class="library-code">${escapeHtml(book.reportCode)}</span>
          <span class="library-book-title">${escapeHtml(book.title)}</span>
          <span class="library-book-sub">${escapeHtml(book.institution)} · ${book.pages.length} sayfa</span>
        </div>
      </button>
    `;
  }).join('');

  const totalPages = COMIC_BOOKS.reduce((sum, b) => sum + b.pages.length, 0);
  const totalQuestions = COMIC_BOOKS.reduce((sum, b) => sum + (b.quiz?.length || 0), 0);

  els.libraryList.innerHTML = `
    ${booksHtml}
    <div class="library-upcoming">
      <strong>Sayıştay Seçkisi · ${COMIC_BOOKS.length} Cilt Yayında</strong>
      Toplam ${totalPages} çizgi roman sayfası ve ${totalQuestions} soruluk Mini Denetçi Testi ile KKTC Sayıştay raporları gençlerin dilinde.
    </div>
  `;

  els.libraryList.querySelectorAll('.library-book-card').forEach((btn) => {
    btn.addEventListener('click', () => selectBook(Number(btn.dataset.bookIndex)));
  });
}

function hydrateLibraryThumbnails() {
  els.libraryList.querySelectorAll('img[data-src]').forEach((img) => {
    img.src = img.dataset.src;
    img.removeAttribute('data-src');
  });
}

function openLibraryDrawer() {
  hydrateLibraryThumbnails();
  els.drawerBackdrop.hidden = false;
  els.libraryDrawer.classList.add('is-open');
  els.libraryDrawer.setAttribute('aria-hidden', 'false');
  els.libraryToggleBtn.setAttribute('aria-expanded', 'true');
}

function closeLibraryDrawer() {
  els.drawerBackdrop.hidden = true;
  els.libraryDrawer.classList.remove('is-open');
  els.libraryDrawer.setAttribute('aria-hidden', 'true');
  els.libraryToggleBtn.setAttribute('aria-expanded', 'false');
}

/* ==========================================================================
   Zoom Lightbox
   ========================================================================== */

function openLightbox(src, caption) {
  state.zoomScale = 1;
  els.lightboxImg.src = src;
  els.lightboxImg.alt = caption;
  els.lightboxCaption.textContent = caption;
  applyZoom();
  els.zoomLightbox.hidden = false;
}

function closeLightbox() {
  els.zoomLightbox.hidden = true;
}

function applyZoom() {
  els.lightboxImg.style.transform = `scale(${state.zoomScale})`;
  els.zoomLevelText.textContent = `${Math.round(state.zoomScale * 100)}%`;
}

/* ==========================================================================
   Event Listeners & Touch Swipe
   ========================================================================== */

function bindEvents() {
  els.brandHomeBtn.addEventListener('click', () => goToPage(0));
  els.prevBtn.addEventListener('click', () => goToPage(state.pageIndex - 1));
  els.nextBtn.addEventListener('click', () => goToPage(state.pageIndex + 1));
  els.sidePrevBtn.addEventListener('click', () => goToPage(state.pageIndex - 1));
  els.sideNextBtn.addEventListener('click', () => goToPage(state.pageIndex + 1));
  els.pageCurlBtn.addEventListener('click', () => goToPage(state.pageIndex + 1));

  els.soundToggleBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    els.soundToggleBtn.setAttribute('aria-pressed', String(state.soundEnabled));
  });

  els.fullscreenBtn.addEventListener('click', toggleFullscreen);
  els.shareBookBtn?.addEventListener('click', () => shareBook(getCurrentBook()));

  window.addEventListener('popstate', () => {
    applyUrlState();
    renderAll();
  });

  els.libraryToggleBtn.addEventListener('click', () => {
    const isOpen = els.libraryDrawer.classList.contains('is-open');
    if (isOpen) closeLibraryDrawer();
    else openLibraryDrawer();
  });
  els.drawerCloseBtn.addEventListener('click', closeLibraryDrawer);
  els.drawerBackdrop.addEventListener('click', closeLibraryDrawer);

  // Lightbox controls
  els.zoomInBtn.addEventListener('click', () => {
    state.zoomScale = Math.min(2.5, +(state.zoomScale + 0.25).toFixed(2));
    applyZoom();
  });
  els.zoomOutBtn.addEventListener('click', () => {
    state.zoomScale = Math.max(0.75, +(state.zoomScale - 0.25).toFixed(2));
    applyZoom();
  });
  els.zoomResetBtn.addEventListener('click', () => {
    state.zoomScale = 1;
    applyZoom();
  });
  els.lightboxCloseBtn.addEventListener('click', closeLightbox);
  els.zoomLightbox.addEventListener('click', (e) => {
    if (e.target === els.zoomLightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!els.zoomLightbox.hidden) closeLightbox();
      else if (els.libraryDrawer.classList.contains('is-open')) closeLibraryDrawer();
      return;
    }

    if (!els.zoomLightbox.hidden) return;
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      goToPage(state.pageIndex + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goToPage(state.pageIndex - 1);
    } else if (e.key.toLowerCase() === 'z') {
      const book = getCurrentBook();
      if (state.pageIndex >= 1 && state.pageIndex <= book.pages.length) {
        const page = book.pages[state.pageIndex - 1];
        openLightbox(page.image, `Sayfa ${page.number}: ${page.title}`);
      }
    } else if (e.key.toLowerCase() === 'f') {
      toggleFullscreen();
    }
  });

  // Touch swipe inside book frame
  let touchStartX = 0;
  let touchStartY = 0;
  els.bookFrame.addEventListener(
    'touchstart',
    (e) => {
      if (!e.touches.length) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  els.bookFrame.addEventListener(
    'touchend',
    (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) goToPage(state.pageIndex + 1);
        else goToPage(state.pageIndex - 1);
      }
    },
    { passive: true }
  );
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

const preloadedUrls = new Set();
let preloadSessionId = 0;

function prioritizeVisibleImage(imgEl, book, currentPageNumber) {
  if (!imgEl) return;

  const onVisibleReady = () => {
    imgEl.classList.add('is-loaded');
    preloadedUrls.add(imgEl.getAttribute('src'));
    scheduleSequentialPreload(book, currentPageNumber);
  };

  if (imgEl.complete && imgEl.naturalWidth > 0) {
    onVisibleReady();
  } else {
    imgEl.classList.add('is-loading');
    imgEl.addEventListener('load', () => {
      imgEl.classList.remove('is-loading');
      onVisibleReady();
    }, { once: true });
    imgEl.addEventListener('error', () => {
      imgEl.classList.remove('is-loading');
    }, { once: true });
  }
}

function scheduleSequentialPreload(book, startFromPageNumber = 1) {
  const session = ++preloadSessionId;

  // Order pages starting from the next page the reader is most likely to turn to
  const ordered = [
    ...book.pages.filter((p) => p.number >= startFromPageNumber),
    ...book.pages.filter((p) => p.number < startFromPageNumber),
  ]
    .map((p) => p.image)
    .filter((url) => !preloadedUrls.has(url));

  const loadNext = (idx) => {
    if (session !== preloadSessionId) return;
    if (idx >= ordered.length) {
      // Once the active book's 5 pages are cached, quietly hydrate 17 KB drawer thumbnails during idle time
      const idleFn = window.requestIdleCallback || ((cb) => window.setTimeout(cb, 300));
      idleFn(() => {
        if (session === preloadSessionId) hydrateLibraryThumbnails();
      });
      return;
    }

    const url = ordered[idx];
    if (preloadedUrls.has(url)) {
      loadNext(idx + 1);
      return;
    }

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      preloadedUrls.add(url);
      loadNext(idx + 1);
    };
    img.onerror = () => loadNext(idx + 1);
    img.src = url;
  };

  loadNext(0);
}

let toastTimer = null;

function showShareToast(message) {
  if (!els.shareToast) return;
  els.shareToast.textContent = message;
  els.shareToast.hidden = false;
  window.requestAnimationFrame(() => {
    els.shareToast.classList.add('is-visible');
  });
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    els.shareToast.classList.remove('is-visible');
    window.setTimeout(() => {
      els.shareToast.hidden = true;
    }, 200);
  }, 2800);
}

function getBookShareUrl(book) {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('rapor', book.id);
  return url.toString();
}

function syncUrl(book, { push = false } = {}) {
  const targetUrl = getBookShareUrl(book);
  document.title = `${book.reportCode} — ${book.title} | Sayıştay Çizgi Kitaplığı`;
  try {
    if (push) {
      window.history.pushState({ bookId: book.id }, '', targetUrl);
    } else {
      window.history.replaceState({ bookId: book.id }, '', targetUrl);
    }
  } catch {
    // Ignore history API restrictions in opaque origins
  }
}

function applyUrlState() {
  const params = new URLSearchParams(window.location.search);
  const hashId = window.location.hash ? decodeURIComponent(window.location.hash.slice(1)) : '';
  const requestedId = (params.get('rapor') || hashId || '').trim();

  if (requestedId) {
    const foundIdx = COMIC_BOOKS.findIndex((b) => b.id === requestedId);
    if (foundIdx !== -1) {
      state.bookIndex = foundIdx;
    }
  }

  const book = getCurrentBook();
  const sayfaParam = params.get('sayfa');
  if (sayfaParam !== null) {
    const parsedPage = Number(sayfaParam);
    if (Number.isInteger(parsedPage) && parsedPage >= 0 && parsedPage <= getLastPageIndex(book)) {
      state.pageIndex = parsedPage;
    } else {
      state.pageIndex = 0;
    }
  } else {
    state.pageIndex = 0;
  }

  state.activeTermIndex = null;
  resetQuiz();
  document.title = `${book.reportCode} — ${book.title} | Sayıştay Çizgi Kitaplığı`;
}

async function copyTextFallback(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
}

async function shareBook(book) {
  const shareUrl = getBookShareUrl(book);
  const shareTitle = `${book.reportCode} — ${book.title}`;
  const shareText = `${book.title} (${book.institution}) — Sayıştay Çizgi Kitaplığı`;
  const isTouchDevice = window.matchMedia?.('(pointer: coarse)').matches;

  if (isTouchDevice && navigator.share) {
    try {
      await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
      return;
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }
  }

  try {
    await copyTextFallback(shareUrl);
    showShareToast(`Paylaşım linki kopyalandı: ${book.reportCode}`);
  } catch {
    showShareToast(shareUrl);
  }
}

function renderAll() {
  renderLibrary();
  renderBookView();
  renderControls();
}

// Initialize
bindEvents();
applyUrlState();
renderAll();
