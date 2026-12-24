/* ==========================================================================
   Cathedral EdTech & Library Menu — Interactive Portal Logic (Zero-Dependency)
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.CATHEDRAL_DATA;
  const STORAGE_KEY = 'cathedral_edtech_weekly_schedule_v1';

  const state = {
    activeCategory: 'all',
    searchQuery: '',
    activeRecipeId: null,
    schedule: loadSchedule(),
    prefillSource: ''
  };

  // DOM References
  const el = {
    heroOfficeHours: document.getElementById('hero-office-hours'),
    scheduleWeekLabel: document.getElementById('schedule-week-label'),
    scheduleOfficeNote: document.getElementById('schedule-office-note'),
    scheduleList: document.getElementById('schedule-list'),

    recipeSearch: document.getElementById('recipe-search'),
    categoryFilters: document.getElementById('category-filters'),
    recipeGrid: document.getElementById('recipe-grid'),
    recipeCount: document.getElementById('recipe-count'),
    recipeEmpty: document.getElementById('recipe-empty'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),

    cafeMenuTiers: document.getElementById('cafe-menu-tiers'),

    bookingForm: document.getElementById('booking-form'),
    prefillBanner: document.getElementById('prefill-banner'),
    prefillBannerText: document.getElementById('prefill-banner-text'),
    clearPrefillBtn: document.getElementById('clear-prefill-btn'),
    teacherName: document.getElementById('teacher-name'),
    teacherDept: document.getElementById('teacher-dept'),
    requestType: document.getElementById('request-type'),
    preferredDate: document.getElementById('preferred-date'),
    preferredPeriod: document.getElementById('preferred-period'),
    bookingNotes: document.getElementById('booking-notes'),
    formValidationMsg: document.getElementById('form-validation-msg'),
    bookingPreview: document.getElementById('booking-preview'),
    btnMailto: document.getElementById('btn-mailto'),
    btnGcal: document.getElementById('btn-gcal'),
    btnCopy: document.getElementById('btn-copy'),
    btnCopyLabel: document.getElementById('btn-copy-label'),

    recipeModal: document.getElementById('recipe-modal'),
    closeRecipeModal: document.getElementById('close-recipe-modal'),
    modalMetaBadges: document.getElementById('modal-meta-badges'),
    printMetaLine: document.getElementById('print-meta-line'),
    modalRecipeTitle: document.getElementById('modal-recipe-title'),
    modalRecipeWhy: document.getElementById('modal-recipe-why'),
    modalRecipeSteps: document.getElementById('modal-recipe-steps'),
    modalRecipeProtip: document.getElementById('modal-recipe-protip'),
    modalRecipeGotcha: document.getElementById('modal-recipe-gotcha'),
    modalPrintBtn: document.getElementById('modal-print-btn'),
    modalBookBtn: document.getElementById('modal-book-btn'),

    editModeModal: document.getElementById('edit-mode-modal'),
    openEditModeBtn: document.getElementById('open-edit-mode-btn'),
    closeEditModal: document.getElementById('close-edit-modal'),
    cancelEditBtn: document.getElementById('cancel-edit-btn'),
    resetScheduleBtn: document.getElementById('reset-schedule-btn'),
    scheduleEditorForm: document.getElementById('schedule-editor-form'),
    editWeekLabel: document.getElementById('edit-week-label'),
    editOfficeHours: document.getElementById('edit-office-hours'),
    editOfficeNote: document.getElementById('edit-office-note'),
    editorSessionsList: document.getElementById('editor-sessions-list'),
    addSessionBtn: document.getElementById('add-session-btn'),

    toast: document.getElementById('toast')
  };

  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function cloneDefaultSchedule() {
    return JSON.parse(JSON.stringify(DATA.defaultSchedule));
  }

  function loadSchedule() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return cloneDefaultSchedule();
      const parsed = JSON.parse(saved);
      if (!parsed || !Array.isArray(parsed.sessions)) return cloneDefaultSchedule();
      return parsed;
    } catch (_err) {
      return cloneDefaultSchedule();
    }
  }

  function saveSchedule(scheduleObj) {
    state.schedule = scheduleObj;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(scheduleObj));
    } catch (_err) {
      // Ignore storage quota / private-mode errors gracefully
    }
  }

  function getNextSchoolDayIso() {
    const now = new Date();
    const target = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const day = target.getDay();
    if (day === 6) target.setDate(target.getDate() + 2); // Sat -> Mon
    if (day === 0) target.setDate(target.getDate() + 1); // Sun -> Mon
    const yyyy = target.getFullYear();
    const mm = String(target.getMonth() + 1).padStart(2, '0');
    const dd = String(target.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function formatFriendlyDate(isoDate) {
    if (!isoDate) return 'Flexible / Next Open Day';
    const parts = isoDate.split('-').map(Number);
    if (parts.length !== 3) return isoDate;
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    return d.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.remove('hidden');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.toast.classList.add('hidden');
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     Feature 4: Render Weekly Pop-Up PD & Open-Gym Schedule
     ------------------------------------------------------------------------ */
  function renderSchedule() {
    const { weekLabel, officeHoursBadge, officeNote, sessions } = state.schedule;
    el.heroOfficeHours.textContent = officeHoursBadge || 'Drop-In: 7:30 AM – 3:30 PM';
    el.scheduleWeekLabel.textContent = weekLabel || DATA.defaultSchedule.weekLabel;
    el.scheduleOfficeNote.textContent = officeNote || '';

    if (!sessions.length) {
      el.scheduleList.innerHTML = `
        <div class="schedule-item" role="listitem">
          <div>
            <span class="schedule-tag">Open-Gym</span>
            <h3 class="schedule-title">1-on-1 Drop-In Coaching Available</h3>
            <p class="schedule-desc">Stop by the Library Coach Desk anytime or book a 15-minute slot below.</p>
          </div>
        </div>
      `;
      return;
    }

    el.scheduleList.innerHTML = sessions
      .map(
        (s) => `
        <article class="schedule-item" role="listitem">
          <div>
            <div class="schedule-item-top">
              <span class="schedule-tag">${escapeHtml(s.tag)}</span>
              <span class="schedule-when">${escapeHtml(s.when)}</span>
            </div>
            <h3 class="schedule-title">${escapeHtml(s.title)}</h3>
            <p class="schedule-desc">${escapeHtml(s.description)}</p>
          </div>
          <div class="schedule-item-footer">
            <span>📍 ${escapeHtml(s.location)}</span>
            <button
              type="button"
              class="schedule-rsvp-btn"
              data-pd-title="${escapeHtml(s.title)}"
              data-pd-when="${escapeHtml(s.when)}"
            >
              Follow Up →
            </button>
          </div>
        </article>
      `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     Feature 1: Quick-Card Recipe Library (Search, Filter, Cards, Modal)
     ------------------------------------------------------------------------ */
  function renderCategoryFilters() {
    el.categoryFilters.innerHTML = DATA.categories
      .map((cat) => {
        const activeClass = state.activeCategory === cat.id ? ' active' : '';
        return `
          <button
            type="button"
            class="filter-pill${activeClass}"
            data-category="${escapeHtml(cat.id)}"
            aria-pressed="${state.activeCategory === cat.id ? 'true' : 'false'}"
          >
            ${escapeHtml(cat.label)}
          </button>
        `;
      })
      .join('');
  }

  function getFilteredRecipes() {
    const q = state.searchQuery.trim().toLowerCase();
    return DATA.recipes.filter((recipe) => {
      const catMatch = state.activeCategory === 'all' || recipe.category === state.activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        recipe.title,
        recipe.category,
        recipe.why,
        recipe.difficulty,
        recipe.time,
        recipe.proTip,
        recipe.gotcha,
        ...(recipe.tags || []),
        ...recipe.steps.map((s) => `${s.title} ${s.path} ${s.detail}`)
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderRecipes() {
    const items = getFilteredRecipes();
    el.recipeCount.textContent = String(items.length);

    if (items.length === 0) {
      el.recipeGrid.innerHTML = '';
      el.recipeEmpty.classList.remove('hidden');
      return;
    }

    el.recipeEmpty.classList.add('hidden');
    el.recipeGrid.innerHTML = items
      .map(
        (r) => `
        <button
          type="button"
          class="recipe-card"
          data-recipe-id="${escapeHtml(r.id)}"
          data-accent="${escapeHtml(r.accent)}"
        >
          <div>
            <div class="card-badges">
              <span class="cat-badge" data-accent="${escapeHtml(r.accent)}">${escapeHtml(r.category)}</span>
              <span class="card-meta-right">
                <span class="time-badge">⏱ ${escapeHtml(r.time)}</span>
                <span class="diff-badge">${escapeHtml(r.difficulty)}</span>
              </span>
            </div>
            <h3 class="recipe-card-title">${escapeHtml(r.title)}</h3>
            <p class="recipe-card-why">${escapeHtml(r.why)}</p>
          </div>
          <div class="recipe-card-footer">
            <span class="recipe-card-steps-count">${r.steps.length} click-path steps</span>
            <span class="open-recipe-cta">Open Quick-Card →</span>
          </div>
        </button>
      `
      )
      .join('');
  }

  function openRecipeModal(recipeId) {
    const recipe = DATA.recipes.find((r) => r.id === recipeId);
    if (!recipe) return;

    state.activeRecipeId = recipe.id;

    el.modalMetaBadges.innerHTML = `
      <span class="cat-badge" data-accent="${escapeHtml(recipe.accent)}">${escapeHtml(recipe.category)}</span>
      <span class="time-badge">⏱ ${escapeHtml(recipe.time)}</span>
      <span class="diff-badge">${escapeHtml(recipe.difficulty)}</span>
    `;
    el.printMetaLine.textContent = `${recipe.category}  •  ${recipe.time}  •  ${recipe.difficulty}`;
    el.modalRecipeTitle.textContent = recipe.title;
    el.modalRecipeWhy.textContent = recipe.why;

    el.modalRecipeSteps.innerHTML = recipe.steps
      .map(
        (step, idx) => `
        <li class="recipe-step-item">
          <span class="step-num" aria-hidden="true">${idx + 1}</span>
          <div>
            <span class="step-title">${escapeHtml(step.title)}</span>
            <span class="step-path">${escapeHtml(step.path)}</span>
            <p class="step-detail">${escapeHtml(step.detail)}</p>
          </div>
        </li>
      `
      )
      .join('');

    el.modalRecipeProtip.textContent = recipe.proTip;
    el.modalRecipeGotcha.textContent = recipe.gotcha;

    el.recipeModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    el.closeRecipeModal.focus();
  }

  function closeRecipeModal() {
    el.recipeModal.classList.add('hidden');
    document.body.style.overflow = '';
    document.body.classList.remove('printing-recipe');
  }

  function printActiveRecipe() {
    document.body.classList.add('printing-recipe');
    window.print();
    window.setTimeout(() => {
      document.body.classList.remove('printing-recipe');
    }, 300);
  }

  /* ------------------------------------------------------------------------
     Feature 2: Boutique Café Library Collaboration Menu
     ------------------------------------------------------------------------ */
  function renderCafeMenu() {
    el.cafeMenuTiers.innerHTML = DATA.menuTiers
      .map(
        (tier) => `
        <section class="cafe-tier" aria-labelledby="tier-${escapeHtml(tier.id)}">
          <div class="cafe-tier-head">
            <h3 class="cafe-tier-title" id="tier-${escapeHtml(tier.id)}">
              ${escapeHtml(tier.title)}
              <span class="tier-time-pill">${escapeHtml(tier.timeLabel)}</span>
            </h3>
            <p class="cafe-tier-note">${escapeHtml(tier.subtitle)}</p>
          </div>
          <div class="cafe-items-grid">
            ${tier.items
              .map(
                (item) => `
                <article class="cafe-item">
                  <div>
                    <div class="cafe-item-top">
                      <h4 class="cafe-item-name">${escapeHtml(item.name)}</h4>
                      <span class="cafe-item-duration">${escapeHtml(item.duration)}</span>
                    </div>
                    <p class="cafe-item-desc">${escapeHtml(item.description)}</p>
                  </div>
                  <div class="cafe-item-bottom">
                    <span class="cafe-item-tag">✦ ${escapeHtml(item.tag)}</span>
                    <button
                      type="button"
                      class="order-btn"
                      data-menu-name="${escapeHtml(item.name)}"
                      data-menu-tier="${escapeHtml(tier.title)}"
                      data-menu-type="${escapeHtml(item.requestType)}"
                    >
                      Order This for My Class →
                    </button>
                  </div>
                </article>
              `
              )
              .join('')}
          </div>
        </section>
      `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     Feature 3: 1-Click "Book Mrs. Bohannon" Coaching & Collab Builder
     ------------------------------------------------------------------------ */
  function prefillBooking({ requestType, notes, bannerLabel }) {
    if (requestType) {
      el.requestType.value = requestType;
    }
    if (notes) {
      el.bookingNotes.value = notes;
    }
    if (bannerLabel) {
      state.prefillSource = bannerLabel;
      el.prefillBannerText.textContent = `Pre-filled from: ${bannerLabel}`;
      el.prefillBanner.classList.remove('hidden');
    }

    updateBookingPreview();

    const bookingSection = document.getElementById('booking-section');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    el.bookingForm.classList.remove('highlight-pulse');
    void el.bookingForm.offsetWidth;
    el.bookingForm.classList.add('highlight-pulse');

    window.setTimeout(() => {
      if (!el.teacherName.value.trim()) {
        el.teacherName.focus({ preventScroll: true });
      } else {
        el.bookingNotes.focus({ preventScroll: true });
      }
    }, 350);
  }

  function getBookingData() {
    return {
      teacherName: el.teacherName.value.trim(),
      department: el.teacherDept.value.trim(),
      requestType: el.requestType.value,
      preferredDate: el.preferredDate.value,
      preferredPeriod: el.preferredPeriod.value,
      notes: el.bookingNotes.value.trim()
    };
  }

  function buildFormattedBookingMessage(data) {
    const teacherDisplay = data.teacherName || '[Your Name]';
    const deptDisplay = data.department || '[Department]';
    const dateDisplay = formatFriendlyDate(data.preferredDate);

    const subject = `[Cathedral EdTech/Library] ${data.requestType} — ${teacherDisplay} (${deptDisplay})`;
    const bodyLines = [
      'Hi Mrs. Bohannon,',
      '',
      'I would love to connect for the following coaching / library request:',
      '',
      `• Teacher: ${teacherDisplay}`,
      `• Department: ${deptDisplay}`,
      `• Request Type: ${data.requestType}`,
      `• Preferred Date: ${dateDisplay}`,
      `• Preferred Period: ${data.preferredPeriod}`,
      `• Notes / Goal: ${data.notes || 'Open to a quick 15-minute brainstorm!'}`,
      '',
      'Thank you so much!',
      teacherDisplay
    ];

    return {
      subject,
      body: bodyLines.join('\n')
    };
  }

  function updateBookingPreview() {
    const data = getBookingData();
    const { subject, body } = buildFormattedBookingMessage(data);
    el.bookingPreview.textContent = `Subject: ${subject}\n\n${body}`;
    if (data.teacherName && data.department) {
      el.formValidationMsg.textContent = '';
    }
  }

  function validateBookingForAction() {
    const data = getBookingData();
    if (!data.teacherName) {
      el.formValidationMsg.textContent = 'Please add your name first so Mrs. Bohannon knows who is booking.';
      el.teacherName.focus();
      return null;
    }
    if (!data.department) {
      el.formValidationMsg.textContent = 'Please select your department.';
      el.teacherDept.focus();
      return null;
    }
    el.formValidationMsg.textContent = '';
    return data;
  }

  function handleOpenMailto() {
    const data = validateBookingForAction();
    if (!data) return;

    const { subject, body } = buildFormattedBookingMessage(data);
    const mailtoUrl =
      `mailto:${encodeURIComponent(DATA.coachEmail)}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    showToast('Opening your pre-filled email to Mrs. Bohannon...');
  }

  function handleOpenGoogleCalendar() {
    const data = validateBookingForAction();
    if (!data) return;

    const { body } = buildFormattedBookingMessage(data);
    const dateCompact = (data.preferredDate || getNextSchoolDayIso()).replace(/-/g, '');
    const slot = DATA.periodTimes[data.preferredPeriod] || { start: '095000', end: '101000' };
    const datesParam = `${dateCompact}T${slot.start}/${dateCompact}T${slot.end}`;

    const title = `${data.requestType}: ${data.teacherName} & Mrs. Bohannon`;
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      dates: datesParam,
      ctz: DATA.timezone,
      details: body,
      location: 'Cathedral Library / Learning Commons (or Teacher Classroom)',
      add: DATA.coachEmail
    });

    const gcalUrl = `https://calendar.google.com/calendar/render?${params.toString()}`;
    window.open(gcalUrl, '_blank', 'noopener,noreferrer');
    showToast('Google Calendar invite opened with Mrs. Bohannon invited!');
  }

  async function handleCopyRequest() {
    const data = getBookingData();
    const { subject, body } = buildFormattedBookingMessage(data);
    const fullText = `To: ${DATA.coachEmail}\nSubject: ${subject}\n\n${body}`;

    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(fullText);
        copied = true;
      } catch (_err) {
        copied = false;
      }
    }

    if (!copied) {
      const tempArea = document.createElement('textarea');
      tempArea.value = fullText;
      tempArea.setAttribute('readonly', '');
      tempArea.style.position = 'fixed';
      tempArea.style.opacity = '0';
      document.body.appendChild(tempArea);
      tempArea.select();
      try {
        copied = document.execCommand('copy');
      } catch (_err) {
        copied = false;
      }
      document.body.removeChild(tempArea);
    }

    if (copied) {
      el.btnCopyLabel.textContent = 'Copied to Clipboard ✓';
      showToast('Request copied! Paste into Gmail or Chat anytime.');
      window.setTimeout(() => {
        el.btnCopyLabel.textContent = 'Copy Request to Clipboard';
      }, 2400);
    } else {
      showToast('Copy failed — you can select and copy the preview box directly.');
    }
  }

  /* ------------------------------------------------------------------------
     Feature 4: Mrs. Bohannon Edit Mode (Weekly Schedule Editor)
     ------------------------------------------------------------------------ */
  function buildEditorSessionRow(session, index) {
    return `
      <div class="editor-session-card" data-session-index="${index}">
        <div class="editor-session-top">
          <span class="editor-session-label">Session #${index + 1}</span>
          <button type="button" class="remove-session-btn" data-remove-session="${index}">Remove</button>
        </div>
        <div class="form-row">
          <div class="field">
            <label>Session Title</label>
            <input type="text" class="ed-title" value="${escapeHtml(session.title)}" required />
          </div>
          <div class="field">
            <label>Tag Badge</label>
            <input type="text" class="ed-tag" value="${escapeHtml(session.tag)}" placeholder="Pop-Up PD, Open-Gym..." required />
          </div>
        </div>
        <div class="form-row">
          <div class="field">
            <label>Day &amp; Time</label>
            <input type="text" class="ed-when" value="${escapeHtml(session.when)}" placeholder="Tue • Periods 3 & 4" required />
          </div>
          <div class="field">
            <label>Location</label>
            <input type="text" class="ed-location" value="${escapeHtml(session.location)}" placeholder="Library Media Lab" required />
          </div>
        </div>
        <div class="field" style="margin-bottom:0;">
          <label>Short Description</label>
          <input type="text" class="ed-desc" value="${escapeHtml(session.description)}" required />
        </div>
      </div>
    `;
  }

  function renderEditorSessions(sessions) {
    el.editorSessionsList.innerHTML = sessions.map((s, idx) => buildEditorSessionRow(s, idx)).join('');
  }

  function collectEditorSessionsFromDom() {
    const cards = Array.from(el.editorSessionsList.querySelectorAll('.editor-session-card'));
    return cards.map((card, idx) => ({
      id: `session-${idx + 1}`,
      title: card.querySelector('.ed-title').value.trim(),
      tag: card.querySelector('.ed-tag').value.trim() || 'Pop-Up PD',
      when: card.querySelector('.ed-when').value.trim(),
      location: card.querySelector('.ed-location').value.trim(),
      description: card.querySelector('.ed-desc').value.trim()
    }));
  }

  function openEditModeModal() {
    el.editWeekLabel.value = state.schedule.weekLabel || '';
    el.editOfficeHours.value = state.schedule.officeHoursBadge || '';
    el.editOfficeNote.value = state.schedule.officeNote || '';
    renderEditorSessions(state.schedule.sessions || []);
    el.editModeModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    el.editWeekLabel.focus();
  }

  function closeEditModeModal() {
    el.editModeModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     Event Wiring & Initialization
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Search & Category Filters
    el.recipeSearch.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderRecipes();
    });

    el.categoryFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      state.activeCategory = btn.dataset.category;
      renderCategoryFilters();
      renderRecipes();
    });

    el.resetFiltersBtn.addEventListener('click', () => {
      state.activeCategory = 'all';
      state.searchQuery = '';
      el.recipeSearch.value = '';
      renderCategoryFilters();
      renderRecipes();
    });

    // Open Recipe Modal from Grid
    el.recipeGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.recipe-card');
      if (!card) return;
      openRecipeModal(card.dataset.recipeId);
    });

    // Recipe Modal Controls
    el.closeRecipeModal.addEventListener('click', closeRecipeModal);
    el.recipeModal.addEventListener('click', (e) => {
      if (e.target === el.recipeModal) closeRecipeModal();
    });

    el.modalPrintBtn.addEventListener('click', printActiveRecipe);

    el.modalBookBtn.addEventListener('click', () => {
      const recipe = DATA.recipes.find((r) => r.id === state.activeRecipeId);
      closeRecipeModal();
      if (!recipe) return;
      prefillBooking({
        requestType: recipe.requestType || '15-Min Canvas Walkthrough',
        notes: `Quick-Card Walkthrough Request: "${recipe.title}" (${recipe.category}). Would love a 15-minute run-through tailored to my class!`,
        bannerLabel: `Quick-Card — ${recipe.title}`
      });
    });

    // Weekly Schedule Banner "Follow Up" buttons
    el.scheduleList.addEventListener('click', (e) => {
      const btn = e.target.closest('.schedule-rsvp-btn');
      if (!btn) return;
      const title = btn.dataset.pdTitle;
      const when = btn.dataset.pdWhen;
      prefillBooking({
        requestType: 'Pop-Up PD Follow-Up',
        notes: `Interested in "${title}" (${when}) — either planning to drop by or would love a quick 15-min follow-up!`,
        bannerLabel: `This Week's Schedule — ${title}`
      });
    });

    // Café Library Menu "Order This for My Class" buttons
    el.cafeMenuTiers.addEventListener('click', (e) => {
      const btn = e.target.closest('.order-btn');
      if (!btn) return;
      const itemName = btn.dataset.menuName;
      const tierTitle = btn.dataset.menuTier;
      const reqType = btn.dataset.menuType || 'Library Class Collab';
      prefillBooking({
        requestType: reqType,
        notes: `Library Menu Order (${tierTitle}): "${itemName}". Class/Unit details: `,
        bannerLabel: `Library Menu — ${itemName}`
      });
    });

    // Booking Form Live Preview & Actions
    el.bookingForm.addEventListener('input', updateBookingPreview);
    el.bookingForm.addEventListener('change', updateBookingPreview);
    el.bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleOpenMailto();
    });

    el.clearPrefillBtn.addEventListener('click', () => {
      state.prefillSource = '';
      el.prefillBanner.classList.add('hidden');
      el.bookingNotes.value = '';
      updateBookingPreview();
    });

    el.btnMailto.addEventListener('click', handleOpenMailto);
    el.btnGcal.addEventListener('click', handleOpenGoogleCalendar);
    el.btnCopy.addEventListener('click', handleCopyRequest);

    // Mrs. Bohannon Edit Mode
    el.openEditModeBtn.addEventListener('click', openEditModeModal);
    el.closeEditModal.addEventListener('click', closeEditModeModal);
    el.cancelEditBtn.addEventListener('click', closeEditModeModal);
    el.editModeModal.addEventListener('click', (e) => {
      if (e.target === el.editModeModal) closeEditModeModal();
    });

    el.addSessionBtn.addEventListener('click', () => {
      const current = collectEditorSessionsFromDom();
      current.push({
        id: `session-${current.length + 1}`,
        tag: 'Pop-Up PD',
        title: 'New Quick-Win Session',
        when: 'Fri • Period 4',
        location: 'Library Coach Desk',
        description: 'Bring your laptop for a fast 10-minute walkthrough.'
      });
      renderEditorSessions(current);
    });

    el.editorSessionsList.addEventListener('click', (e) => {
      const rmBtn = e.target.closest('.remove-session-btn');
      if (!rmBtn) return;
      const idx = Number(rmBtn.dataset.removeSession);
      const current = collectEditorSessionsFromDom();
      current.splice(idx, 1);
      renderEditorSessions(current);
    });

    el.scheduleEditorForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const updated = {
        weekLabel: el.editWeekLabel.value.trim() || DATA.defaultSchedule.weekLabel,
        officeHoursBadge: el.editOfficeHours.value.trim() || DATA.defaultSchedule.officeHoursBadge,
        officeNote: el.editOfficeNote.value.trim(),
        sessions: collectEditorSessionsFromDom().filter((s) => s.title)
      };
      saveSchedule(updated);
      renderSchedule();
      closeEditModeModal();
      showToast('Weekly Pop-Up PD schedule saved!');
    });

    el.resetScheduleBtn.addEventListener('click', () => {
      const defaults = cloneDefaultSchedule();
      saveSchedule(defaults);
      renderSchedule();
      el.editWeekLabel.value = defaults.weekLabel;
      el.editOfficeHours.value = defaults.officeHoursBadge;
      el.editOfficeNote.value = defaults.officeNote;
      renderEditorSessions(defaults.sessions);
      showToast('Weekly schedule restored to defaults.');
    });

    // Global Escape Key for Modals
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!el.recipeModal.classList.contains('hidden')) {
        closeRecipeModal();
      } else if (!el.editModeModal.classList.contains('hidden')) {
        closeEditModeModal();
      }
    });
  }

  function init() {
    el.preferredDate.value = getNextSchoolDayIso();
    renderSchedule();
    renderCategoryFilters();
    renderRecipes();
    renderCafeMenu();
    updateBookingPreview();
    bindEvents();
  }

  init();
})();
