(function () {
  'use strict';

  const data = window.KICKOFF_DATA;
  if (!data) return;

  // DOM References
  const detailModal = document.getElementById('detailModal');
  const detailModalTitle = document.getElementById('detailModalTitle');
  const detailModalBody = document.getElementById('detailModalBody');
  const modalTabs = Array.from(document.querySelectorAll('.modal-tab'));

  const joinModal = document.getElementById('joinModal');
  const openJoinBtn = document.getElementById('openJoinBtn');
  const modalJoinBtn = document.getElementById('modalJoinBtn');
  const joinDiscordLink = document.getElementById('joinDiscordLink');
  const copyUrlBtn = document.getElementById('copyUrlBtn');
  const toastEl = document.getElementById('toast');

  const TAB_TITLES = {
    overview: 'เนื้อหากิจกรรม AI Kickoff',
    schedule: 'ตารางเวลากิจกรรม (18 ธันวาคม 2569)',
    benefits: 'เรียนจบแล้วได้อะไร?',
    vibe: 'วิธีเรียนและบรรยากาศบน Discord',
  };

  let lastTriggerEl = null;
  let toastTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Hydrate configurable hero & link values
  function hydrateBaseContent() {
    const giftEl = document.getElementById('coreMessageGift');
    const mainEl = document.getElementById('coreMessageMain');
    const subEl = document.getElementById('coreSubtext');

    if (giftEl) giftEl.textContent = data.coreMessageGift;
    if (mainEl) mainEl.textContent = data.coreMessageMain;
    if (subEl) subEl.textContent = data.coreSubtext;
    if (joinDiscordLink && data.discordInviteUrl) {
      joinDiscordLink.href = data.discordInviteUrl;
    }
  }

  // Renderers for each tab inside the frosted-glass detail modal
  function renderOverviewTab() {
    const cards = data.contents
      .map(
        (item) => `
        <article class="info-card">
          <div class="info-card__head">
            <span class="info-card__badge tone-${escapeHtml(item.tone)}" aria-hidden="true">${escapeHtml(item.icon)}</span>
            <h3>${escapeHtml(item.title)}</h3>
          </div>
          <p>${escapeHtml(item.desc)}</p>
        </article>
      `
      )
      .join('');

    return `
      <div class="tab-intro">
        <p>กิจกรรม <strong>1 สายหลัก</strong> ลงมือทำจริงแบบ <strong>${escapeHtml(data.workMode)}</strong> ใช้ AI สร้างผลงานนิทานของตัวเองจนเสร็จในคืนเดียว</p>
        <span class="tag-pill">🧑‍💻 ${escapeHtml(data.workMode)} · ฟรี!</span>
      </div>
      <div class="card-grid">${cards}</div>
    `;
  }

  function renderScheduleTab() {
    const items = data.schedule
      .map(
        (slot) => `
        <article class="timeline-item timeline-item--${escapeHtml(slot.tone)}">
          <div class="timeline-badge timeline-badge--${escapeHtml(slot.tone)}">
            <strong>${escapeHtml(slot.time)}</strong>
            <span>${escapeHtml(slot.tag)}</span>
          </div>
          <div class="timeline-content">
            <h3>${escapeHtml(slot.title)}</h3>
            <p>${escapeHtml(slot.desc)}</p>
          </div>
        </article>
      `
      )
      .join('');

    return `
      <div class="tab-intro">
        <p>วันศุกร์ที่ <strong>${escapeHtml(data.date)}</strong> · เวลาหลัก <strong>${escapeHtml(data.time)}</strong> (Check-in ตั้งแต่ 18.30 น.)</p>
        <span class="tag-pill">💬 ออนไลน์ผ่าน ${escapeHtml(data.platform)}</span>
      </div>
      <div class="hh-timeline">${items}</div>
    `;
  }

  function renderBenefitsTab() {
    const cards = data.benefits
      .map(
        (item) => `
        <article class="info-card">
          <div class="info-card__head">
            <span class="info-card__badge tone-${escapeHtml(item.tone)}">${escapeHtml(item.badge)}</span>
            <h3>${escapeHtml(item.title)}</h3>
          </div>
          <p>${escapeHtml(item.desc)}</p>
        </article>
      `
      )
      .join('');

    return `
      <div class="tab-intro">
        <p>จบ 2 ชั่วโมงนี้ น้องๆ จะได้ทั้งทักษะ AI พื้นฐานและผลงานจริงติดตัวกลับไปต่อยอดได้ทันที</p>
        <span class="tag-pill">🌟 ของขวัญปีใหม่จาก Hamster Hub</span>
      </div>
      <div class="card-grid">${cards}</div>
    `;
  }

  function renderVibeTab() {
    const cards = data.atmosphere
      .map(
        (item) => `
        <article class="vibe-card">
          <div class="vibe-card__icon" aria-hidden="true">${escapeHtml(item.icon)}</div>
          <div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.desc)}</p>
          </div>
        </article>
      `
      )
      .join('');

    return `
      <div class="tab-intro">
        <p>เรียนออนไลน์ผ่าน <strong>${escapeHtml(data.platform)}</strong> แบบเป็นกันเอง สนุก ไม่กดดัน และมีพี่ๆ คอยดูแลตลอดกิจกรรม</p>
        <span class="tag-pill">🎄 สอนแบบจับมือทำ</span>
      </div>
      <div class="vibe-stack">${cards}</div>
    `;
  }

  function selectTab(tabKey) {
    const validKey = TAB_TITLES[tabKey] ? tabKey : 'overview';

    modalTabs.forEach((btn) => {
      const active = btn.dataset.tab === validKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    detailModalTitle.textContent = TAB_TITLES[validKey];

    if (validKey === 'overview') {
      detailModalBody.innerHTML = renderOverviewTab();
    } else if (validKey === 'schedule') {
      detailModalBody.innerHTML = renderScheduleTab();
    } else if (validKey === 'benefits') {
      detailModalBody.innerHTML = renderBenefitsTab();
    } else {
      detailModalBody.innerHTML = renderVibeTab();
    }

    detailModalBody.scrollTop = 0;
  }

  function openDetailModal(tabKey, triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    joinModal.hidden = true;
    selectTab(tabKey);
    detailModal.hidden = false;
    const activeTabBtn = detailModal.querySelector('.modal-tab.is-active');
    if (activeTabBtn) activeTabBtn.focus();
  }

  function openJoinModal(triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    detailModal.hidden = true;
    joinModal.hidden = false;
    const closeBtn = joinModal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeAllModals() {
    detailModal.hidden = true;
    joinModal.hidden = true;
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // Event Wiring
  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openDetailModal(btn.dataset.openModal, btn);
    });
  });

  modalTabs.forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      selectTab(tabBtn.dataset.tab);
    });
  });

  if (openJoinBtn) {
    openJoinBtn.addEventListener('click', () => openJoinModal(openJoinBtn));
  }

  if (modalJoinBtn) {
    modalJoinBtn.addEventListener('click', () => openJoinModal(modalJoinBtn));
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [detailModal, joinModal].forEach((backdrop) => {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && (!detailModal.hidden || !joinModal.hidden)) {
      closeAllModals();
    }
  });

  if (copyUrlBtn) {
    copyUrlBtn.addEventListener('click', async () => {
      const shareUrl = data.url || 'https://hamsterhub.co/kickoff';
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('คัดลอกลิงก์ hamsterhub.co/kickoff แล้ว!');
      } catch {
        showToast('ลิงก์กิจกรรม: ' + shareUrl);
      }
    });
  }

  // Subtle Ambient Winter Snowfall (Low-distraction snow dots matching reference)
  function initSnowfall() {
    const canvas = document.getElementById('snowCanvas');
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let flakes = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(34, Math.max(16, Math.floor(width / 46)));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.6 + Math.random() * 2.8,
        speedY: 0.22 + Math.random() * 0.42,
        drift: (Math.random() - 0.5) * 0.28,
        alpha: 0.35 + Math.random() * 0.5,
      }));
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += f.drift + Math.sin(f.y * 0.012) * 0.16;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
        ctx.fill();
      }
      window.requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener('resize', resize);
    window.requestAnimationFrame(tick);
  }

  hydrateBaseContent();
  initSnowfall();

  // Optional hash deep-link support (e.g. #schedule, #overview, #benefits, #vibe, #join)
  const initialHash = window.location.hash.replace('#', '');
  if (TAB_TITLES[initialHash]) {
    openDetailModal(initialHash);
  } else if (initialHash === 'join') {
    openJoinModal();
  }
})();
