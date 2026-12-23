import { getCanvaStyle } from '../data/canvaLayout.js';

export function renderPageHTML(pageData) {
  if (pageData.type === 'cover-page-01') {
    return renderPage01(pageData);
  }
  if (pageData.type === 'content-page-02') {
    return renderPage02(pageData);
  }
  if (pageData.type === 'content-page-03') {
    return renderPage03(pageData);
  }
  if (pageData.type === 'content-page-04') {
    return renderPage04(pageData);
  }
  if (pageData.type === 'content-page-05') {
    return renderPage05(pageData);
  }
  if (pageData.type === 'content-page-06') {
    return renderPage06(pageData);
  }
  if (pageData.type === 'content-page-07') {
    return renderPage07(pageData);
  }
  if (pageData.type === 'content-page-08') {
    return renderPage08(pageData);
  }
  if (pageData.type === 'content-page-09') {
    return renderPage09(pageData);
  }
  if (pageData.type === 'content-page-10') {
    return renderPage10(pageData);
  }
  if (pageData.type === 'content-page-11') {
    return renderPage11(pageData);
  }
  if (pageData.type === 'content-page-12') {
    return renderPage12(pageData);
  }
  if (pageData.type === 'content-page-13') {
    return renderPage13(pageData);
  }
  if (pageData.type === 'content-page-14') {
    return renderPage14(pageData);
  }
  if (pageData.type === 'content-page-15') {
    return renderPage15(pageData);
  }
  if (pageData.type === 'content-page-16') {
    return renderPage16(pageData);
  }
  if (pageData.type === 'content-page-17') {
    return renderPage17(pageData);
  }
  if (pageData.type === 'content-page-18') {
    return renderPage18(pageData);
  }
  if (pageData.type === 'content-page-19') {
    return renderPage19(pageData);
  }
  if (pageData.type === 'content-page-20') {
    return renderPage20(pageData);
  }
  if (pageData.type === 'content-page-21') {
    return renderPage21(pageData);
  }
  if (pageData.type === 'content-page-22') {
    return renderPage22(pageData);
  }
  if (pageData.type === 'content-page-23') {
    return renderPage23(pageData);
  }
  if (pageData.type === 'content-page-24') {
    return renderPage24(pageData);
  }
  if (pageData.type === 'content-page-25') {
    return renderPage25(pageData);
  }
  if (pageData.type === 'content-page-26') {
    return renderPage26(pageData);
  }
  if (pageData.type === 'content-page-27') {
    return renderPage27(pageData);
  }
  if (pageData.type === 'content-page-28') {
    return renderPage28(pageData);
  }
  if (pageData.type === 'content-page-29') {
    return renderPage29(pageData);
  }
  if (pageData.type === 'content-page-30') {
    return renderPage30(pageData);
  }
  if (pageData.type === 'content-page-31') {
    return renderPage31(pageData);
  }
  if (pageData.type === 'content-page-32') {
    return renderPage32(pageData);
  }
  if (pageData.type === 'content-page-33') {
    return renderPage33(pageData);
  }
  if (pageData.type === 'content-page-34') {
    return renderPage34(pageData);
  }
  if (pageData.type === 'content-page-35') {
    return renderPage35(pageData);
  }
  if (pageData.type === 'content-page-36') {
    return renderPage36(pageData);
  }
  if (pageData.type === 'content-page-37') {
    return renderPage37(pageData);
  }
  if (pageData.type === 'content-page-38') {
    return renderPage38(pageData);
  }
  if (pageData.type === 'content-page-39') {
    return renderPage39(pageData);
  }
  return `<div class="page-canvas"><p>Halaman tidak ditemukan</p></div>`;
}

function renderControlsHTML(controls) {
  return controls
    .map(
      (btn, index) => `
      <button
        type="button"
        id="${btn.id}"
        class="floating-nav-btn floating-nav-btn--${btn.action}"
        data-action="${btn.action}"
        data-index="${index}"
        aria-label="${btn.label}"
        title="${btn.label}"
      >
        <img src="${btn.icon}" alt="" class="floating-nav-icon" draggable="false" />
      </button>
    `
    )
    .join('');
}

function renderPage01(data) {
  const { assets, controls } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-01-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${data.titleTop} ${data.titleBottom}">
      <!-- Layer 1: Background Langit -->
      <img src="${assets.background}" alt="" class="layer layer-bg" draggable="false" />

      <!-- Layer 2: Efek Cahaya Atas -->
      <img src="${assets.light}" alt="" class="layer layer-light" draggable="false" />

      <!-- Layer 3: Awan Mega Mendung -->
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-tl" draggable="false" />
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-tr" draggable="false" />
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-ml" draggable="false" />
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-mr" draggable="false" />
      <img src="${assets.cloudLight}" alt="" class="layer layer-cloud layer-cloud-light-l" draggable="false" />
      <img src="${assets.cloudLight}" alt="" class="layer layer-cloud layer-cloud-light-r" draggable="false" />

      <!-- Layer 4: Burung Cenderawasih Kiri & Kanan -->
      <img src="${assets.bird}" alt="Burung Cenderawasih" class="layer layer-bird layer-bird-left" style="${getCanvaStyle('page01', 'birdLeft')}" draggable="false" />
      <img src="${assets.bird}" alt="Burung Cenderawasih" class="layer layer-bird layer-bird-right" style="${getCanvaStyle('page01', 'birdRight')}" draggable="false" />

      <!-- Layer 5: Gunung di Kanan -->
      <img src="${assets.mountain}" alt="" class="layer layer-mountain" style="${getCanvaStyle('page01', 'mountain')}" draggable="false" />

      <!-- Layer 6: Hamparan Bukit & Padang Hijau -->
      <img src="${assets.hills}" alt="" class="layer layer-hills" style="${getCanvaStyle('page01', 'hills')}" draggable="false" />

      <!-- Layer 7: Rumah Adat Nusantara (di atas bukit) -->
      <img src="${assets.houses[0].src}" alt="${assets.houses[0].alt}" class="layer layer-house layer-house-joglo" style="${getCanvaStyle('page01', 'joglo')}" draggable="false" />
      <img src="${assets.houses[1].src}" alt="${assets.houses[1].alt}" class="layer layer-house layer-house-honai" style="${getCanvaStyle('page01', 'honai')}" draggable="false" />
      <img src="${assets.houses[2].src}" alt="${assets.houses[2].alt}" class="layer layer-house layer-house-julang" style="${getCanvaStyle('page01', 'julang')}" draggable="false" />
      <img src="${assets.houses[3].src}" alt="${assets.houses[3].alt}" class="layer layer-house layer-house-gadang" style="${getCanvaStyle('page01', 'gadang')}" draggable="false" />

      <!-- Layer 8: Pohon Kiri -->
      <img src="${assets.tree}" alt="" class="layer layer-tree" style="${getCanvaStyle('page01', 'tree')}" draggable="false" />

      <!-- Layer 9: Judul Utama -->
      <img
        src="${assets.titleArt}"
        alt="${data.titleTop} ${data.titleBottom}"
        class="layer layer-title-art"
        style="${getCanvaStyle('page01', 'title')}"
        draggable="false"
      />

      <!-- Layer 10: Pita Emas Subjudul -->
      <img
        src="${assets.titleRibbon}"
        alt=""
        class="layer layer-ribbon-art"
        style="${getCanvaStyle('page01', 'ribbon')}"
        draggable="false"
      />

      <!-- Layer 11: Teks Subjudul -->
      <img
        src="${assets.subtitleArt}"
        alt="${data.subtitleTop} ${data.subtitleBottom}"
        class="layer layer-subtitle-art"
        style="${getCanvaStyle('page01', 'subtitle')}"
        draggable="false"
      />

      <!-- Layer 11: 4 Karakter Anak Nusantara -->
      <img src="${assets.characters[0].src}" alt="${assets.characters[0].alt}" class="layer layer-char layer-char-sinta" style="${getCanvaStyle('page01', 'charSinta')}" draggable="false" />
      <img src="${assets.characters[1].src}" alt="${assets.characters[1].alt}" class="layer layer-char layer-char-naya" style="${getCanvaStyle('page01', 'charNaya')}" draggable="false" />
      <img src="${assets.characters[2].src}" alt="${assets.characters[2].alt}" class="layer layer-char layer-char-danu" style="${getCanvaStyle('page01', 'charDanu')}" draggable="false" />
      <img src="${assets.characters[3].src}" alt="${assets.characters[3].alt}" class="layer layer-char layer-char-rafi" style="${getCanvaStyle('page01', 'charRafi')}" draggable="false" />

      <!-- Layer 12: Dedaunan & Semak Depan Bawah -->
      <img src="${assets.foliage}" alt="" class="layer layer-foliage" style="${getCanvaStyle('page01', 'foliage')}" draggable="false" />

      <!-- Layer 13: Bunga Rafflesia Kiri Bawah (Di depan semak) -->
      <img src="${assets.flower}" alt="" class="layer layer-flower" style="${getCanvaStyle('page01', 'flower')}" draggable="false" />

      <!-- Layer 14: Tombol Navigasi Floating (Audio, Home, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p1" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 15: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage02(data) {
  const { assets, controls, title, bodyParagraphs } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-02-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit -->
      <img src="${assets.background}" alt="" class="layer layer-p2-bg" draggable="false" />

      <!-- Layer 2: Efek Cahaya Atas -->
      <img src="${assets.light}" alt="" class="layer layer-p2-light" draggable="false" />

      <!-- Layer 3: Awan Mega Mendung -->
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-tl" draggable="false" />
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-tr" draggable="false" />
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-ml" draggable="false" />
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-mr" draggable="false" />
      <img src="${assets.cloudLight}" alt="" class="layer layer-cloud layer-cloud-light-l" draggable="false" />
      <img src="${assets.cloudLight}" alt="" class="layer layer-cloud layer-cloud-light-r" draggable="false" />

      <!-- Layer 4: Gunung di Kanan -->
      <img src="${assets.mountain}" alt="" class="layer layer-p2-mountain" style="${getCanvaStyle('page02', 'mountain')}" draggable="false" />

      <!-- Layer 5: Hamparan Bukit & Padang Hijau -->
      <img src="${assets.hills}" alt="" class="layer layer-p2-hills" style="${getCanvaStyle('page02', 'hills')}" draggable="false" />

      <!-- Layer 6: Rumah Adat Jawa Barat (terselip di belakang pohon) -->
      <img src="${assets.houseLeft}" alt="Rumah Adat Joglo" class="layer layer-p2-house-left" style="${getCanvaStyle('page02', 'houseLeft')}" draggable="false" />

      <!-- Layer 7: Pohon Besar Kiri -->
      <img src="${assets.tree}" alt="" class="layer layer-p2-tree" style="${getCanvaStyle('page02', 'tree')}" draggable="false" />

      <!-- Layer 8: Rumah Adat Sumatra (Gadang) Kanan -->
      <img src="${assets.houseRight}" alt="Rumah Adat Gadang" class="layer layer-p2-house-right" style="${getCanvaStyle('page02', 'houseRight')}" draggable="false" />

      <!-- Layer 9: Batu & Rumput Berbunga Kanan Bawah -->
      <img src="${assets.rocks}" alt="" class="layer layer-p2-rocks" style="${getCanvaStyle('page02', 'rocks')}" draggable="false" />

      <!-- Layer 10: Template Catatan (Termasuk Judul & Teks) -->
      <div class="layer layer-p2-note-wrapper" style="${getCanvaStyle('page02', 'noteFrame')}">
        <img src="${assets.noteFrame}" alt="${title}" class="p2-note-frame-img" draggable="false" />
      </div>

      <!-- Layer 11: Dedaunan & Bunga Depan Bawah -->
      <img src="${assets.foliage}" alt="" class="layer layer-p2-foliage" style="${getCanvaStyle('page02', 'foliage')}" draggable="false" />

      <!-- Layer 12: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p2" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 13: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage03(data) {
  const { assets, controls, title, items } = data;
  const controlsHTML = renderControlsHTML(controls);

  const itemsHTML = items
    .map((item) => {
      if (item.isHeader || (item.page === null || item.page === undefined) && !item.game) {
        return `
          <li class="p3-toc-header">
            <span class="p3-toc-header-title">${item.title}</span>
          </li>
        `;
      }
      const isStatic = item.clickable === false;
      const rightLabel = item.game ? (item.pageLabel || 'Game') : item.page;
      if (isStatic) {
        return `
          <li class="p3-toc-item p3-toc-item--static">
            <span class="p3-toc-title">${item.title}</span>
            <span class="p3-toc-leader" aria-hidden="true"></span>
            <span class="p3-toc-page">${rightLabel}</span>
          </li>
        `;
      }
      if (item.game) {
        return `
          <li class="p3-toc-item" data-target-game="${item.game}">
            <span class="p3-toc-title">${item.title}</span>
            <span class="p3-toc-leader" aria-hidden="true"></span>
            <span class="p3-toc-page">${rightLabel}</span>
          </li>
        `;
      }
      return `
        <li class="p3-toc-item" data-target-page="${item.page}">
          <span class="p3-toc-title">${item.title}</span>
          <span class="p3-toc-leader" aria-hidden="true"></span>
          <span class="p3-toc-page">${rightLabel}</span>
        </li>
      `;
    })
    .join('');

  return `
    <article class="page-03-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit -->
      <img src="${assets.background}" alt="" class="layer layer-p3-bg" draggable="false" />

      <!-- Layer 2: Efek Cahaya Atas -->
      <img src="${assets.light}" alt="" class="layer layer-p2-light" draggable="false" />

      <!-- Layer 3: Awan Mega Mendung -->
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-tl" draggable="false" />
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-tr" draggable="false" />
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-ml" draggable="false" />
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-mr" draggable="false" />
      <img src="${assets.cloudLight}" alt="" class="layer layer-cloud layer-cloud-light-l" draggable="false" />
      <img src="${assets.cloudLight}" alt="" class="layer layer-cloud layer-cloud-light-r" draggable="false" />

      <!-- Layer 4: Gunung Kanan -->
      <img src="${assets.mountain}" alt="" class="layer layer-p3-mountain" style="${getCanvaStyle('page03', 'mountain')}" draggable="false" />

      <!-- Layer 5: Hamparan Bukit Hijau -->
      <img src="${assets.hills}" alt="" class="layer layer-p3-hills" style="${getCanvaStyle('page03', 'hills')}" draggable="false" />

      <!-- Layer 6: Buket Bunga Kiri & Kanan -->
      <img src="${assets.flower}" alt="" class="layer layer-p3-flower layer-p3-flower-left" style="${getCanvaStyle('page03', 'flowerLeft')}" draggable="false" />
      <img src="${assets.flower}" alt="" class="layer layer-p3-flower layer-p3-flower-right" style="${getCanvaStyle('page03', 'flowerRight')}" draggable="false" />

      <!-- Layer 7: Template Catatan & Daftar Isi -->
      <div class="layer layer-p3-note-wrapper" style="${getCanvaStyle('page03', 'noteFrame')}">
        <img src="${assets.noteFrame}" alt="" class="p3-note-frame-img" draggable="false" />
        <div class="p3-note-content">
          <h1 class="p3-note-title">${title}</h1>
          <ul class="p3-toc-list">
            ${itemsHTML}
          </ul>
        </div>
      </div>

      <!-- Layer 8: Kupu-kupu Biru di pojok kanan atas bingkai -->
      <img src="${assets.butterfly}" alt="Kupu-kupu" class="layer layer-p3-butterfly" style="${getCanvaStyle('page03', 'butterfly')}" draggable="false" />

      <!-- Layer 9: Dedaunan & Bunga Depan Bawah -->
      <img src="${assets.foliage}" alt="" class="layer layer-p3-foliage" style="${getCanvaStyle('page03', 'foliage')}" draggable="false" />

      <!-- Layer 10: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p2" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 11: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage04(data) {
  const { assets, controls, title, buttons } = data;
  const controlsHTML = renderControlsHTML(controls);

  const buttonsHTML = buttons
    .map(
      (btn) => `
      <div class="p4-btn-cell" data-action="${btn.action}">
        <button
          type="button"
          class="p4-circle-btn p4-circle-btn--${btn.action}"
          data-action="${btn.action}"
          aria-label="${btn.label}: ${btn.desc}"
          title="${btn.desc}"
        >
          <img src="${btn.icon}" alt="" class="p4-circle-btn-img" draggable="false" />
        </button>
        <span class="p4-btn-label">${btn.label}</span>
      </div>
    `
    )
    .join('');

  return `
    <article class="page-04-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit -->
      <img src="${assets.background}" alt="" class="layer layer-p4-bg" draggable="false" />

      <!-- Layer 2: Efek Cahaya Atas -->
      <img src="${assets.light}" alt="" class="layer layer-light" draggable="false" />

      <!-- Layer 3: Awan Mega Mendung -->
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-tl" draggable="false" />
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-tr" draggable="false" />
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-ml" draggable="false" />
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-mr" draggable="false" />
      <img src="${assets.cloudLight}" alt="" class="layer layer-cloud layer-cloud-light-l" draggable="false" />
      <img src="${assets.cloudLight}" alt="" class="layer layer-cloud layer-cloud-light-r" draggable="false" />

      <!-- Layer 4: Gunung Kanan -->
      <img src="${assets.mountain}" alt="" class="layer layer-p4-mountain" style="${getCanvaStyle('page04', 'mountain')}" draggable="false" />

      <!-- Layer 5: Hamparan Bukit Hijau -->
      <img src="${assets.hills}" alt="" class="layer layer-p4-hills" style="${getCanvaStyle('page04', 'hills')}" draggable="false" />

      <!-- Layer 6: Rumah Honai Kiri -->
      <img src="${assets.houseLeft}" alt="Rumah Adat Honai" class="layer layer-p4-house-left" style="${getCanvaStyle('page04', 'houseLeft')}" draggable="false" />

      <!-- Layer 7: Rumah Gadang Kanan -->
      <img src="${assets.houseRight}" alt="Rumah Adat Gadang" class="layer layer-p4-house-right" style="${getCanvaStyle('page04', 'houseRight')}" draggable="false" />

      <!-- Layer 8: Rumput Bunga Kiri & Kanan -->
      <img src="${assets.flowers}" alt="" class="layer layer-p4-flowers layer-p4-flowers-left" style="${getCanvaStyle('page04', 'flowersLeft')}" draggable="false" />
      <img src="${assets.flowers}" alt="" class="layer layer-p4-flowers layer-p4-flowers-right" style="${getCanvaStyle('page04', 'flowersRight')}" draggable="false" />

      <!-- Layer 9: Template Kartu Tombol -->
      <div class="layer layer-p4-card-wrapper" style="${getCanvaStyle('page04', 'cardFrame')}">
        <img src="${assets.cardFrame}" alt="${title}" class="p4-card-frame-img" draggable="false" />
        <h1 class="sr-only">${title}</h1>

        <!-- 2x3 Grid of Buttons -->
        <div class="p4-buttons-grid">
          ${buttonsHTML}
        </div>
      </div>

      <!-- Layer 10: Mahkota Ornamen Bali di atas kartu -->
      <img src="${assets.crown}" alt="${title}" class="layer layer-p4-crown" style="${getCanvaStyle('page04', 'crown')}" draggable="false" />

      <!-- Layer 11: Dedaunan & Semak Depan Bawah -->
      <img src="${assets.foliage}" alt="" class="layer layer-p4-foliage" style="${getCanvaStyle('page04', 'foliage')}" draggable="false" />

      <!-- Layer 12: Tombol Navigasi Floating (Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p4" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 13: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage05(data) {
  const { assets, controls, title, bodyParagraphs } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-05-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit -->
      <img src="${assets.background}" alt="" class="layer layer-p5-bg" draggable="false" />

      <!-- Layer 2: Efek Cahaya Atas -->
      <img src="${assets.light}" alt="" class="layer layer-light" draggable="false" />

      <!-- Layer 3: Awan Mega Mendung -->
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-tl" draggable="false" />
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-tr" draggable="false" />
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-ml" draggable="false" />
      <img src="${assets.cloudDark}" alt="" class="layer layer-cloud layer-cloud-dark-mr" draggable="false" />
      <img src="${assets.cloudLight}" alt="" class="layer layer-cloud layer-cloud-light-l" draggable="false" />
      <img src="${assets.cloudLight}" alt="" class="layer layer-cloud layer-cloud-light-r" draggable="false" />

      <!-- Layer 4: Gunung Kanan (posisi sama seperti halaman sebelumnya) -->
      <img src="${assets.mountain}" alt="" class="layer layer-p5-mountain" style="${getCanvaStyle('page05', 'mountain')}" draggable="false" />

      <!-- Layer 5: Hamparan Bukit Hijau (posisi sama seperti halaman sebelumnya) -->
      <img src="${assets.hills}" alt="" class="layer layer-p5-hills" style="${getCanvaStyle('page05', 'hills')}" draggable="false" />

      <!-- Layer 6: Rumah Adat Kiri (Julang Ngapak) -->
      <img src="${assets.houseLeft}" alt="Rumah Adat Julang Ngapak" class="layer layer-p5-house-left" style="${getCanvaStyle('page05', 'houseLeft')}" draggable="false" />

      <!-- Layer 7: Pohon Besar Kiri -->
      <img src="${assets.tree}" alt="Pohon Rindang" class="layer layer-p5-tree" style="${getCanvaStyle('page05', 'tree')}" draggable="false" />

      <!-- Layer 8: Rumah Joglo Kanan -->
      <img src="${assets.houseRight}" alt="Rumah Joglo Jawa" class="layer layer-p5-house-right" style="${getCanvaStyle('page05', 'houseRight')}" draggable="false" />

      <!-- Layer 9: Karakter Anak Perempuan Kanan -->
      <img src="${assets.character}" alt="Karakter Anak Perempuan" class="layer layer-p5-character" style="${getCanvaStyle('page05', 'character')}" draggable="false" />

      <!-- Layer 10: Rumput Bunga Kiri & Kanan (posisi sama seperti halaman sebelumnya) -->
      <img src="${assets.flowers}" alt="" class="layer layer-p5-flowers layer-p5-flowers-left" style="${getCanvaStyle('page05', 'flowersLeft')}" draggable="false" />
      <img src="${assets.flowers}" alt="" class="layer layer-p5-flowers layer-p5-flowers-right" style="${getCanvaStyle('page05', 'flowersRight')}" draggable="false" />

      <!-- Layer 11: Template Banner Judul "PETUNJUK PENGGUNAAN" -->
      <div class="layer layer-p5-banner-wrapper" style="${getCanvaStyle('page05', 'titleBanner')}">
        <img src="${assets.titleBanner}" alt="${title}" class="p5-banner-img" draggable="false" />
        <h1 class="sr-only">${title}</h1>
      </div>

      <!-- Layer 12: Template Bingkai Catatan Petunjuk (Termasuk Teks Catatan) -->
      <div class="layer layer-p5-note-wrapper" style="${getCanvaStyle('page05', 'noteCard')}">
        <img src="${assets.noteCard}" alt="Petunjuk Penggunaan" class="p5-note-frame-img" draggable="false" />
      </div>

      <!-- Layer 13: Dedaunan & Semak Depan Bawah (posisi sama seperti halaman sebelumnya) -->
      <img src="${assets.foliage}" alt="" class="layer layer-p5-foliage" style="${getCanvaStyle('page05', 'foliage')}" draggable="false" />

      <!-- Layer 14: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p5" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 15: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage06(data) {
  const { assets, controls, title, characters } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-06-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Cerah -->
      <img src="${assets.background}" alt="" class="layer layer-p6-bg" draggable="false" />

      <!-- Layer 2: Efek Cahaya Mentari -->
      <img src="${assets.light}" alt="" class="layer layer-p6-light" draggable="false" />

      <!-- Layer 3: Matahari & Awan Lucu Kanan Atas -->
      <img src="${assets.sun}" alt="Matahari & Awan" class="layer layer-p6-sun" style="${getCanvaStyle('page06', 'sun')}" draggable="false" />

      <!-- Layer 4: Hamparan Bukit Hijau -->
      <img src="${assets.hills}" alt="" class="layer layer-p6-hills" style="${getCanvaStyle('page06', 'hills')}" draggable="false" />

      <!-- Layer 5: Rumah Adat di Atas Bukit -->
      <img src="${assets.houseGadang}" alt="Rumah Gadang" class="layer layer-p6-house layer-p6-gadang" style="${getCanvaStyle('page06', 'houseGadang')}" draggable="false" />
      <img src="${assets.houseHonai}" alt="Rumah Honai" class="layer layer-p6-house layer-p6-honai" style="${getCanvaStyle('page06', 'houseHonai')}" draggable="false" />
      <img src="${assets.houseJulang}" alt="Rumah Julang Ngapak" class="layer layer-p6-house layer-p6-julang" style="${getCanvaStyle('page06', 'houseJulang')}" draggable="false" />
      <img src="${assets.houseJateng}" alt="Rumah Adat Joglo" class="layer layer-p6-house layer-p6-jateng" style="${getCanvaStyle('page06', 'houseJateng')}" draggable="false" />

      <!-- Layer 6: Kolam Air & Bebatuan Kiri -->
      <img src="${assets.pond}" alt="" class="layer layer-p6-pond" style="${getCanvaStyle('page06', 'pond')}" draggable="false" />
      <img src="${assets.rocks}" alt="" class="layer layer-p6-rocks" style="${getCanvaStyle('page06', 'rocks')}" draggable="false" />

      <!-- Layer 7: Alat Musik Tradisional Kanan (Angklung & Kolintang) -->
      <img src="${assets.angklung}" alt="Angklung" class="layer layer-p6-music layer-p6-angklung" style="${getCanvaStyle('page06', 'angklung')}" draggable="false" />
      <img src="${assets.gamelan}" alt="Gamelan / Kolintang" class="layer layer-p6-music layer-p6-gamelan" style="${getCanvaStyle('page06', 'gamelan')}" draggable="false" />

      <!-- Layer 8: Dahan Pohon Rindang Kiri Atas -->
      <img src="${assets.tree}" alt="Pohon Rindang" class="layer layer-p6-tree" style="${getCanvaStyle('page06', 'tree')}" draggable="false" />

      <!-- Layer 9: Kawanan Kupu-kupu Biru -->
      <img src="${assets.butterflies}" alt="" class="layer layer-p6-butterflies" style="${getCanvaStyle('page06', 'butterflies')}" draggable="false" />

      <!-- Layer 10: Judul Utama -->
      <img src="${assets.title}" alt="${title}" class="layer layer-p6-title" style="${getCanvaStyle('page06', 'title')}" draggable="false" />
      <h1 class="sr-only">${title}</h1>

      <!-- Layer 11: 4 Karakter Sahabat Nusantara -->
      <img src="${assets.charNaya}" alt="Naya (Jawa Barat)" class="layer layer-p6-char layer-p6-char-naya" data-char="Naya" style="${getCanvaStyle('page06', 'charNaya')}" draggable="false" />
      <img src="${assets.charRafi}" alt="Rafi (Sumatera Barat)" class="layer layer-p6-char layer-p6-char-rafi" data-char="Rafi" style="${getCanvaStyle('page06', 'charRafi')}" draggable="false" />
      <img src="${assets.charSinta}" alt="Sinta (Jawa tengah)" class="layer layer-p6-char layer-p6-char-sinta" data-char="Sinta" style="${getCanvaStyle('page06', 'charSinta')}" draggable="false" />
      <img src="${assets.charDanu}" alt="Danu (Papua)" class="layer layer-p6-char layer-p6-char-danu" data-char="Danu" style="${getCanvaStyle('page06', 'charDanu')}" draggable="false" />

      <!-- Layer 12: Rumput Daun Depan Bawah -->
      <img src="${assets.grass}" alt="" class="layer layer-p6-grass" style="${getCanvaStyle('page06', 'grass')}" draggable="false" />

      <!-- Layer 13: Kartu Nama 4 Karakter (Gambar Lengkap Termasuk Teks Nama) -->
      <img src="${assets.nameBadgeNaya}" alt="${characters[0].name} ${characters[0].origin}" class="layer layer-p6-name-badge layer-p6-name-naya" style="${getCanvaStyle('page06', 'nameNaya')}" draggable="false" />
      <img src="${assets.nameBadgeRafi}" alt="${characters[1].name} ${characters[1].origin}" class="layer layer-p6-name-badge layer-p6-name-rafi" style="${getCanvaStyle('page06', 'nameRafi')}" draggable="false" />
      <img src="${assets.nameBadgeSinta}" alt="${characters[2].name} ${characters[2].origin}" class="layer layer-p6-name-badge layer-p6-name-sinta" style="${getCanvaStyle('page06', 'nameSinta')}" draggable="false" />
      <img src="${assets.nameBadgeDanu}" alt="${characters[3].name} ${characters[3].origin}" class="layer layer-p6-name-badge layer-p6-name-danu" style="${getCanvaStyle('page06', 'nameDanu')}" draggable="false" />

      <!-- Layer 14: Bunga-bunga Depan Bawah -->
      <img src="${assets.flowers}" alt="" class="layer layer-p6-flowers" style="${getCanvaStyle('page06', 'flowers')}" draggable="false" />

      <!-- Layer 15: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p6" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 16: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage07(data) {
  const { assets, controls, title, subtitle, characters } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-07-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title} - ${subtitle}">
      <!-- Layer 1: Background Langit Cerah -->
      <img src="${assets.background}" alt="" class="layer layer-p7-bg" draggable="false" />

      <!-- Layer 2: Efek Cahaya Mentari -->
      <img src="${assets.light}" alt="" class="layer layer-light layer-p7-light" draggable="false" />

      <!-- Layer 3: Awan-awan -->
      <img src="${assets.clouds}" alt="" class="layer layer-p7-clouds layer-p7-clouds-left" style="${getCanvaStyle('page07', 'cloudsLeft')}" draggable="false" />
      <img src="${assets.clouds}" alt="" class="layer layer-p7-clouds layer-p7-clouds-right" style="${getCanvaStyle('page07', 'cloudsRight')}" draggable="false" />

      <!-- Layer 4: Burung-burung Terbang Kiri -->
      <img src="${assets.birds}" alt="" class="layer layer-p7-birds" style="${getCanvaStyle('page07', 'birds')}" draggable="false" />

      <!-- Layer 5: Rumah Gadang Kiri (Belakang Pohon) -->
      <img src="${assets.houseGadang}" alt="Rumah Gadang" class="layer layer-p7-gadang" style="${getCanvaStyle('page07', 'houseGadang')}" draggable="false" />

      <!-- Layer 6: Rumah Julang Ngapak Tengah Kiri -->
      <img src="${assets.houseJulang}" alt="Rumah Julang Ngapak" class="layer layer-p7-julang" style="${getCanvaStyle('page07', 'houseJulang')}" draggable="false" />

      <!-- Layer 7: Gedung Sekolah Kanan -->
      <img src="${assets.school}" alt="Sekolah" class="layer layer-p7-school" style="${getCanvaStyle('page07', 'school')}" draggable="false" />

      <!-- Layer 8: Pohon Besar Rindang Kiri -->
      <img src="${assets.tree}" alt="Pohon Rindang" class="layer layer-p7-tree" style="${getCanvaStyle('page07', 'tree')}" draggable="false" />

      <!-- Layer 9: Ayunan Ranting Kanan Atas -->
      <img src="${assets.swing}" alt="Ayunan Ranting" class="layer layer-p7-swing" style="${getCanvaStyle('page07', 'swing')}" draggable="false" />

      <!-- Layer 10: Hamparan Rumput Taman -->
      <img src="${assets.garden}" alt="" class="layer layer-p7-garden" style="${getCanvaStyle('page07', 'garden')}" draggable="false" />

      <!-- Layer 11: Bebatuan Kiri Bawah -->
      <img src="${assets.rocks}" alt="" class="layer layer-p7-rocks" style="${getCanvaStyle('page07', 'rocks')}" draggable="false" />

      <!-- Layer 12: Papan Kayu -->
      <img src="${assets.signpost}" alt="" class="layer layer-p7-signpost" style="${getCanvaStyle('page07', 'signpost')}" draggable="false" />

      <!-- Layer 13: Judul Utama (Cerita 1: Tiga Warna di Festival Sekolah - Toleransi) -->
      <img src="${assets.title}" alt="${title} - ${subtitle}" class="layer layer-p7-title" style="${getCanvaStyle('page07', 'title')}" draggable="false" />
      <h1 class="sr-only">${title} (${subtitle})</h1>

      <!-- Layer 14: 3 Karakter Anak Nusantara -->
      <img src="${assets.charRafi}" alt="Rafi (Sumatera Barat)" class="layer layer-p7-char layer-p7-char-rafi" data-char="Rafi" style="${getCanvaStyle('page07', 'charRafi')}" draggable="false" />
      <img src="${assets.charNaya}" alt="Naya (Jawa Barat)" class="layer layer-p7-char layer-p7-char-naya" data-char="Naya" style="${getCanvaStyle('page07', 'charNaya')}" draggable="false" />
      <img src="${assets.charDanu}" alt="Danu (Papua)" class="layer layer-p7-char layer-p7-char-danu" data-char="Danu" style="${getCanvaStyle('page07', 'charDanu')}" draggable="false" />

      <!-- Layer 15: 3 Lencana Nama Karakter (Gambar Lengkap Termasuk Teks Nama) -->
      <img src="${assets.nameBadgeRafi}" alt="${characters[0].name} ${characters[0].origin}" class="layer layer-p7-name-badge layer-p7-name-rafi" style="${getCanvaStyle('page07', 'nameRafi')}" draggable="false" />
      <img src="${assets.nameBadgeNaya}" alt="${characters[1].name} ${characters[1].origin}" class="layer layer-p7-name-badge layer-p7-name-naya" style="${getCanvaStyle('page07', 'nameNaya')}" draggable="false" />
      <img src="${assets.nameBadgeDanu}" alt="${characters[2].name} ${characters[2].origin}" class="layer layer-p7-name-badge layer-p7-name-danu" style="${getCanvaStyle('page07', 'nameDanu')}" draggable="false" />

      <!-- Layer 16: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p7" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 17: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage08(data) {
  const { assets, controls, title, bodyParagraphs = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  const paragraphsHTML = bodyParagraphs
    .map((paragraph) => `<p class="p8-story-p">${paragraph}</p>`)
    .join('');

  return `
    <article class="page-08-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Lembut -->
      <img src="${assets.background}" alt="" class="layer layer-p8-bg" draggable="false" />

      <!-- Layer 2: Efek Cahaya Mentari -->
      <img src="${assets.light}" alt="" class="layer layer-light layer-p8-light" draggable="false" />

      <!-- Layer 3: Awan Cerah Kiri & Kanan Atas -->
      <img src="${assets.clouds}" alt="" class="layer layer-p8-clouds layer-p8-clouds-left" style="${getCanvaStyle('page08', 'cloudsLeft')}" draggable="false" />
      <img src="${assets.clouds}" alt="" class="layer layer-p8-clouds layer-p8-clouds-right" style="${getCanvaStyle('page08', 'cloudsRight')}" draggable="false" />

      <!-- Layer 4: Gedung Sekolah Dasar -->
      <img src="${assets.school}" alt="Gedung Sekolah" class="layer layer-p8-school" style="${getCanvaStyle('page08', 'school')}" draggable="false" />

      <!-- Layer 5: Pohon Rindang Kanan -->
      <img src="${assets.tree}" alt="Pohon Rindang" class="layer layer-p8-tree" style="${getCanvaStyle('page08', 'tree')}" draggable="false" />

      <!-- Layer 6: Jalanan & Hamparan Rumput -->
      <img src="${assets.road}" alt="" class="layer layer-p8-road" style="${getCanvaStyle('page08', 'road')}" draggable="false" />

      <!-- Layer 7: 3 Karakter Sahabat Berseragam Sekolah (Rafi, Naya, Danu) -->
      <img src="${assets.charRafi}" alt="Rafi Berseragam Sekolah" class="layer layer-p8-char layer-p8-char-rafi" style="${getCanvaStyle('page08', 'charRafi')}" draggable="false" />
      <img src="${assets.charNaya}" alt="Naya Berseragam Sekolah" class="layer layer-p8-char layer-p8-char-naya" style="${getCanvaStyle('page08', 'charNaya')}" draggable="false" />
      <img src="${assets.charDanu}" alt="Danu Berseragam Sekolah" class="layer layer-p8-char layer-p8-char-danu" style="${getCanvaStyle('page08', 'charDanu')}" draggable="false" />

      <!-- Layer 8: Bunga & Semak Depan Kiri & Kanan -->
      <img src="${assets.flowers}" alt="" class="layer layer-p8-flowers layer-p8-flowers-left" style="${getCanvaStyle('page08', 'flowersLeft')}" draggable="false" />
      <img src="${assets.flowers}" alt="" class="layer layer-p8-flowers layer-p8-flowers-right" style="${getCanvaStyle('page08', 'flowersRight')}" draggable="false" />

      <!-- Layer 9: Teks Narasi Cerita (Gambar Kalimat dari Canva) -->
      <img src="${assets.kalimat}" alt="${bodyParagraphs.join(' ')}" class="layer layer-p8-kalimat" style="${getCanvaStyle('page08', 'kalimat') || getCanvaStyle('page08', 'storyBox')}" draggable="false" />

      <!-- Layer 10: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p8" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 11: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage09(data) {
  const { assets, controls, title, bodyParagraphs = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-09-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Lembut & Lapangan -->
      <img src="${assets.background}" alt="" class="layer layer-p9-bg" draggable="false" />

      <!-- Layer 2: Dedaunan Hias Atas Kiri & Kanan -->
      <img src="${assets.foliageLeft}" alt="" class="layer layer-p9-foliage layer-p9-foliage-left" style="${getCanvaStyle('page09', 'foliageLeft')}" draggable="false" />
      <img src="${assets.foliageRight}" alt="" class="layer layer-p9-foliage layer-p9-foliage-right" style="${getCanvaStyle('page09', 'foliageRight')}" draggable="false" />

      <!-- Layer 3: Gedung Sekolah di Belakang -->
      <img src="${assets.school}" alt="Gedung Sekolah" class="layer layer-p9-school" style="${getCanvaStyle('page09', 'school')}" draggable="false" />

      <!-- Layer 4: Pohon Rindang Kiri -->
      <img src="${assets.tree}" alt="Pohon Rindang" class="layer layer-p9-tree" style="${getCanvaStyle('page09', 'tree')}" draggable="false" />

      <!-- Layer 5: Rumah Adat Kanan Belakang -->
      <img src="${assets.traditionalHouse}" alt="Rumah Adat" class="layer layer-p9-house" style="${getCanvaStyle('page09', 'traditionalHouse')}" draggable="false" />

      <!-- Layer 6: Jalan Setapak & Rumput -->
      <img src="${assets.road}" alt="" class="layer layer-p9-road" style="${getCanvaStyle('page09', 'road')}" draggable="false" />

      <!-- Layer 7: Kegiatan Menumbuk Padi di Depan Rumah Adat -->
      <img src="${assets.mortarActivity}" alt="Menumbuk Padi" class="layer layer-p9-mortar" style="${getCanvaStyle('page09', 'mortarActivity')}" draggable="false" />

      <!-- Layer 8: 3 Karakter Sahabat (Naya, Rafi, Danu) -->
      <img src="${assets.charNaya}" alt="Naya" class="layer layer-p9-char layer-p9-char-naya" style="${getCanvaStyle('page09', 'charNaya')}" draggable="false" />
      <img src="${assets.charRafi}" alt="Rafi" class="layer layer-p9-char layer-p9-char-rafi" style="${getCanvaStyle('page09', 'charRafi')}" draggable="false" />
      <img src="${assets.charDanu}" alt="Danu" class="layer layer-p9-char layer-p9-char-danu" style="${getCanvaStyle('page09', 'charDanu')}" draggable="false" />

      <!-- Layer 9: Teks Narasi Cerita (Gambar dari Canva) -->
      <img src="${assets.storyText}" alt="${bodyParagraphs.join(' ')}" class="layer layer-p9-story-text" style="${getCanvaStyle('page09', 'storyText')}" draggable="false" />

      <!-- Layer 10: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p9" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 11: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage10(data) {
  const { assets, controls, title, bodyParagraphs = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-10-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Lembut -->
      <img src="${assets.background}" alt="" class="layer layer-p10-story-bg" draggable="false" />

      <!-- Layer 2: Mentari Kanan Atas -->
      <img src="${assets.sun}" alt="" class="layer layer-p10-story-sun" style="${getCanvaStyle('page10', 'sun')}" draggable="false" />

      <!-- Layer 3: Burung Terbang Kanan -->
      <img src="${assets.birds}" alt="" class="layer layer-p10-story-birds" style="${getCanvaStyle('page10', 'birds')}" draggable="false" />

      <!-- Layer 4: Dedaunan Hias Pojok Kiri Atas -->
      <img src="${assets.foliageTop}" alt="" class="layer layer-p10-story-foliage-top" style="${getCanvaStyle('page10', 'foliageTop')}" draggable="false" />

      <!-- Layer 5: Gedung Sekolah & Lapangan Upacara -->
      <img src="${assets.school}" alt="Sekolah" class="layer layer-p10-story-school" style="${getCanvaStyle('page10', 'school')}" draggable="false" />

      <!-- Layer 6: Pohon & Bangku Taman Depan Kiri -->
      <img src="${assets.tree}" alt="Pohon dan Bangku" class="layer layer-p10-story-tree" style="${getCanvaStyle('page10', 'tree')}" draggable="false" />

      <!-- Layer 7: Karakter Guru -->
      <img src="${assets.charGuru}" alt="Ibu Guru" class="layer layer-p10-story-char layer-p10-char-guru" style="${getCanvaStyle('page10', 'charGuru')}" draggable="false" />

      <!-- Layer 8: 3 Karakter Anak (Naya, Rafi, Danu) -->
      <img src="${assets.charNaya}" alt="Naya" class="layer layer-p10-story-char layer-p10-char-naya" style="${getCanvaStyle('page10', 'charNaya')}" draggable="false" />
      <img src="${assets.charRafi}" alt="Rafi" class="layer layer-p10-story-char layer-p10-char-rafi" style="${getCanvaStyle('page10', 'charRafi')}" draggable="false" />
      <img src="${assets.charDanu}" alt="Danu" class="layer layer-p10-story-char layer-p10-char-danu" style="${getCanvaStyle('page10', 'charDanu')}" draggable="false" />

      <!-- Layer 9: Semak Dedaunan Kanan Bawah -->
      <img src="${assets.foliageBottom}" alt="" class="layer layer-p10-story-foliage-bottom" style="${getCanvaStyle('page10', 'foliageBottom')}" draggable="false" />

      <!-- Layer 10: Teks Narasi Cerita (Gambar dari Canva) -->
      <img src="${assets.storyText}" alt="${bodyParagraphs.join(' ')}" class="layer layer-p10-story-text" style="${getCanvaStyle('page10', 'storyText')}" draggable="false" />

      <!-- Layer 11: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p10" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 12: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage11(data) {
  const { assets, controls, title, bodyParagraphs = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-11-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Lembut / Tekstur Kertas -->
      <img src="${assets.background}" alt="" class="layer layer-p11-story-bg" draggable="false" />

      <!-- Layer 2: Hamparan Padang Rumput Hijau -->
      <img src="${assets.hamparan}" alt="" class="layer layer-p11-story-hamparan" style="${getCanvaStyle('page11', 'hamparan')}" draggable="false" />

      <!-- Layer 3: Pohon Kiri -->
      <img src="${assets.treeLeft}" alt="Pohon Kiri" class="layer layer-p11-story-tree-left" style="${getCanvaStyle('page11', 'treeLeft')}" draggable="false" />

      <!-- Layer 4: 3 Bendera Warna-warni Kiri -->
      <img src="${assets.bunting}" alt="" class="layer layer-p11-story-bunting layer-p11-story-bunting-left" style="${getCanvaStyle('page11', 'buntingLeft1')}" draggable="false" />
      <img src="${assets.bunting}" alt="" class="layer layer-p11-story-bunting layer-p11-story-bunting-left" style="${getCanvaStyle('page11', 'buntingLeft2')}" draggable="false" />
      <img src="${assets.bunting}" alt="" class="layer layer-p11-story-bunting layer-p11-story-bunting-left" style="${getCanvaStyle('page11', 'buntingLeft3')}" draggable="false" />

      <!-- Layer 5: Rumah Honai Kiri -->
      <img src="${assets.honai}" alt="Rumah Honai" class="layer layer-p11-story-honai" style="${getCanvaStyle('page11', 'honai')}" draggable="false" />

      <!-- Layer 6: Rumah Gadang Tengah -->
      <img src="${assets.rumahGadang}" alt="Rumah Gadang" class="layer layer-p11-story-gadang" style="${getCanvaStyle('page11', 'rumahGadang')}" draggable="false" />

      <!-- Layer 7: Rumah Julang Ngapak Kanan -->
      <img src="${assets.julangNgapak}" alt="Rumah Julang Ngapak" class="layer layer-p11-story-julang" style="${getCanvaStyle('page11', 'julangNgapak')}" draggable="false" />

      <!-- Layer 8: Pohon Kanan dengan Ayunan -->
      <img src="${assets.treeRight}" alt="Pohon Kanan" class="layer layer-p11-story-tree-right" style="${getCanvaStyle('page11', 'treeRight')}" draggable="false" />

      <!-- Layer 9: Ranting dengan Burung Berkicau -->
      <img src="${assets.ranting}" alt="Burung Berkicau" class="layer layer-p11-story-ranting" style="${getCanvaStyle('page11', 'ranting')}" draggable="false" />

      <!-- Layer 10: 2 Bendera Warna-warni Kanan -->
      <img src="${assets.bunting}" alt="" class="layer layer-p11-story-bunting layer-p11-story-bunting-right" style="${getCanvaStyle('page11', 'buntingRight1')}" draggable="false" />
      <img src="${assets.bunting}" alt="" class="layer layer-p11-story-bunting layer-p11-story-bunting-right" style="${getCanvaStyle('page11', 'buntingRight2')}" draggable="false" />

      <!-- Layer 11: 3 Karakter Anak (Naya, Rafi, Danu berbagi surabi & papeda) -->
      <img src="${assets.tigaAnak}" alt="Naya, Rafi, dan Danu berbagi makanan tradisional" class="layer layer-p11-story-char layer-p11-tiga-anak" style="${getCanvaStyle('page11', 'tigaAnak')}" draggable="false" />

      <!-- Layer 12: Semak & Bunga Bawah Kiri & Kanan -->
      <img src="${assets.rumputBawah}" alt="" class="layer layer-p11-story-rumput-left" style="${getCanvaStyle('page11', 'rumputLeft')}" draggable="false" />
      <img src="${assets.rumputBawah}" alt="" class="layer layer-p11-story-rumput-right" style="${getCanvaStyle('page11', 'rumputRight')}" draggable="false" />

      <!-- Layer 13: Teks Narasi Cerita (Gambar dari Canva) -->
      <img src="${assets.storyText}" alt="${bodyParagraphs.join(' ')}" class="layer layer-p11-story-text" style="${getCanvaStyle('page11', 'storyText')}" draggable="false" />

      <!-- Layer 14: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p11" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 15: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage12(data) {
  const { assets, controls, title, bodyParagraphs = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-12-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Lembut / Tekstur Kertas -->
      <img src="${assets.background}" alt="" class="layer layer-p12-story-bg" draggable="false" />

      <!-- Layer 2: Hamparan Padang Rumput Hijau -->
      <img src="${assets.hamparan}" alt="" class="layer layer-p12-story-hamparan" style="${getCanvaStyle('page12', 'hamparan')}" draggable="false" />

      <!-- Layer 3: Pohon Latar (Kiri dan Kanan) -->
      <img src="${assets.treeLeft}" alt="Pohon Kiri" class="layer layer-p12-story-tree layer-p12-story-tree-left" style="${getCanvaStyle('page12', 'treeLeft')}" draggable="false" />
      <img src="${assets.treeRight}" alt="Pohon Kanan" class="layer layer-p12-story-tree layer-p12-story-tree-right" style="${getCanvaStyle('page12', 'treeRight')}" draggable="false" />

      <!-- Layer 4: Gedung Sekolah & Bendera Merah Putih -->
      <img src="${assets.sekolah}" alt="Gedung Sekolah" class="layer layer-p12-story-school" style="${getCanvaStyle('page12', 'sekolah')}" draggable="false" />

      <!-- Layer 5: Bendera Kecil di Depan Sekolah & Stand -->
      <img src="${assets.buntingSmall}" alt="" class="layer layer-p12-story-bunting-small" style="${getCanvaStyle('page12', 'buntingSchoolLeft')}" draggable="false" />

      <!-- Layer 6: Stand Booth & Bendera Stand -->
      <img src="${assets.stand}" alt="Stand Festival" class="layer layer-p12-story-stand" style="${getCanvaStyle('page12', 'stand')}" draggable="false" />
      <img src="${assets.buntingSmall}" alt="" class="layer layer-p12-story-bunting-small" style="${getCanvaStyle('page12', 'buntingSchoolRight')}" draggable="false" />

      <!-- Layer 7: Anak-anak Sekolah Kiri & Kanan -->
      <img src="${assets.kidsWalking}" alt="Anak-anak Sekolah" class="layer layer-p12-story-kids" style="${getCanvaStyle('page12', 'anakSekolahKiri2')}" draggable="false" />
      <img src="${assets.kidsRight}" alt="Anak-anak Sekolah" class="layer layer-p12-story-kids" style="${getCanvaStyle('page12', 'anakSekolahKanan')}" draggable="false" />

      <!-- Layer 8: Tiga Rumah Adat -->
      <img src="${assets.gadang}" alt="Rumah Adat Tongkonan" class="layer layer-p12-story-house" style="${getCanvaStyle('page12', 'gadang')}" draggable="false" />
      <img src="${assets.julangNgapak}" alt="Rumah Adat Julang Ngapak" class="layer layer-p12-story-house" style="${getCanvaStyle('page12', 'julangNgapak')}" draggable="false" />
      <img src="${assets.honai}" alt="Rumah Adat Honai" class="layer layer-p12-story-house" style="${getCanvaStyle('page12', 'honai')}" draggable="false" />

      <!-- Layer 9: Anak Sekolah Kecil Kiri -->
      <img src="${assets.kidsSmall}" alt="Anak Sekolah" class="layer layer-p12-story-kids" style="${getCanvaStyle('page12', 'anakSekolahKiri')}" draggable="false" />

      <!-- Layer 10: Gerobak Festival Depan Kiri -->
      <img src="${assets.gerobak}" alt="Gerobak Jajanan" class="layer layer-p12-story-cart" style="${getCanvaStyle('page12', 'gerobak')}" draggable="false" />

      <!-- Layer 11: Kelompok Karakter Festival Budaya -->
      <img src="${assets.charFestival}" alt="Sahabat Nusantara Festival Budaya" class="layer layer-p12-story-char-group" style="${getCanvaStyle('page12', 'anakFestivalBudaya')}" draggable="false" />

      <!-- Layer 12: Semak & Bunga Kanan Bawah -->
      <img src="${assets.rumput}" alt="" class="layer layer-p12-story-rumput" style="${getCanvaStyle('page12', 'rumputRight')}" draggable="false" />

      <!-- Layer 13: Bendera Hias Atas -->
      <img src="${assets.buntingTop}" alt="" class="layer layer-p12-story-bunting-top" style="${getCanvaStyle('page12', 'buntingTop')}" draggable="false" />

      <!-- Layer 14: Teks Narasi Cerita (Gambar dari Canva) -->
      <img src="${assets.storyText}" alt="${bodyParagraphs.join(' ')}" class="layer layer-p12-story-text" style="${getCanvaStyle('page12', 'storyText')}" draggable="false" />

      <!-- Layer 15: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p12" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 16: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage13(data) {
  const { assets, controls, title, question, options = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-13-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Lembut / Tekstur Kertas -->
      <img src="${assets.background}" alt="" class="layer layer-p13-quiz-bg" draggable="false" />

      <!-- Layer 2: Hamparan Padang Rumput Hijau Bawah -->
      <img src="${assets.rumput}" alt="" class="layer layer-p13-quiz-rumput" style="${getCanvaStyle('page13', 'rumput')}" draggable="false" />

      <!-- Layer 3: Kartu Template Soal & Pilihan Kuis -->
      <img src="${assets.teksKuis}" alt="${title} - ${question}" class="layer layer-p13-quiz-card" style="${getCanvaStyle('page13', 'teksKuis')}" draggable="false" />

      <!-- Tanda Kuis Pojok Kanan Atas -->
      <img src="${assets.tandaKuis || '/pages/page-13/tanda-kuis.png'}" alt="" class="layer layer-quiz-badge" style="${getCanvaStyle('page13', 'tandaKuis')}" draggable="false" />

      <!-- Layer 4: Tombol Interaktif Pilihan Jawaban A, B, C (Aset Gambar PNG) -->
      <div class="p13-quiz-options-container">
        <button
          type="button"
          class="p13-quiz-option-btn p13-quiz-option-btn--a"
          data-key="A"
          style="${getCanvaStyle('page13', 'optionA')}"
          aria-label="Pilihan A"
          title="Pilih Jawaban A"
        >
          <img src="${assets.optionA}" alt="Pilihan A" class="p13-quiz-option-img" draggable="false" />
        </button>

        <button
          type="button"
          class="p13-quiz-option-btn p13-quiz-option-btn--b"
          data-key="B"
          style="${getCanvaStyle('page13', 'optionB')}"
          aria-label="Pilihan B"
          title="Pilih Jawaban B"
        >
          <img src="${assets.optionB}" alt="Pilihan B" class="p13-quiz-option-img" draggable="false" />
        </button>

        <button
          type="button"
          class="p13-quiz-option-btn p13-quiz-option-btn--c"
          data-key="C"
          style="${getCanvaStyle('page13', 'optionC')}"
          aria-label="Pilihan C"
          title="Pilih Jawaban C"
        >
          <img src="${assets.optionC}" alt="Pilihan C" class="p13-quiz-option-img" draggable="false" />
        </button>
      </div>

      <!-- Layer 5: Layer Pop-up Feedback (Jawaban Benar / Salah) -->
      <div id="p13-feedback-layer" class="p13-feedback-layer" aria-live="polite"></div>

      <!-- Layer 6: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p13" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 7: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderComposedQuizFeedbackHTML({
  prefix,
  isRight,
  layoutGroup,
  fbAssets,
  altPill,
  altCard,
  btnId,
  btnLabel,
  defaultPaths
}) {
  const viewMod = isRight ? 'right' : 'wrong';
  const btnMod = isRight ? 'continue' : 'retry';
  const btnIcon = isRight
    ? `<svg class="${prefix}-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`
    : `<svg class="${prefix}-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>`;
  const btnInner = isRight ? `<span>${btnLabel}</span>${btnIcon}` : `${btnIcon}<span>${btnLabel}</span>`;

  const bg = fbAssets.background || defaultPaths.background;
  const rumput = fbAssets.rumput || defaultPaths.rumput;
  const bunga = fbAssets.bungaAtas || defaultPaths.bungaAtas;
  const hasilKuis = fbAssets.hasilKuis || defaultPaths.hasilKuis;
  const statusPill = (isRight ? fbAssets.jawabanBenar : fbAssets.jawabanSalah) || defaultPaths.statusPill;
  const outputCard = (isRight ? fbAssets.outputBenar : fbAssets.outputSalah) || defaultPaths.outputCard;
  const cardLayoutKey = isRight ? 'outputBenar' : 'outputSalah';
  const pillLayoutKey = isRight ? 'jawabanBenar' : 'jawabanSalah';

  // Susun dari layer terpisah Canva tanpa gambar komposit agar bebas lingkaran nomor halaman
  return `
    <div class="${prefix}-feedback-modal-view ${prefix}-feedback-modal-view--${viewMod}" id="${prefix}-feedback-${viewMod}-view">
      <div class="${prefix}-feedback-canvas">
        <img src="${bg}" alt="" class="${prefix}-feedback-bg-img" draggable="false" />
        <img src="${rumput}" alt="" class="layer layer-quiz-fb-decor" style="${getCanvaStyle(layoutGroup, 'rumput')}" draggable="false" />
        <img src="${bunga}" alt="" class="layer layer-quiz-fb-decor" style="${getCanvaStyle(layoutGroup, 'bungaTopLeft')}" draggable="false" />
        <img src="${bunga}" alt="" class="layer layer-quiz-fb-decor" style="${getCanvaStyle(layoutGroup, 'bungaTopRight')}" draggable="false" />
        <img src="${hasilKuis}" alt="Hasil Kuis" class="layer layer-quiz-fb-decor" style="${getCanvaStyle(layoutGroup, 'hasilKuis')}" draggable="false" />
        <img src="${statusPill}" alt="${altPill}" class="layer layer-quiz-fb-decor" style="${getCanvaStyle(layoutGroup, pillLayoutKey)}" draggable="false" />
        <img src="${outputCard}" alt="${altCard}" class="layer layer-quiz-fb-decor" style="${getCanvaStyle(layoutGroup, cardLayoutKey)}" draggable="false" />

        <button
          type="button"
          class="${prefix}-feedback-btn ${prefix}-feedback-btn--${btnMod}"
          id="${btnId}"
          aria-label="${btnLabel}"
          title="${btnLabel}"
        >
          ${btnInner}
        </button>
      </div>
    </div>
  `;
}

export function renderP13FeedbackRightHTML(assets) {
  return renderComposedQuizFeedbackHTML({
    prefix: 'p13',
    isRight: true,
    layoutGroup: 'p13FeedbackRight',
    fbAssets: assets?.feedbackRight || {},
    altPill: 'Jawaban Benar!',
    altCard: 'Hebat! Sinta menghargai pakaian adat Rafi. Ia juga mengajak teman lain menghargainya. Toleransi berarti menghargai perbedaan.',
    btnId: 'btn-p13-feedback-continue',
    btnLabel: 'Lanjut Cerita',
    defaultPaths: {
      background: '/pages/page-13/feedback/background.png',
      rumput: '/pages/page-13/feedback/rumput.png',
      bungaAtas: '/pages/page-13/feedback/bunga-atas.png',
      hasilKuis: '/pages/page-13/feedback/hasil-kuis-1.png',
      statusPill: '/pages/page-13/feedback/jawaban-benar.png',
      outputCard: '/pages/page-13/feedback/output-benar.png'
    }
  });
}

export function renderP13FeedbackWrongHTML(assets) {
  return renderComposedQuizFeedbackHTML({
    prefix: 'p13',
    isRight: false,
    layoutGroup: 'p13FeedbackWrong',
    fbAssets: assets?.feedbackWrong || {},
    altPill: 'Jawaban Salah!',
    altCard: 'Coba lagi, ya! Menertawakan atau menolak pakaian teman bukan toleransi. Toleransi berarti menghargai perbedaan. Pikirkan lagi apa yang sebaiknya Sinta lakukan, lalu pilih jawaban yang tepat!',
    btnId: 'btn-p13-feedback-retry',
    btnLabel: 'Coba Lagi',
    defaultPaths: {
      background: '/pages/page-13/feedback/background.png',
      rumput: '/pages/page-13/feedback/rumput.png',
      bungaAtas: '/pages/page-13/feedback/bunga-atas.png',
      hasilKuis: '/pages/page-13/feedback/hasil-kuis-1.png',
      statusPill: '/pages/page-13/feedback/jawaban-salah.png',
      outputCard: '/pages/page-13/feedback/output-salah.png'
    }
  });
}

function renderPage14(data) {
  const { assets, controls, title, question, options = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-14-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Lembut / Tekstur Kertas -->
      <img src="${assets.background}" alt="" class="layer layer-p14-quiz-bg" draggable="false" />

      <!-- Layer 2: Hamparan Padang Rumput Hijau Bawah -->
      <img src="${assets.rumput}" alt="" class="layer layer-p14-quiz-rumput" style="${getCanvaStyle('page14', 'rumput')}" draggable="false" />

      <!-- Layer 3: Kartu Template Soal & Pilihan Kuis -->
      <img src="${assets.kartuKuis}" alt="${title} - ${question}" class="layer layer-p14-quiz-card" style="${getCanvaStyle('page14', 'kartuKuis')}" draggable="false" />

      <!-- Tanda Kuis Pojok Kanan Atas -->
      <img src="${assets.tandaKuis || '/pages/page-13/tanda-kuis.png'}" alt="" class="layer layer-quiz-badge" style="${getCanvaStyle('page14', 'tandaKuis')}" draggable="false" />

      <!-- Layer 4: Tombol Interaktif Pilihan Jawaban A, B, C (Aset Gambar PNG) -->
      <div class="p14-quiz-options-container">
        <button
          type="button"
          class="p14-quiz-option-btn p14-quiz-option-btn--a"
          data-key="A"
          style="${getCanvaStyle('page14', 'optionA')}"
          aria-label="Pilihan A"
          title="Pilih Jawaban A"
        >
          <img src="${assets.optionA}" alt="Pilihan A" class="p14-quiz-option-img" draggable="false" />
        </button>

        <button
          type="button"
          class="p14-quiz-option-btn p14-quiz-option-btn--b"
          data-key="B"
          style="${getCanvaStyle('page14', 'optionB')}"
          aria-label="Pilihan B"
          title="Pilih Jawaban B"
        >
          <img src="${assets.optionB}" alt="Pilihan B" class="p14-quiz-option-img" draggable="false" />
        </button>

        <button
          type="button"
          class="p14-quiz-option-btn p14-quiz-option-btn--c"
          data-key="C"
          style="${getCanvaStyle('page14', 'optionC')}"
          aria-label="Pilihan C"
          title="Pilih Jawaban C"
        >
          <img src="${assets.optionC}" alt="Pilihan C" class="p14-quiz-option-img" draggable="false" />
        </button>
      </div>

      <!-- Layer 5: Layer Pop-up Feedback (Jawaban Benar / Salah) -->
      <div id="p14-feedback-layer" class="p14-feedback-layer" aria-live="polite"></div>

      <!-- Layer 6: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p14" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 7: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

export function renderP14FeedbackRightHTML(assets) {
  return renderComposedQuizFeedbackHTML({
    prefix: 'p14',
    isRight: true,
    layoutGroup: 'p14FeedbackRight',
    fbAssets: assets?.feedbackRight || {},
    altPill: 'Jawaban Benar!',
    altCard: 'Hebat! Perbedaan nama klepon dan onde-onde adalah contoh keragaman budaya.',
    btnId: 'btn-p14-feedback-continue',
    btnLabel: 'Lanjut Cerita',
    defaultPaths: {
      background: '/pages/page-14/feedback/background.png',
      rumput: '/pages/page-14/feedback/rumput-bawah.png',
      bungaAtas: '/pages/page-14/feedback/bunga-atas.png',
      hasilKuis: '/pages/page-14/feedback/hasil-kuis-2.png',
      statusPill: '/pages/page-14/feedback/jawaban-benar.png',
      outputCard: '/pages/page-14/feedback/output-benar.png'
    }
  });
}

export function renderP14FeedbackWrongHTML(assets) {
  return renderComposedQuizFeedbackHTML({
    prefix: 'p14',
    isRight: false,
    layoutGroup: 'p14FeedbackWrong',
    fbAssets: assets?.feedbackWrong || {},
    altPill: 'Jawaban Salah!',
    altCard: 'Coba lagi, ya! Tidak ada nama yang salah.',
    btnId: 'btn-p14-feedback-retry',
    btnLabel: 'Coba Lagi',
    defaultPaths: {
      background: '/pages/page-14/feedback/background.png',
      rumput: '/pages/page-14/feedback/rumput-bawah.png',
      bungaAtas: '/pages/page-14/feedback/bunga-atas.png',
      hasilKuis: '/pages/page-14/feedback/hasil-kuis-2.png',
      statusPill: '/pages/page-14/feedback/jawaban-salah.png',
      outputCard: '/pages/page-14/feedback/output-salah.png'
    }
  });
}

function renderPage15(data) {
  const { assets, controls, title, subtitle } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-15-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title} - ${subtitle}">
      <!-- Layer 1: Background Langit Cerah Lembut -->
      <img src="${assets.background}" alt="" class="layer layer-p15-bg" style="${getCanvaStyle('page15', 'background')}" draggable="false" />

      <!-- Layer 2: Efek Cahaya / Sinar Mentari -->
      <img src="${assets.matahari}" alt="" class="layer layer-p15-matahari" style="${getCanvaStyle('page15', 'matahari')}" draggable="false" />

      <!-- Layer 3: Awan-awan Atas (Kiri & Kanan) -->
      <img src="${assets.awan}" alt="" class="layer layer-p15-clouds layer-p15-clouds-left" style="${getCanvaStyle('page15', 'cloudsLeft')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p15-clouds layer-p15-clouds-right" style="${getCanvaStyle('page15', 'cloudsRight')}" draggable="false" />

      <!-- Layer 4: Burung-burung Terbang Kiri -->
      <img src="${assets.burung}" alt="" class="layer layer-p15-burung" style="${getCanvaStyle('page15', 'burung')}" draggable="false" />

      <!-- Layer 5: Pohon Rindang Kiri -->
      <img src="${assets.pohon}" alt="Pohon Rindang" class="layer layer-p15-pohon" style="${getCanvaStyle('page15', 'pohon')}" draggable="false" />

      <!-- Layer 6: Ranting & Ayunan Kanan Atas -->
      <img src="${assets.rantingAyunan}" alt="Ayunan Gantung" class="layer layer-p15-ayunan" style="${getCanvaStyle('page15', 'rantingAyunan')}" draggable="false" />

      <!-- Layer 7: Rumah Adat di Perbukitan -->
      <img src="${assets.rumahAdat}" alt="Rumah Adat Nusantara" class="layer layer-p15-rumah" style="${getCanvaStyle('page15', 'rumahAdat')}" draggable="false" />

      <!-- Layer 8: Hamparan Perbukitan Rumput Hijau -->
      <img src="${assets.hamparan}" alt="" class="layer layer-p15-hamparan" style="${getCanvaStyle('page15', 'hamparan')}" draggable="false" />

      <!-- Layer 9: Bebatuan Kiri Bawah -->
      <img src="${assets.batu}" alt="" class="layer layer-p15-batu" style="${getCanvaStyle('page15', 'batu')}" draggable="false" />

      <!-- Layer 10: Rangkaian Bunga & Dedaunan Bawah -->
      <img src="${assets.bungaDaun}" alt="" class="layer layer-p15-bunga" style="${getCanvaStyle('page15', 'bungaDaun')}" draggable="false" />

      <!-- Layer 11: Rerumputan Kecil Bawah -->
      <img src="${assets.rumputKecil}" alt="" class="layer layer-p15-rumput" style="${getCanvaStyle('page15', 'rumputKecil')}" draggable="false" />

      <!-- Layer 12: Buku Peta Nusantara (Pusat Interaktif) -->
      <div class="layer-p15-book-wrapper" style="${getCanvaStyle('page15', 'bukuPeta')}">
        <img
          src="${assets.bukuPeta}"
          alt="Buku Peta Budaya Nusantara"
          class="layer-p15-buku-peta"
          id="btn-p15-buku-peta"
          draggable="false"
        />
      </div>

      <!-- Layer 13: Banner Judul (Saatnya Lanjut) -->
      <img src="${assets.saatnyaLanjut}" alt="${title}" class="layer layer-p15-title" style="${getCanvaStyle('page15', 'saatnyaLanjut')}" draggable="false" />

      <!-- Layer 14: Banner Subtitle (Yuk Lanjut) -->
      <img src="${assets.yukLanjut}" alt="${subtitle}" class="layer layer-p15-subtitle" style="${getCanvaStyle('page15', 'yukLanjut')}" draggable="false" />

      <!-- Layer 15: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p15" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 16: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage16(data) {
  const { assets, controls, title, subtitle, characters } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-16-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title} - ${subtitle}">
      <!-- Layer 1: Background Langit Cerah Lembut -->
      <img src="${assets.background}" alt="" class="layer layer-p16-bg" style="${getCanvaStyle('page16', 'background')}" draggable="false" />

      <!-- Layer 2: Awan-awan Cakrawala -->
      <img src="${assets.awan}" alt="" class="layer layer-p16-clouds" style="${getCanvaStyle('page16', 'clouds')}" draggable="false" />

      <!-- Layer 3: Burung-burung Terbang -->
      <img src="${assets.burung}" alt="" class="layer layer-p16-birds" style="${getCanvaStyle('page16', 'birds')}" draggable="false" />

      <!-- Layer 4: Pohon Rindang Kanan -->
      <img src="${assets.treeRight}" alt="Pohon Rindang Kanan" class="layer layer-p16-tree layer-p16-tree-right" style="${getCanvaStyle('page16', 'treeRight')}" draggable="false" />

      <!-- Layer 5: Hamparan Bukit Belakang -->
      <img src="${assets.hamparan}" alt="" class="layer layer-p16-hamparan" style="${getCanvaStyle('page16', 'hamparan')}" draggable="false" />

      <!-- Layer 6: Rumah Adat Belakang & Honai -->
      <img src="${assets.honai}" alt="Rumah Honai (Papua)" class="layer layer-p16-honai" style="${getCanvaStyle('page16', 'honai')}" draggable="false" />
      <img src="${assets.houseCenter}" alt="Rumah Adat Tengah" class="layer layer-p16-house layer-p16-house-center" style="${getCanvaStyle('page16', 'houseCenter')}" draggable="false" />
      <img src="${assets.houseRight}" alt="Rumah Adat Kanan" class="layer layer-p16-house layer-p16-house-right" style="${getCanvaStyle('page16', 'houseRight')}" draggable="false" />

      <!-- Layer 7: Pohon Kiri -->
      <img src="${assets.treeLeft}" alt="Pohon Rindang Kiri" class="layer layer-p16-tree layer-p16-tree-left" style="${getCanvaStyle('page16', 'treeLeft')}" draggable="false" />

      <!-- Layer 8: Hamparan Bawah Depan -->
      <img src="${assets.hamparanBawah}" alt="" class="layer layer-p16-hamparan-bawah" style="${getCanvaStyle('page16', 'hamparanBawah')}" draggable="false" />

      <!-- Layer 9: Bebatuan Kiri Bawah -->
      <img src="${assets.batu}" alt="" class="layer layer-p16-batu" style="${getCanvaStyle('page16', 'batu')}" draggable="false" />

      <!-- Layer 9B: Rumput Bunga Tengah -->
      <img src="${assets.rumputTengah}" alt="" class="layer layer-p16-rumput-tengah" style="${getCanvaStyle('page16', 'rumputTengah')}" draggable="false" />

      <!-- Layer 10: Alat Musik Seruling Kanan -->
      <img src="${assets.seruling}" alt="Seruling Tradisional" class="layer layer-p16-seruling" style="${getCanvaStyle('page16', 'seruling')}" draggable="false" />

      <!-- Layer 11: 3 Karakter Sahabat Nusantara (Sinta, Naya, Danu) -->
      <img src="${assets.charSinta}" alt="${characters[0].name} (${characters[0].origin})" class="layer layer-p16-char layer-p16-char-sinta" data-char="Sinta" style="${getCanvaStyle('page16', 'charSinta')}" draggable="false" />
      <img src="${assets.charNaya}" alt="${characters[1].name} (${characters[1].origin})" class="layer layer-p16-char layer-p16-char-naya" data-char="Naya" style="${getCanvaStyle('page16', 'charNaya')}" draggable="false" />
      <img src="${assets.charDanu}" alt="${characters[2].name} (${characters[2].origin})" class="layer layer-p16-char layer-p16-char-danu" data-char="Danu" style="${getCanvaStyle('page16', 'charDanu')}" draggable="false" />

      <!-- Layer 11B: Label Nama Karakter Terpisah (Sinta, Naya, Danu) -->
      <img src="${assets.namaSinta}" alt="" class="layer layer-p16-name layer-p16-name-sinta" style="${getCanvaStyle('page16', 'namaSinta')}" draggable="false" />
      <img src="${assets.namaNaya}" alt="" class="layer layer-p16-name layer-p16-name-naya" style="${getCanvaStyle('page16', 'namaNaya')}" draggable="false" />
      <img src="${assets.namaDanu}" alt="" class="layer layer-p16-name layer-p16-name-danu" style="${getCanvaStyle('page16', 'namaDanu')}" draggable="false" />

      <!-- Layer 12: Hamparan Rumput Bawah Depan -->
      <img src="${assets.rumputBawah}" alt="" class="layer layer-p16-rumput-bawah" style="${getCanvaStyle('page16', 'rumputBawah')}" draggable="false" />

      <!-- Layer 13: Rerumputan Kecil Kiri Bawah -->
      <img src="${assets.rumputKecil}" alt="" class="layer layer-p16-rumput-kecil" style="${getCanvaStyle('page16', 'rumputKecil')}" draggable="false" />

      <!-- Layer 14: Ilustrasi Koleksi Alat Musik Tradisional -->
      <img src="${assets.alatMusik}" alt="Koleksi Alat Musik Tradisional" class="layer layer-p16-alat-musik" style="${getCanvaStyle('page16', 'alatMusik')}" draggable="false" />

      <!-- Layer 15: Kupu-kupu Hias -->
      <img src="${assets.butterflyLeft}" alt="" class="layer layer-p16-butterfly layer-p16-butterfly-left" style="${getCanvaStyle('page16', 'butterflyLeft')}" draggable="false" />
      <img src="${assets.butterflyRightTop}" alt="" class="layer layer-p16-butterfly layer-p16-butterfly-right-top" style="${getCanvaStyle('page16', 'butterflyRightTop')}" draggable="false" />
      <img src="${assets.butterflyRightBottom}" alt="" class="layer layer-p16-butterfly layer-p16-butterfly-right-bottom" style="${getCanvaStyle('page16', 'butterflyRightBottom')}" draggable="false" />

      <!-- Layer 16: Judul Utama Cerita 2 (Satu Panggung, Banyak Budaya - Kerja Sama) -->
      <img src="${assets.title}" alt="${title} (${subtitle})" class="layer layer-p16-title" style="${getCanvaStyle('page16', 'title')}" draggable="false" />
      <h1 class="sr-only">${title} (${subtitle})</h1>

      <!-- Layer 17: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p16" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 18: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage17(data) {
  const { assets, controls, title, bodyParagraphs = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-17-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Lembut & Hamparan Bukit -->
      <img src="${assets.background}" alt="" class="layer layer-p17-bg" draggable="false" />

      <!-- Layer 2: Matahari Pagi Kanan Atas -->
      <img src="${assets.matahari}" alt="" class="layer layer-p17-sun" style="${getCanvaStyle('page17', 'matahari')}" draggable="false" />

      <!-- Layer 3: Awan Lembut Cakrawala -->
      <img src="${assets.awan}" alt="" class="layer layer-p17-clouds" style="${getCanvaStyle('page17', 'awan')}" draggable="false" />

      <!-- Layer 4: Gedung Sekolah Belakang -->
      <img src="${assets.sekolah}" alt="Gedung Sekolah" class="layer layer-p17-sekolah" style="${getCanvaStyle('page17', 'sekolah')}" draggable="false" />

      <!-- Layer 5: Rumah Adat Belakang & Honai -->
      <img src="${assets.rumahKanan}" alt="Rumah Adat Kanan" class="layer layer-p17-house layer-p17-house-right" style="${getCanvaStyle('page17', 'rumahKanan')}" draggable="false" />
      <img src="${assets.rumahTengah}" alt="Rumah Adat Tengah" class="layer layer-p17-house layer-p17-house-center" style="${getCanvaStyle('page17', 'rumahTengah')}" draggable="false" />
      <img src="${assets.rumahKiri}" alt="Rumah Adat Kiri" class="layer layer-p17-house layer-p17-house-left" style="${getCanvaStyle('page17', 'rumahKiri')}" draggable="false" />

      <!-- Layer 6: Bendera Segitiga Warna-warni -->
      <img src="${assets.warnaWarni}" alt="Hiasan Bendera Warna-warni" class="layer layer-p17-bunting" style="${getCanvaStyle('page17', 'warnaWarni1')}" draggable="false" />
      <img src="${assets.warnaWarni}" alt="Hiasan Bendera Warna-warni" class="layer layer-p17-bunting" style="${getCanvaStyle('page17', 'warnaWarni2')}" draggable="false" />

      <!-- Layer 7: Pohon Rindang Kiri -->
      <img src="${assets.pohon}" alt="Pohon Rindang Kiri" class="layer layer-p17-tree" style="${getCanvaStyle('page17', 'pohon')}" draggable="false" />

      <!-- Layer 8: Jalan Setapak Berkelok -->
      <img src="${assets.jalan}" alt="" class="layer layer-p17-jalan" style="${getCanvaStyle('page17', 'jalan')}" draggable="false" />

      <!-- Layer 9: Hamparan Rerumputan -->
      <img src="${assets.rumput}" alt="" class="layer layer-p17-rumput" style="${getCanvaStyle('page17', 'rumput')}" draggable="false" />

      <!-- Layer 10: Semak Bunga & Kupu-kupu -->
      <img src="${assets.bungaKupu}" alt="" class="layer layer-p17-bunga-kupu" style="${getCanvaStyle('page17', 'bungaKupu1')}" draggable="false" />
      <img src="${assets.bungaKupu}" alt="" class="layer layer-p17-bunga-kupu" style="${getCanvaStyle('page17', 'bungaKupu2')}" draggable="false" />

      <!-- Layer 11: Tiga Sahabat Nusantara (Sinta, Naya, Danu) Menggambar Bersama -->
      <img src="${assets.anakAnak}" alt="Sinta, Naya, dan Danu menggambar bersama di tikar" class="layer layer-p17-children" style="${getCanvaStyle('page17', 'anakAnak')}" draggable="false" />

      <!-- Layer 12: Bunga Hias Sudut Kiri & Kanan Bawah -->
      <img src="${assets.bungaKiri}" alt="" class="layer layer-p17-flower layer-p17-flower-left" style="${getCanvaStyle('page17', 'bungaKiri')}" draggable="false" />
      <img src="${assets.bungaKanan}" alt="" class="layer layer-p17-flower layer-p17-flower-right" style="${getCanvaStyle('page17', 'bungaKanan')}" draggable="false" />

      <!-- Layer 13: Teks Narasi Cerita (Gambar Canva dengan Alt Text Lengkap) -->
      <img src="${assets.teksCerita}" alt="${bodyParagraphs.join(' ')}" class="layer layer-p17-story-text" style="${getCanvaStyle('page17', 'teksCerita')}" draggable="false" />

      <!-- Layer 14: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p17" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 15: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage18(data) {
  const { assets, controls, title, bodyParagraphs = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-18-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Lembut -->
      <img src="${assets.background}" alt="" class="layer layer-p18-bg" draggable="false" />

      <!-- Layer 2: Bendera Segitiga Pastel Atas Kiri & Kanan -->
      <img src="${assets.warnaWarni}" alt="" class="layer layer-p18-banner-top layer-p18-banner-left" style="${getCanvaStyle('page18', 'warnaWarniLeft')}" draggable="false" />
      <img src="${assets.warnaWarni}" alt="" class="layer layer-p18-banner-top layer-p18-banner-right" style="${getCanvaStyle('page18', 'warnaWarniRight')}" draggable="false" />

      <!-- Layer 3: Panggung Teater Wayang Tengah -->
      <img src="${assets.teater}" alt="Panggung Pertunjukan Budaya" class="layer layer-p18-teater" style="${getCanvaStyle('page18', 'teater')}" draggable="false" />

      <!-- Layer 4: Anak Laki-laki Berdiri di Kanan Panggung (Dibalik Bukit) -->
      <img src="${assets.anakCowo}" alt="Siswa mengamati panggung" class="layer layer-p18-anak-cowo" style="${getCanvaStyle('page18', 'anakCowo')}" draggable="false" />

      <!-- Layer 5: Hamparan Jalan Setapak & Bukit Hijau -->
      <img src="${assets.jalan}" alt="" class="layer layer-p18-jalan" style="${getCanvaStyle('page18', 'jalan')}" draggable="false" />

      <!-- Layer 6: Gedung Sekolah & Untaian Bendera Panggung -->
      <img src="${assets.tiangBendera}" alt="" class="layer layer-p18-bunting" style="${getCanvaStyle('page18', 'tiangBendera')}" draggable="false" />
      <img src="${assets.sekolah}" alt="Gedung Sekolah" class="layer layer-p18-sekolah" style="${getCanvaStyle('page18', 'sekolah')}" draggable="false" />

      <!-- Layer 7: Pohon Rindang Kiri & Bebatuan -->
      <img src="${assets.pohon}" alt="Pohon Rindang" class="layer layer-p18-tree" style="${getCanvaStyle('page18', 'pohon')}" draggable="false" />
      <img src="${assets.batu}" alt="" class="layer layer-p18-batu" style="${getCanvaStyle('page18', 'batu')}" draggable="false" />

      <!-- Layer 8: Bu Guru & Teman-teman Menyimak -->
      <img src="${assets.guru}" alt="Bu Guru bercerita" class="layer layer-p18-guru" style="${getCanvaStyle('page18', 'guru')}" draggable="false" />
      <img src="${assets.anakCewe2}" alt="Siswi menyimak" class="layer layer-p18-anak-cewe" style="${getCanvaStyle('page18', 'anakCewe2')}" draggable="false" />

      <!-- Layer 9: Bunga Lily Hias di Bukit Kanan -->
      <img src="${assets.bunga}" alt="" class="layer layer-p18-bunga layer-p18-bunga-1" style="${getCanvaStyle('page18', 'bunga1')}" draggable="false" />
      <img src="${assets.bunga}" alt="" class="layer layer-p18-bunga layer-p18-bunga-2" style="${getCanvaStyle('page18', 'bunga2')}" draggable="false" />
      <img src="${assets.bunga}" alt="" class="layer layer-p18-bunga layer-p18-bunga-3" style="${getCanvaStyle('page18', 'bunga3')}" draggable="false" />

      <!-- Layer 10: Naya Menghias Panggung -->
      <img src="${assets.naya}" alt="Naya menghias papan panggung" class="layer layer-p18-naya" style="${getCanvaStyle('page18', 'naya')}" draggable="false" />

      <!-- Layer 11: Sinta & Danu di Meja Gambar -->
      <img src="${assets.danuShinta}" alt="Sinta dan Danu sedang berdiskusi dan menggambar" class="layer layer-p18-danu-shinta" style="${getCanvaStyle('page18', 'danuShinta')}" draggable="false" />

      <!-- Layer 12: Ikon Tanda Tanya (?) -->
      <img src="${assets.tandaTanya}" alt="" class="layer layer-p18-qmark layer-p18-qmark-1" style="${getCanvaStyle('page18', 'tandaTanyaDanu')}" draggable="false" />
      <img src="${assets.tandaTanya}" alt="" class="layer layer-p18-qmark layer-p18-qmark-2" style="${getCanvaStyle('page18', 'tandaTanyaCowo')}" draggable="false" />

      <!-- Layer 13: Pagar Kayu Berbunga Sepanjang Bawah -->
      <img src="${assets.pagar}" alt="" class="layer layer-p18-pagar" style="${getCanvaStyle('page18', 'pagar1')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p18-pagar" style="${getCanvaStyle('page18', 'pagar2')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p18-pagar" style="${getCanvaStyle('page18', 'pagar3')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p18-pagar" style="${getCanvaStyle('page18', 'pagar4')}" draggable="false" />

      <!-- Layer 14: Teks Narasi Cerita (Gambar Canva dengan Alt Text Lengkap) -->
      <img src="${assets.teksCerita}" alt="${bodyParagraphs.join(' ')}" class="layer layer-p18-story-text" style="${getCanvaStyle('page18', 'teksCerita')}" draggable="false" />

      <!-- Layer 15: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p18" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 16: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage19(data) {
  const { assets, controls, title, bodyParagraphs = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-19-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Pastel Cerah -->
      <img src="${assets.background}" alt="" class="layer layer-p19-bg" draggable="false" />

      <!-- Layer 2: Awan Tipis Langit Kiri Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p19-awan" style="${getCanvaStyle('page19', 'awan')}" draggable="false" />

      <!-- Layer 3: Hamparan Rumput & Semak Latar -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p19-hamparan" style="${getCanvaStyle('page19', 'hamparanRumput')}" draggable="false" />

      <!-- Layer 4: Gedung Sekolah & Bendera Kiri -->
      <img src="${assets.sekolah}" alt="Gedung Sekolah" class="layer layer-p19-sekolah" style="${getCanvaStyle('page19', 'sekolah')}" draggable="false" />

      <!-- Layer 5: Panggung Mini Budaya & Karpet Merah -->
      <img src="${assets.operaMini}" alt="Panggung pertunjukan budaya" class="layer layer-p19-opera" style="${getCanvaStyle('page19', 'operaMini')}" draggable="false" />

      <!-- Layer 6: Tiga Sahabat Bekerja Sama di Tikar Kuning -->
      <img src="${assets.tigaAnak}" alt="Naya, Sinta, dan Danu bekerja sama membuat tugas panggung" class="layer layer-p19-tiga-anak" style="${getCanvaStyle('page19', 'tigaAnak')}" draggable="false" />

      <!-- Layer 7: Dua Anak Bersorak & Kucing Oranye -->
      <img src="${assets.duaAnak}" alt="Teman-teman turut senang melihat kerja sama" class="layer layer-p19-dua-anak" style="${getCanvaStyle('page19', 'duaAnak')}" draggable="false" />
      <img src="${assets.kucing}" alt="Kucing oranye bermalas-malasan di rumput" class="layer layer-p19-kucing" style="${getCanvaStyle('page19', 'kucing')}" draggable="false" />

      <!-- Layer 8: Dedaunan & Bebatuan Bawah Kiri & Kanan -->
      <img src="${assets.daunPohonBawah}" alt="" class="layer layer-p19-daun-bawah" style="${getCanvaStyle('page19', 'daunPohonKiri')}" draggable="false" />
      <img src="${assets.daunPohonBawah}" alt="" class="layer layer-p19-daun-bawah" style="${getCanvaStyle('page19', 'daunPohonKanan')}" draggable="false" />

      <!-- Layer 9: Untaian Bendera Warna-Warni Atas -->
      <img src="${assets.warnaWarni}" alt="" class="layer layer-p19-warna-warni" style="${getCanvaStyle('page19', 'warnaWarni')}" draggable="false" />

      <!-- Layer 10: Teks Narasi Cerita (Gambar Canva) -->
      <img src="${assets.teksCerita}" alt="${bodyParagraphs.join(' ')}" class="layer layer-p19-story-text" style="${getCanvaStyle('page19', 'teksCerita')}" draggable="false" />
      <div class="sr-only">
        <h1>${title}</h1>
        ${bodyParagraphs.map((p) => `<p>${p}</p>`).join('')}
      </div>

      <!-- Layer 11: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p19" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 12: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage20(data) {
  const { assets, controls, title, bodyParagraphs = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-20-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Pastel Cerah -->
      <img src="${assets.background}" alt="" class="layer layer-p20-bg" draggable="false" />

      <!-- Layer 2: Awan Tipis Langit Kanan Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p20-awan" style="${getCanvaStyle('page20', 'awan')}" draggable="false" />

      <!-- Layer 3: Hamparan Rumput & Semak Latar -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p20-hamparan" style="${getCanvaStyle('page20', 'hamparanRumput')}" draggable="false" />

      <!-- Layer 4: Gedung Sekolah & Bendera Kiri -->
      <img src="${assets.sekolah}" alt="Gedung Sekolah" class="layer layer-p20-sekolah" style="${getCanvaStyle('page20', 'sekolah')}" draggable="false" />

      <!-- Layer 5: Kupu-kupu Kecil & Kucing di Belakang Pohon -->
      <img src="${assets.kupuKupu}" alt="" class="layer layer-p20-kupu" style="${getCanvaStyle('page20', 'kupuKupu')}" draggable="false" />
      <img src="${assets.kucing}" alt="Kucing oranye di balik pohon" class="layer layer-p20-kucing" style="${getCanvaStyle('page20', 'kucing')}" draggable="false" />

      <!-- Layer 6: Pohon Buah Kuning Rindang Kanan -->
      <img src="${assets.pohon}" alt="Pohon rindang" class="layer layer-p20-pohon" style="${getCanvaStyle('page20', 'pohon')}" draggable="false" />

      <!-- Layer 7: Bendera Hias Panggung -->
      <img src="${assets.warnaWarniOperaMini}" alt="" class="layer layer-p20-bunting" style="${getCanvaStyle('page20', 'warnaWarniOperaMini')}" draggable="false" />

      <!-- Layer 8: Panggung Mini & Penari Tradisional -->
      <img src="${assets.anak2OperaMini}" alt="Penari tradisional tampil di panggung mini" class="layer layer-p20-opera" style="${getCanvaStyle('page20', 'anak2OperaMini')}" draggable="false" />

      <!-- Layer 9: Ibu Guru, Siswa Kiri, Mading & Siswa Kanan -->
      <img src="${assets.ibuGuru}" alt="Ibu Guru bertepuk tangan bangga" class="layer layer-p20-guru" style="${getCanvaStyle('page20', 'ibuGuru')}" draggable="false" />
      <img src="${assets.anak2Kiri}" alt="Teman-teman menonton di kiri" class="layer layer-p20-anak-kiri" style="${getCanvaStyle('page20', 'anak2Kiri')}" draggable="false" />
      <img src="${assets.mading}" alt="Mading Satu Panggung Banyak Budaya bersama Sinta, Naya, dan Danu" class="layer layer-p20-mading" style="${getCanvaStyle('page20', 'mading')}" draggable="false" />
      <img src="${assets.anak2Kanan}" alt="Teman-teman menonton di kanan" class="layer layer-p20-anak-kanan" style="${getCanvaStyle('page20', 'anak2Kanan')}" draggable="false" />

      <!-- Layer 10: Rumput Bunga Aster Bawah -->
      <img src="${assets.rumputBawah}" alt="" class="layer layer-p20-rumput-bawah" style="${getCanvaStyle('page20', 'rumputBawah')}" draggable="false" />

      <!-- Layer 11: Teks Narasi Cerita (Gambar Canva) -->
      <img src="${assets.teksCerita}" alt="${bodyParagraphs.join(' ')}" class="layer layer-p20-story-text" style="${getCanvaStyle('page20', 'teksCerita')}" draggable="false" />
      <div class="sr-only">
        <h1>${title}</h1>
        ${bodyParagraphs.map((p) => `<p>${p}</p>`).join('')}
      </div>

      <!-- Layer 12: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p20" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 13: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage21(data) {
  const { assets, controls, title, bodyParagraphs = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-21-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Pastel Cerah -->
      <img src="${assets.background}" alt="" class="layer layer-p21-bg" draggable="false" />

      <!-- Layer 2: Awan Tipis Langit Kiri Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p21-awan" style="${getCanvaStyle('page21', 'awan')}" draggable="false" />

      <!-- Layer 3: Hamparan Rumput & Semak Latar -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p21-hamparan" style="${getCanvaStyle('page21', 'hamparanRumput')}" draggable="false" />

      <!-- Layer 4: Gedung Sekolah & Bendera Kiri -->
      <img src="${assets.sekolah}" alt="Gedung Sekolah" class="layer layer-p21-sekolah" style="${getCanvaStyle('page21', 'sekolah')}" draggable="false" />

      <!-- Layer 5: Pohon Buah Kuning Rindang Kanan -->
      <img src="${assets.pohon}" alt="Pohon rindang" class="layer layer-p21-pohon" style="${getCanvaStyle('page21', 'pohon')}" draggable="false" />

      <!-- Layer 6: Bendera Hias Panggung -->
      <img src="${assets.warnaWarni}" alt="" class="layer layer-p21-bunting" style="${getCanvaStyle('page21', 'warnaWarni')}" draggable="false" />

      <!-- Layer 7: Guru & Penonton di Mading Kiri -->
      <img src="${assets.mading}" alt="Guru dan siswa bertepuk tangan di depan mading" class="layer layer-p21-mading" style="${getCanvaStyle('page21', 'mading')}" draggable="false" />

      <!-- Layer 8: Pertunjukan Tari Saman & 3 Sahabat -->
      <img src="${assets.operaMini}" alt="Pertunjukan tari di panggung bersama Sinta, Naya, dan Danu" class="layer layer-p21-opera" style="${getCanvaStyle('page21', 'operaMini')}" draggable="false" />

      <!-- Layer 9: Penonton Bertepuk Tangan Kanan -->
      <img src="${assets.anak2Kanan}" alt="Siswi bertepuk tangan di kanan" class="layer layer-p21-anak-kanan" style="${getCanvaStyle('page21', 'anak2Kanan')}" draggable="false" />

      <!-- Layer 10: Rumput Bunga Aster Bawah -->
      <img src="${assets.rumputBawah}" alt="" class="layer layer-p21-rumput-bawah" style="${getCanvaStyle('page21', 'rumputBawah')}" draggable="false" />

      <!-- Layer 11: Teks Narasi Cerita (Gambar Canva) -->
      <img src="${assets.teksCerita}" alt="${bodyParagraphs.join(' ')}" class="layer layer-p21-story-text" style="${getCanvaStyle('page21', 'teksCerita')}" draggable="false" />
      <div class="sr-only">
        <h1>${title}</h1>
        ${bodyParagraphs.map((p) => `<p>${p}</p>`).join('')}
      </div>

      <!-- Layer 12: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p21" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 13: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage22(data) {
  const { assets, controls, title, subtitle, question } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-22-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title} ${subtitle || ''}">
      <!-- Layer 1: Background Langit Ungu Lembut -->
      <img src="${assets.background}" alt="" class="layer layer-p22-bg" draggable="false" />

      <!-- Layer 2: Gedung Sekolah & Bendera Kiri -->
      <img src="${assets.sekolah}" alt="Gedung Sekolah" class="layer layer-p22-sekolah" style="${getCanvaStyle('page22', 'sekolah')}" draggable="false" />

      <!-- Layer 3: Hamparan Rumput & Semak Latar -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p22-hamparan" style="${getCanvaStyle('page22', 'hamparanRumput')}" draggable="false" />

      <!-- Layer 4: Pohon Buah Kuning Rindang Kanan -->
      <img src="${assets.pohon}" alt="Pohon rindang" class="layer layer-p22-pohon" style="${getCanvaStyle('page22', 'pohon')}" draggable="false" />

      <!-- Layer 5: Kartu Template Soal & Pilihan Kuis -->
      <img src="${assets.kuisCard}" alt="${title} ${subtitle || ''} - ${question}" class="layer layer-p22-card" style="${getCanvaStyle('page22', 'kuisCard')}" draggable="false" />

      <!-- Tanda Kuis Pojok Kanan Atas -->
      <img src="${assets.tandaKuis || '/pages/page-13/tanda-kuis.png'}" alt="" class="layer layer-quiz-badge" style="${getCanvaStyle('page22', 'tandaKuis')}" draggable="false" />

      <!-- Layer 6: Tombol Interaktif Pilihan Jawaban A, B, C -->
      <div class="p22-quiz-options-container">
        <button
          type="button"
          class="p22-quiz-option-btn p22-quiz-option-btn--a"
          data-key="A"
          style="${getCanvaStyle('page22', 'optionA')}"
          aria-label="Pilihan A: Mengerjakan semua tugas sendiri"
          title="Pilih Jawaban A"
        >
          <img src="${assets.optionA}" alt="Pilihan A" class="p22-quiz-option-img" draggable="false" />
        </button>

        <button
          type="button"
          class="p22-quiz-option-btn p22-quiz-option-btn--b"
          data-key="B"
          style="${getCanvaStyle('page22', 'optionB')}"
          aria-label="Pilihan B: Membagi tugas dan saling membantu menyelesaikan panggung"
          title="Pilih Jawaban B"
        >
          <img src="${assets.optionB}" alt="Pilihan B" class="p22-quiz-option-img" draggable="false" />
        </button>

        <button
          type="button"
          class="p22-quiz-option-btn p22-quiz-option-btn--c"
          data-key="C"
          style="${getCanvaStyle('page22', 'optionC')}"
          aria-label="Pilihan C: Meninggalkan teman yang sedang kesulitan"
          title="Pilih Jawaban C"
        >
          <img src="${assets.optionC}" alt="Pilihan C" class="p22-quiz-option-img" draggable="false" />
        </button>
      </div>

      <!-- Layer 7: Rumput Bunga Aster Bawah -->
      <img src="${assets.rumputBawah}" alt="" class="layer layer-p22-rumput-bawah" style="${getCanvaStyle('page22', 'rumputBawah')}" draggable="false" />

      <!-- Layer 8: Kucing Pojok Kanan Bawah -->
      <img src="${assets.kucing}" alt="Kucing lucu" class="layer layer-p22-kucing" style="${getCanvaStyle('page22', 'kucing')}" draggable="false" />

      <!-- Layer 9: Layer Pop-up Feedback (Jawaban Benar / Salah) -->
      <div id="p22-feedback-layer" class="p22-feedback-layer" aria-live="polite"></div>

      <!-- Layer 10: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p22" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 11: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

export function renderP22FeedbackRightHTML(assets) {
  const popupImg = assets?.feedbackRight?.popupFull || '/pages/page-22/feedback/page-benar.png';
  return `
    <div class="p22-feedback-modal-view p22-feedback-modal-view--right" id="p22-feedback-right-view">
      <div class="p22-feedback-canvas">
        <img
          src="${popupImg}"
          alt="Jawaban Benar! Kamu luar biasa!"
          class="p22-feedback-bg-img"
          draggable="false"
        />

        <!-- Tombol Lanjut Cerita -->
        <button
          type="button"
          class="p22-feedback-btn p22-feedback-btn--continue"
          id="btn-p22-feedback-continue"
          aria-label="Lanjut Cerita"
          title="Lanjut Cerita"
        >
          <span>Lanjut Cerita</span>
          <svg class="p22-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
    </div>
  `;
}

export function renderP22FeedbackWrongHTML(assets) {
  const fw = assets?.feedbackWrong || {};
  const bg = fw.background || '/pages/page-22/feedback/background.png';
  const bunga = fw.bungaAtas || '/pages/page-22/feedback/bunga-atas.png';
  const hamparan = fw.hamparanRumput || '/pages/page-22/feedback/hamparan-rumput.png';
  const pohon = fw.pohon || '/pages/page-22/feedback/pohon.png';
  const rumputBawah = fw.rumputBawah || '/pages/page-22/feedback/rumput-bawah.png';
  const kucing = fw.kucing || '/pages/page-22/feedback/kucing.png';
  const hasilKuis = fw.hasilKuis || '/pages/page-22/feedback/hasil-kuis-1.png';
  const jawabanSalah = fw.jawabanSalah || '/pages/page-22/feedback/jawaban-salah.png';
  const cobaLagiYa = fw.cobaLagiYa || '/pages/page-22/feedback/coba-lagi-ya.png';

  // Komposisi layer individual dipakai karena feedback/page-salah.png identik dengan page-benar.png
  return `
    <div class="p22-feedback-modal-view p22-feedback-modal-view--wrong" id="p22-feedback-wrong-view">
      <div class="p22-feedback-canvas p22-feedback-canvas--composed">
        <img src="${bg}" alt="" class="layer layer-p22-fb-bg" draggable="false" />
        <img src="${hamparan}" alt="" class="layer layer-p22-fb-hamparan" style="${getCanvaStyle('p22Feedback', 'hamparanRumput')}" draggable="false" />
        <img src="${pohon}" alt="" class="layer layer-p22-fb-pohon" style="${getCanvaStyle('p22Feedback', 'pohon')}" draggable="false" />
        <img src="${rumputBawah}" alt="" class="layer layer-p22-fb-rumput-bawah" style="${getCanvaStyle('p22Feedback', 'rumputBawah')}" draggable="false" />
        <img src="${kucing}" alt="" class="layer layer-p22-fb-kucing" style="${getCanvaStyle('p22Feedback', 'kucing')}" draggable="false" />
        <img src="${bunga}" alt="" class="layer layer-p22-fb-bunga" style="${getCanvaStyle('p22Feedback', 'bungaTopLeft')}" draggable="false" />
        <img src="${bunga}" alt="" class="layer layer-p22-fb-bunga" style="${getCanvaStyle('p22Feedback', 'bungaTopRight')}" draggable="false" />
        <img src="${hasilKuis}" alt="Hasil Kuis" class="layer layer-p22-fb-hasil" style="${getCanvaStyle('p22Feedback', 'hasilKuis')}" draggable="false" />
        <img src="${jawabanSalah}" alt="Jawaban Salah" class="layer layer-p22-fb-pill" style="${getCanvaStyle('p22Feedback', 'statusPill')}" draggable="false" />
        <img src="${cobaLagiYa}" alt="Coba lagi, ya! Kerja sama bukan berarti bekerja sendiri-sendiri tanpa peduli pada teman. Ingat, dalam cerita mereka saling membantu dan membagi tugas." class="layer layer-p22-fb-card" style="${getCanvaStyle('p22Feedback', 'cardPesanSalah')}" draggable="false" />

        <!-- Tombol Coba Lagi -->
        <button
          type="button"
          class="p22-feedback-btn p22-feedback-btn--retry"
          id="btn-p22-feedback-retry"
          aria-label="Coba Lagi"
          title="Coba Lagi"
        >
          <svg class="p22-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="1 4 1 10 7 10"></polyline>
            <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
          </svg>
          <span>Coba Lagi</span>
        </button>
      </div>
    </div>
  `;
}

function renderPage23(data) {
  const { assets, controls, title, subtitle, question } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-23-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title} ${subtitle || ''}">
      <!-- Layer 1: Background Langit Ungu Lembut -->
      <img src="${assets.background}" alt="" class="layer layer-p23-bg" draggable="false" />

      <!-- Layer 2: Awan Tipis Langit Kiri Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p23-awan" style="${getCanvaStyle('page23', 'awan')}" draggable="false" />

      <!-- Layer 3: Gedung Sekolah & Bendera Kiri -->
      <img src="${assets.sekolah}" alt="Gedung Sekolah" class="layer layer-p23-sekolah" style="${getCanvaStyle('page23', 'sekolah')}" draggable="false" />

      <!-- Layer 4: Hamparan Rumput & Semak Latar -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p23-hamparan" style="${getCanvaStyle('page23', 'hamparanRumput')}" draggable="false" />

      <!-- Layer 5: Pohon Buah Kuning Rindang Kanan -->
      <img src="${assets.pohon}" alt="Pohon rindang" class="layer layer-p23-pohon" style="${getCanvaStyle('page23', 'pohon')}" draggable="false" />

      <!-- Layer 6: Kartu Template Soal & Pertanyaan Kuis -->
      <img src="${assets.teksKuis}" alt="${title} ${subtitle || ''} - ${question}" class="layer layer-p23-card" style="${getCanvaStyle('page23', 'teksKuis')}" draggable="false" />

      <!-- Tanda Kuis Pojok Kanan Atas -->
      <img src="${assets.tandaKuis || '/pages/page-13/tanda-kuis.png'}" alt="" class="layer layer-quiz-badge" style="${getCanvaStyle('page23', 'tandaKuis')}" draggable="false" />

      <!-- Layer 7: Tombol Interaktif Pilihan Jawaban A, B, C -->
      <div class="p23-quiz-options-container">
        <button
          type="button"
          class="p23-quiz-option-btn p23-quiz-option-btn--a"
          data-key="A"
          style="${getCanvaStyle('page23', 'optionA')}"
          aria-label="Pilihan A: Sinta membantu Rafi mengangkat tong sampah."
          title="Pilih Jawaban A"
        >
          <img src="${assets.optionA}" alt="Pilihan A" class="p23-quiz-option-img" draggable="false" />
        </button>

        <button
          type="button"
          class="p23-quiz-option-btn p23-quiz-option-btn--b"
          data-key="B"
          style="${getCanvaStyle('page23', 'optionB')}"
          aria-label="Pilihan B: Sinta hanya menonton dari kejauhan."
          title="Pilih Jawaban B"
        >
          <img src="${assets.optionB}" alt="Pilihan B" class="p23-quiz-option-img" draggable="false" />
        </button>

        <button
          type="button"
          class="p23-quiz-option-btn p23-quiz-option-btn--c"
          data-key="C"
          style="${getCanvaStyle('page23', 'optionC')}"
          aria-label="Pilihan C: Sinta menyuruh Rafi bekerja sendiri."
          title="Pilih Jawaban C"
        >
          <img src="${assets.optionC}" alt="Pilihan C" class="p23-quiz-option-img" draggable="false" />
        </button>
      </div>

      <!-- Layer 8: Rumput Bunga Aster Bawah -->
      <img src="${assets.rumputBawah}" alt="" class="layer layer-p23-rumput-bawah" style="${getCanvaStyle('page23', 'rumputBawah')}" draggable="false" />

      <!-- Layer 9: Layer Pop-up Feedback (Jawaban Benar / Salah) -->
      <div id="p23-feedback-layer" class="p23-feedback-layer" aria-live="polite"></div>

      <!-- Layer 10: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p23" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 11: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderFullFeedbackPopupHTML({ viewClass, viewId, popupImg, alt, btnClass, btnId, label, isContinue }) {
  const iconSvg = isContinue
    ? `<svg class="p23-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`
    : `<svg class="p23-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>`;

  const btnInner = isContinue ? `<span>${label}</span>${iconSvg}` : `${iconSvg}<span>${label}</span>`;

  return `
    <div class="p23-feedback-modal-view ${viewClass}" id="${viewId}">
      <div class="p23-feedback-canvas">
        <img src="${popupImg}" alt="${alt}" class="p23-feedback-bg-img" draggable="false" />
        <button type="button" class="p23-feedback-btn ${btnClass}" id="${btnId}" aria-label="${label}" title="${label}">
          ${btnInner}
        </button>
      </div>
    </div>
  `;
}

export function renderP23FeedbackRightHTML(assets) {
  return renderFullFeedbackPopupHTML({
    viewClass: 'p23-feedback-modal-view--right',
    viewId: 'p23-feedback-right-view',
    popupImg: assets?.feedbackRight?.popupFull || '/pages/page-23/feedback/page-benar.png',
    alt: 'Jawaban Benar! Kamu luar biasa! Sinta membantu Rafi mengangkat tong sampah. Itu contoh kerja sama dan gotong royong. Kerja sama berarti saling membantu.',
    btnClass: 'p23-feedback-btn--continue',
    btnId: 'btn-p23-feedback-continue',
    label: 'Lanjut Cerita',
    isContinue: true
  });
}

export function renderP23FeedbackWrongHTML(assets) {
  return renderFullFeedbackPopupHTML({
    viewClass: 'p23-feedback-modal-view--wrong',
    viewId: 'p23-feedback-wrong-view',
    popupImg: assets?.feedbackWrong?.popupFull || '/pages/page-23/feedback/page-salah.png',
    alt: 'Jawaban Belum Tepat! Coba lagi, ya! Menonton atau menyuruh teman bekerja sendiri bukan kerja sama. Ingat tradisi Bebie bekerja bersama, hasilnya lebih cepat. Pikirkan lagi cara membantu Rafi!',
    btnClass: 'p23-feedback-btn--retry',
    btnId: 'btn-p23-feedback-retry',
    label: 'Coba Lagi',
    isContinue: false
  });
}

function renderPage24(data) {
  const { assets, controls, title, subtitle } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-24-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title} ${subtitle || ''}">
      <!-- Layer 1: Background Langit Cerah, Cahaya Buku & Bukit -->
      <img src="${assets.background}" alt="" class="layer layer-p24-bg" draggable="false" />

      <!-- Layer 2: Awan Tipis Atas (Kiri & Kanan) -->
      <img src="${assets.awan}" alt="" class="layer layer-p24-awan layer-p24-awan-left" style="${getCanvaStyle('page24', 'awanLeft')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p24-awan layer-p24-awan-right" style="${getCanvaStyle('page24', 'awanRight')}" draggable="false" />

      <!-- Layer 3: Pohon Besar Kiri Belakang -->
      <img src="${assets.pohonBesar}" alt="Pohon besar" class="layer layer-p24-pohon-besar" style="${getCanvaStyle('page24', 'pohonBesar')}" draggable="false" />

      <!-- Layer 4: Jalan Setapak & Bukit Kuning -->
      <img src="${assets.jalan}" alt="" class="layer layer-p24-jalan" style="${getCanvaStyle('page24', 'jalan')}" draggable="false" />

      <!-- Layer 5: Pohon Kecil Kiri Depan -->
      <img src="${assets.pohonKecil}" alt="Pohon rindang" class="layer layer-p24-pohon-kecil" style="${getCanvaStyle('page24', 'pohonKecil')}" draggable="false" />

      <!-- Layer 6: Rumah Adat Bukit Kanan -->
      <img src="${assets.rumahKanan}" alt="Rumah tradisional di bukit" class="layer layer-p24-rumah" style="${getCanvaStyle('page24', 'rumahKanan')}" draggable="false" />

      <!-- Layer 7: Genangan Air & Daun Teratai -->
      <img src="${assets.genanganAir}" alt="Kolam kecil dengan daun teratai" class="layer layer-p24-kolam" style="${getCanvaStyle('page24', 'genanganAir')}" draggable="false" />

      <!-- Layer 8: Burung Terbang di Atas Cahaya Buku -->
      <img src="${assets.burung}" alt="Kawanan burung terbang" class="layer layer-p24-burung" style="${getCanvaStyle('page24', 'burung')}" draggable="false" />

      <!-- Layer 9: Buku Terbuka Bercahaya (Interaktif) -->
      <div class="layer-p24-book-wrapper" style="${getCanvaStyle('page24', 'buku')}">
        <img
          src="${assets.buku}"
          alt="Buku Cerita Selanjutnya"
          class="layer-p24-buku"
          id="btn-p24-buku"
          draggable="false"
        />
      </div>

      <!-- Layer 10: Semak & Dedaunan Pojok Bawah (Kiri & Kanan) -->
      <img src="${assets.daunBawah}" alt="" class="layer layer-p24-daun" style="${getCanvaStyle('page24', 'daunBawahLeft')}" draggable="false" />
      <img src="${assets.daunBawah}" alt="" class="layer layer-p24-daun" style="${getCanvaStyle('page24', 'daunBawahRight')}" draggable="false" />

      <!-- Layer 11: Judul & Subjudul Banner -->
      <img src="${assets.saatnyaLanjut}" alt="${title}" class="layer layer-p24-title" style="${getCanvaStyle('page24', 'saatnyaLanjut')}" draggable="false" />
      <img src="${assets.yukLanjut}" alt="${subtitle}" class="layer layer-p24-subtitle" style="${getCanvaStyle('page24', 'yukLanjut')}" draggable="false" />

      <!-- Layer 12: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p24" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 13: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage25(data) {
  const { assets, controls, title, characters = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-25-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Senja Pink Hangat -->
      <img src="${assets.background}" alt="" class="layer layer-p25-bg" draggable="false" />

      <!-- Layer 2: Awan Kiri & Kanan Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p25-awan layer-p25-awan-left" style="${getCanvaStyle('page25', 'awanLeft')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p25-awan layer-p25-awan-right" style="${getCanvaStyle('page25', 'awanRight')}" draggable="false" />

      <!-- Layer 3: Rumah Adat Nusantara & Pohon Latar -->
      <img src="${assets.gadang}" alt="Rumah Gadang (Sumatera Barat)" class="layer layer-p25-house layer-p25-gadang" style="${getCanvaStyle('page25', 'gadang')}" draggable="false" />
      <img src="${assets.rumahKiri}" alt="Rumah Adat Kiri" class="layer layer-p25-house layer-p25-rumah-kiri" style="${getCanvaStyle('page25', 'rumahKiri')}" draggable="false" />
      <img src="${assets.pohon}" alt="Pohon Rindang" class="layer layer-p25-pohon" style="${getCanvaStyle('page25', 'pohon')}" draggable="false" />
      <img src="${assets.honai}" alt="Rumah Honai (Papua)" class="layer layer-p25-house layer-p25-honai" style="${getCanvaStyle('page25', 'honai')}" draggable="false" />
      <img src="${assets.rumahKanan}" alt="Rumah Adat Kanan" class="layer layer-p25-house layer-p25-rumah-kanan" style="${getCanvaStyle('page25', 'rumahKanan')}" draggable="false" />

      <!-- Layer 4: Hamparan Rumput & Semak Bunga -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p25-hamparan" style="${getCanvaStyle('page25', 'hamparanRumput')}" draggable="false" />

      <!-- Layer 5: Pagar Kayu Depan Bawah (4 Segmen Merata) -->
      <img src="${assets.pagar}" alt="" class="layer layer-p25-pagar" style="${getCanvaStyle('page25', 'pagar1')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p25-pagar" style="${getCanvaStyle('page25', 'pagar2')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p25-pagar" style="${getCanvaStyle('page25', 'pagar3')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p25-pagar" style="${getCanvaStyle('page25', 'pagar4')}" draggable="false" />

      <!-- Layer 6: Empat Tokoh Sahabat Nusantara (Naya, Rafi, Sinta, Danu) -->
      <img src="${assets.charNaya}" alt="${characters[0]?.name || 'Naya'} (${characters[0]?.origin || 'Jawa Barat'})" class="layer layer-p25-char" data-char="Naya" style="${getCanvaStyle('page25', 'charNaya')}" draggable="false" />
      <img src="${assets.charRafi}" alt="${characters[1]?.name || 'Rafi'} (${characters[1]?.origin || 'Sumatera Barat'})" class="layer layer-p25-char" data-char="Rafi" style="${getCanvaStyle('page25', 'charRafi')}" draggable="false" />
      <img src="${assets.charSinta}" alt="${characters[2]?.name || 'Sinta'} (${characters[2]?.origin || 'Jawa Tengah'})" class="layer layer-p25-char" data-char="Sinta" style="${getCanvaStyle('page25', 'charSinta')}" draggable="false" />
      <img src="${assets.charDanu}" alt="${characters[3]?.name || 'Danu'} (${characters[3]?.origin || 'Papua'})" class="layer layer-p25-char" data-char="Danu" style="${getCanvaStyle('page25', 'charDanu')}" draggable="false" />

      <!-- Layer 7: Kupu-kupu Berkilau Atas -->
      <img src="${assets.kupu}" alt="" class="layer layer-p25-kupu layer-p25-kupu-left" style="${getCanvaStyle('page25', 'kupuLeft')}" draggable="false" />
      <img src="${assets.kupu}" alt="" class="layer layer-p25-kupu layer-p25-kupu-right" style="${getCanvaStyle('page25', 'kupuRight')}" draggable="false" />

      <!-- Layer 8: Judul Utama Cerita 3 -->
      <img src="${assets.warisanTitle}" alt="${title}" class="layer layer-p25-title" style="${getCanvaStyle('page25', 'warisanTitle')}" draggable="false" />
      <h1 class="sr-only">${title}</h1>

      <!-- Layer 9: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p25" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 10: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage26(data) {
  const { assets, controls, title, bodyParagraphs = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-26-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Senja Pink Hangat -->
      <img src="${assets.background}" alt="" class="layer layer-p26-bg" draggable="false" />

      <!-- Layer 2: Awan Kiri & Kanan Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p26-awan layer-p26-awan-left" style="${getCanvaStyle('page26', 'awanLeft')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p26-awan layer-p26-awan-right" style="${getCanvaStyle('page26', 'awanRight')}" draggable="false" />

      <!-- Layer 3: Hamparan Padang Rumput Hijau -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p26-hamparan" style="${getCanvaStyle('page26', 'hamparanRumput')}" draggable="false" />

      <!-- Layer 4: Rumah Adat Nusantara & Pohon Latar -->
      <img src="${assets.gadang}" alt="Rumah Gadang (Sumatera Barat)" class="layer layer-p26-house layer-p26-gadang" style="${getCanvaStyle('page26', 'gadang')}" draggable="false" />
      <img src="${assets.rumahKiri}" alt="Rumah Adat Kiri" class="layer layer-p26-house layer-p26-rumah-kiri" style="${getCanvaStyle('page26', 'rumahKiri')}" draggable="false" />
      <img src="${assets.honai}" alt="Rumah Honai (Papua)" class="layer layer-p26-house layer-p26-honai" style="${getCanvaStyle('page26', 'honai')}" draggable="false" />
      <img src="${assets.pohon}" alt="Pohon Rindang" class="layer layer-p26-pohon" style="${getCanvaStyle('page26', 'pohon')}" draggable="false" />
      <img src="${assets.rumahKanan}" alt="Rumah Adat Kanan" class="layer layer-p26-house layer-p26-rumah-kanan" style="${getCanvaStyle('page26', 'rumahKanan')}" draggable="false" />

      <!-- Layer 5: Jalan Batu Setapak Kanan -->
      <img src="${assets.jalanBatu}" alt="" class="layer layer-p26-jalan" style="${getCanvaStyle('page26', 'jalanBatu')}" draggable="false" />

      <!-- Layer 6: Pagar Kayu Kiri & Kanan -->
      <img src="${assets.pagar}" alt="" class="layer layer-p26-pagar" style="${getCanvaStyle('page26', 'pagarLeft')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p26-pagar" style="${getCanvaStyle('page26', 'pagarRight')}" draggable="false" />

      <!-- Layer 7: Tikar Kotak Kuning & Empat Sahabat Mengerjakan Tugas -->
      <img src="${assets.karpet}" alt="" class="layer layer-p26-karpet" style="${getCanvaStyle('page26', 'karpet')}" draggable="false" />
      <img src="${assets.empatAnak}" alt="Naya, Rafi, Sinta, dan Danu berdiskusi mengenai budaya dan alat musik daerah di atas tikar" class="layer layer-p26-kids" style="${getCanvaStyle('page26', 'empatAnak')}" draggable="false" />

      <!-- Layer 8: Semak Bunga Lili Kiri & Kanan Bawah -->
      <img src="${assets.bungaBawah}" alt="" class="layer layer-p26-bunga" style="${getCanvaStyle('page26', 'bungaLeft')}" draggable="false" />
      <img src="${assets.bungaBawah}" alt="" class="layer layer-p26-bunga" style="${getCanvaStyle('page26', 'bungaRight')}" draggable="false" />

      <!-- Layer 9: Teks Narasi Cerita (Gambar Canva) -->
      <img src="${assets.teksCerita}" alt="${bodyParagraphs.join(' ')}" class="layer layer-p26-story-text" style="${getCanvaStyle('page26', 'teksCerita')}" draggable="false" />
      <div class="sr-only">
        <h1>${title}</h1>
        ${bodyParagraphs.map((p) => `<p>${p}</p>`).join('')}
      </div>

      <!-- Layer 10: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p26" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 11: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage27(data) {
  const { assets, controls, title, bodyParagraphs = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-27-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Senja Pink Hangat -->
      <img src="${assets.background}" alt="" class="layer layer-p27-bg" draggable="false" />

      <!-- Layer 2: Awan Kiri & Kanan Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p27-awan layer-p27-awan-left" style="${getCanvaStyle('page27', 'awanLeft')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p27-awan layer-p27-awan-right" style="${getCanvaStyle('page27', 'awanRight')}" draggable="false" />

      <!-- Layer 3: Hamparan Padang Rumput Hijau -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p27-hamparan" style="${getCanvaStyle('page27', 'hamparanRumput')}" draggable="false" />

      <!-- Layer 4: Rumah Adat Kiri & Kanan, Pohon Kanan & Semak Bunga -->
      <img src="${assets.gadang}" alt="Rumah Gadang (Sumatera Barat)" class="layer layer-p27-house layer-p27-gadang" style="${getCanvaStyle('page27', 'gadang')}" draggable="false" />
      <img src="${assets.rumahKiri}" alt="Rumah Adat Kiri" class="layer layer-p27-house layer-p27-rumah-kiri" style="${getCanvaStyle('page27', 'rumahKiri')}" draggable="false" />
      <img src="${assets.honai}" alt="Rumah Honai (Papua)" class="layer layer-p27-house layer-p27-honai" style="${getCanvaStyle('page27', 'honai')}" draggable="false" />
      <img src="${assets.rumahKanan}" alt="Rumah Adat Kanan" class="layer layer-p27-house layer-p27-rumah-kanan" style="${getCanvaStyle('page27', 'rumahKanan')}" draggable="false" />
      <img src="${assets.pohon}" alt="Pohon Rindang" class="layer layer-p27-pohon" style="${getCanvaStyle('page27', 'pohon')}" draggable="false" />
      <img src="${assets.rumputKanan}" alt="" class="layer layer-p27-rumput-kanan" style="${getCanvaStyle('page27', 'rumputKanan')}" draggable="false" />

      <!-- Layer 5: Pagar Kayu Kiri & Kanan -->
      <img src="${assets.pagar}" alt="" class="layer layer-p27-pagar" style="${getCanvaStyle('page27', 'pagarLeft1')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p27-pagar" style="${getCanvaStyle('page27', 'pagarLeft2')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p27-pagar" style="${getCanvaStyle('page27', 'pagarRight')}" draggable="false" />

      <!-- Layer 6: Tikar Kotak Kuning & Empat Sahabat Berdiskusi -->
      <img src="${assets.karpet}" alt="" class="layer layer-p27-karpet" style="${getCanvaStyle('page27', 'karpet')}" draggable="false" />
      <img src="${assets.empatAnak}" alt="Naya, Rafi, Sinta, dan Danu berdiskusi mengenai cara menjaga warisan budaya" class="layer layer-p27-kids" style="${getCanvaStyle('page27', 'empatAnak')}" draggable="false" />

      <!-- Layer 7: Semak Bunga Lili Kiri & Kanan Bawah -->
      <img src="${assets.bunga}" alt="" class="layer layer-p27-bunga" style="${getCanvaStyle('page27', 'bungaLeft')}" draggable="false" />
      <img src="${assets.bunga}" alt="" class="layer layer-p27-bunga" style="${getCanvaStyle('page27', 'bungaRight')}" draggable="false" />

      <!-- Layer 8: Teks Narasi Cerita (Gambar Canva) -->
      <img src="${assets.teksCerita}" alt="${bodyParagraphs.join(' ')}" class="layer layer-p27-story-text" style="${getCanvaStyle('page27', 'teksCerita')}" draggable="false" />
      <div class="sr-only">
        <h1>${title}</h1>
        ${bodyParagraphs.map((p) => `<p>${p}</p>`).join('')}
      </div>

      <!-- Layer 9: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p27" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 10: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage28(data) {
  const { assets, controls, title, introText = '', question = '', options = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  const optionLayoutKeys = { A: 'optionA', B: 'optionB', C: 'optionC' };
  const optionAssets = { A: assets.optionA, B: assets.optionB, C: assets.optionC };
  const optionsHTML = options
    .map((opt) => {
      const k = opt.key;
      return `
        <button
          type="button"
          class="p28-quiz-option-btn p28-quiz-option-btn--${k.toLowerCase()}"
          data-key="${k}"
          style="${getCanvaStyle('page28', optionLayoutKeys[k])}"
          aria-label="Pilihan ${k}: ${opt.text}"
          title="Pilih Jawaban ${k}"
        >
          <img src="${optionAssets[k]}" alt="Pilihan ${k}" class="p28-quiz-option-img" draggable="false" />
        </button>
      `;
    })
    .join('');

  return `
    <article class="page-28-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Senja Pink Hangat -->
      <img src="${assets.background}" alt="" class="layer layer-p28-bg" draggable="false" />

      <!-- Layer 2: Awan Kiri & Kanan Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p28-awan layer-p28-awan-left" style="${getCanvaStyle('page28', 'awanLeft')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p28-awan layer-p28-awan-right" style="${getCanvaStyle('page28', 'awanRight')}" draggable="false" />

      <!-- Layer 3: Hamparan Padang Rumput Hijau -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p28-hamparan" style="${getCanvaStyle('page28', 'hamparanRumput')}" draggable="false" />

      <!-- Layer 4: Rumah Adat Nusantara & Pohon Latar -->
      <img src="${assets.joglo}" alt="Rumah Joglo" class="layer layer-p28-house layer-p28-joglo" style="${getCanvaStyle('page28', 'joglo')}" draggable="false" />
      <img src="${assets.gadang}" alt="Rumah Gadang" class="layer layer-p28-house layer-p28-gadang" style="${getCanvaStyle('page28', 'gadang')}" draggable="false" />
      <img src="${assets.pohon}" alt="Pohon Rindang" class="layer layer-p28-pohon" style="${getCanvaStyle('page28', 'pohon')}" draggable="false" />
      <img src="${assets.julangNgapak}" alt="Rumah Adat Julang Ngapak" class="layer layer-p28-house layer-p28-julang" style="${getCanvaStyle('page28', 'julangNgapak')}" draggable="false" />
      <img src="${assets.honai}" alt="Rumah Honai" class="layer layer-p28-house layer-p28-honai" style="${getCanvaStyle('page28', 'honai')}" draggable="false" />

      <!-- Layer 5: Pagar Kayu Kiri & Kanan -->
      <img src="${assets.pagar}" alt="" class="layer layer-p28-pagar" style="${getCanvaStyle('page28', 'pagarLeft1')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p28-pagar" style="${getCanvaStyle('page28', 'pagarLeft2')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p28-pagar" style="${getCanvaStyle('page28', 'pagarRight1')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p28-pagar" style="${getCanvaStyle('page28', 'pagarRight2')}" draggable="false" />

      <!-- Layer 6: Semak Bunga Lili Kiri & Kanan Bawah -->
      <img src="${assets.bunga}" alt="" class="layer layer-p28-bunga" style="${getCanvaStyle('page28', 'bungaLeft')}" draggable="false" />
      <img src="${assets.bunga}" alt="" class="layer layer-p28-bunga" style="${getCanvaStyle('page28', 'bungaRight')}" draggable="false" />

      <!-- Layer 7: Kartu Misi, Cerita, Pertanyaan & Template Jawaban -->
      <img src="${assets.kartuMisi}" alt="MISI" class="layer layer-p28-card layer-p28-misi" style="${getCanvaStyle('page28', 'kartuMisi')}" draggable="false" />
      <img src="${assets.kartuCerita}" alt="${introText}" class="layer layer-p28-card layer-p28-cerita" style="${getCanvaStyle('page28', 'kartuCerita')}" draggable="false" />
      <img src="${assets.kartuPertanyaan}" alt="${question}" class="layer layer-p28-card layer-p28-pertanyaan" style="${getCanvaStyle('page28', 'kartuPertanyaan')}" draggable="false" />
      <img src="${assets.templateJawaban}" alt="" class="layer layer-p28-card layer-p28-template" style="${getCanvaStyle('page28', 'templateJawaban')}" draggable="false" />

      <!-- Layer 8: Tombol Interaktif Pilihan Jawaban A, B, C -->
      <div class="p28-quiz-options-container">
        ${optionsHTML}
      </div>

      <!-- Layer 9: Layer Pop-up Feedback (Jawaban Benar / Salah) -->
      <div id="p28-feedback-layer" class="p28-feedback-layer" aria-live="polite"></div>

      <!-- Layer 10: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p28" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 11: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderP28FeedbackHTML({ isRight, assets }) {
  const fb = (isRight ? assets?.feedbackRight : assets?.feedbackWrong) || {};
  const bannerSrc = isRight ? fb.jawabanBenar : fb.jawabanSalah;
  const bannerKey = isRight ? 'jawabanBenar' : 'jawabanSalah';
  const cardSrc = isRight ? fb.misiBerhasil : fb.belumTepat;
  const cardKey = isRight ? 'misiBerhasil' : 'belumTepat';
  const btnSrc = isRight ? fb.lanjutCerita : fb.cobaLagi;
  const btnId = isRight ? 'btn-p28-feedback-continue' : 'btn-p28-feedback-retry';
  const btnMod = isRight ? 'continue' : 'retry';
  const label = isRight ? 'Lanjut Cerita' : 'Coba Lagi';
  const cardAlt = isRight
    ? 'Jawaban Benar! Misi Berhasil! Hebat! Pojok Budaya membuat budaya tetap dikenal.'
    : 'Jawaban Salah! Belum Tepat, Yuk Coba Lagi!';

  return `
    <div class="p28-feedback-modal-view p28-feedback-modal-view--${isRight ? 'right' : 'wrong'}" id="p28-feedback-${isRight ? 'right' : 'wrong'}-view">
      <div class="p28-feedback-canvas">
        <img src="${fb.background}" alt="" class="layer layer-p28-bg" draggable="false" />
        <img src="${fb.awan}" alt="" class="layer layer-p28-awan layer-p28-awan-left" style="${getCanvaStyle('p28Feedback', 'awanLeft')}" draggable="false" />
        <img src="${fb.awan}" alt="" class="layer layer-p28-awan layer-p28-awan-right" style="${getCanvaStyle('p28Feedback', 'awanRight')}" draggable="false" />
        <img src="${fb.hamparanRumput}" alt="" class="layer layer-p28-hamparan" style="${getCanvaStyle('p28Feedback', 'hamparanRumput')}" draggable="false" />

        <img src="${fb.gadang}" alt="" class="layer layer-p28-house" style="${getCanvaStyle('p28Feedback', 'gadang')}" draggable="false" />
        <img src="${fb.pohon}" alt="" class="layer layer-p28-pohon" style="${getCanvaStyle('p28Feedback', 'pohon')}" draggable="false" />
        <img src="${fb.julangNgapak}" alt="" class="layer layer-p28-house" style="${getCanvaStyle('p28Feedback', 'julangNgapak')}" draggable="false" />
        <img src="${fb.honai}" alt="" class="layer layer-p28-house" style="${getCanvaStyle('p28Feedback', 'honai')}" draggable="false" />

        <img src="${fb.pagar}" alt="" class="layer layer-p28-pagar" style="${getCanvaStyle('p28Feedback', 'pagarLeft1')}" draggable="false" />
        <img src="${fb.pagar}" alt="" class="layer layer-p28-pagar" style="${getCanvaStyle('p28Feedback', 'pagarLeft2')}" draggable="false" />
        <img src="${fb.pagar}" alt="" class="layer layer-p28-pagar" style="${getCanvaStyle('p28Feedback', 'pagarRight1')}" draggable="false" />
        <img src="${fb.pagar}" alt="" class="layer layer-p28-pagar" style="${getCanvaStyle('p28Feedback', 'pagarRight2')}" draggable="false" />

        <img src="${fb.bunga}" alt="" class="layer layer-p28-bunga" style="${getCanvaStyle('p28Feedback', 'bungaLeft')}" draggable="false" />
        <img src="${fb.bunga}" alt="" class="layer layer-p28-bunga" style="${getCanvaStyle('p28Feedback', 'bungaRight')}" draggable="false" />

        <img src="${cardSrc}" alt="${cardAlt}" class="layer layer-p28-fb-card" style="${getCanvaStyle('p28Feedback', cardKey)}" draggable="false" />
        <img src="${bannerSrc}" alt="${isRight ? 'Jawaban Benar' : 'Jawaban Salah'}" class="layer layer-p28-fb-banner" style="${getCanvaStyle('p28Feedback', bannerKey)}" draggable="false" />

        <button
          type="button"
          class="p28-feedback-btn p28-feedback-btn--${btnMod}"
          id="${btnId}"
          style="${getCanvaStyle('p28Feedback', 'actionBtn')}"
          aria-label="${label}"
          title="${label}"
        >
          <img src="${btnSrc}" alt="${label}" class="p28-feedback-btn-img" draggable="false" />
        </button>
      </div>
    </div>
  `;
}

export function renderP28FeedbackRightHTML(assets) {
  return renderP28FeedbackHTML({ isRight: true, assets });
}

export function renderP28FeedbackWrongHTML(assets) {
  return renderP28FeedbackHTML({ isRight: false, assets });
}

function renderPage29(data) {
  const { assets, controls, title, bodyParagraphs = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-29-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Senja Pink Hangat -->
      <img src="${assets.background}" alt="" class="layer layer-p29-bg" draggable="false" />

      <!-- Layer 2: Awan Kiri & Kanan Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p29-awan layer-p29-awan-left" style="${getCanvaStyle('page29', 'awanLeft')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p29-awan layer-p29-awan-right" style="${getCanvaStyle('page29', 'awanRight')}" draggable="false" />

      <!-- Layer 3: Hamparan Padang Rumput Hijau -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p29-hamparan" style="${getCanvaStyle('page29', 'hamparanRumput')}" draggable="false" />

      <!-- Layer 4: Rumah Adat, Sekolah & Pohon Latar -->
      <img src="${assets.gadang}" alt="Rumah Gadang" class="layer layer-p29-house layer-p29-gadang" style="${getCanvaStyle('page29', 'gadang')}" draggable="false" />
      <img src="${assets.sekolah}" alt="Gedung Sekolah" class="layer layer-p29-sekolah" style="${getCanvaStyle('page29', 'sekolah')}" draggable="false" />
      <img src="${assets.pohon}" alt="Pohon Rindang" class="layer layer-p29-pohon" style="${getCanvaStyle('page29', 'pohon')}" draggable="false" />

      <!-- Layer 5: Pagar Kayu Kiri & Rumah Julang Ngapak -->
      <img src="${assets.pagar}" alt="" class="layer layer-p29-pagar" style="${getCanvaStyle('page29', 'pagarLeft1')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p29-pagar" style="${getCanvaStyle('page29', 'pagarLeft2')}" draggable="false" />
      <img src="${assets.julangNgapak}" alt="Rumah Julang Ngapak" class="layer layer-p29-house layer-p29-julang" style="${getCanvaStyle('page29', 'julangNgapak')}" draggable="false" />

      <!-- Layer 7: Teman Sekolah di Latar Tengah -->
      <img src="${assets.siswiSd}" alt="Siswi SD membawa gambar" class="layer layer-p29-kid-bg" style="${getCanvaStyle('page29', 'siswiSd')}" draggable="false" />
      <img src="${assets.anakSd}" alt="Siswa SD membawa gambar" class="layer layer-p29-kid-bg" style="${getCanvaStyle('page29', 'anakSd')}" draggable="false" />

      <!-- Layer 8: 3 Teman Kiri & Papan Mading Pojok Budaya -->
      <img src="${assets.tigaOrangKiri}" alt="Tiga sahabat berbusana adat membantu menghias Pojok Budaya" class="layer layer-p29-kids-left" style="${getCanvaStyle('page29', 'tigaOrangKiri')}" draggable="false" />
      <img src="${assets.mading}" alt="Naya, Rafi, Sinta, dan Danu memajang gambar rumah adat, pakaian adat, makanan, dan alat musik di papan Pojok Budaya" class="layer layer-p29-mading" style="${getCanvaStyle('page29', 'mading')}" draggable="false" />

      <!-- Layer 9: Semak Bunga Lili Kiri & Kanan Bawah -->
      <img src="${assets.bunga}" alt="" class="layer layer-p29-bunga" style="${getCanvaStyle('page29', 'bungaLeft')}" draggable="false" />
      <img src="${assets.bunga}" alt="" class="layer layer-p29-bunga" style="${getCanvaStyle('page29', 'bungaRight')}" draggable="false" />

      <!-- Layer 10: Teks Narasi Cerita (Gambar Canva) -->
      <img src="${assets.teksCerita}" alt="${bodyParagraphs.join(' ')}" class="layer layer-p29-story-text" style="${getCanvaStyle('page29', 'teksCerita')}" draggable="false" />
      <div class="sr-only">
        <h1>${title}</h1>
        ${bodyParagraphs.map((p) => `<p>${p}</p>`).join('')}
      </div>

      <!-- Layer 11: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p29" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 12: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage30(data) {
  const { assets, controls, title, bodyParagraphs = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-30-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Senja Pink Hangat -->
      <img src="${assets.background}" alt="" class="layer layer-p30-bg" draggable="false" />

      <!-- Layer 2: Awan Kiri & Kanan Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p30-awan layer-p30-awan-left" style="${getCanvaStyle('page30', 'awanLeft')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p30-awan layer-p30-awan-right" style="${getCanvaStyle('page30', 'awanRight')}" draggable="false" />

      <!-- Layer 3: Hamparan Padang Rumput Hijau -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p30-hamparan" style="${getCanvaStyle('page30', 'hamparanRumput')}" draggable="false" />

      <!-- Layer 4: Pohon Kanan, Rumah Adat Kanan & Sekolah Kiri -->
      <img src="${assets.pohon}" alt="Pohon Rindang Kanan" class="layer layer-p30-pohon" style="${getCanvaStyle('page30', 'pohonRight')}" draggable="false" />
      <img src="${assets.joglo}" alt="Rumah Joglo" class="layer layer-p30-house layer-p30-joglo" style="${getCanvaStyle('page30', 'joglo')}" draggable="false" />
      <img src="${assets.sekolah}" alt="Gedung Sekolah" class="layer layer-p30-sekolah" style="${getCanvaStyle('page30', 'sekolah')}" draggable="false" />
      <img src="${assets.honai}" alt="Rumah Honai" class="layer layer-p30-house layer-p30-honai" style="${getCanvaStyle('page30', 'honai')}" draggable="false" />
      <img src="${assets.julangNgapak}" alt="Rumah Julang Ngapak" class="layer layer-p30-house layer-p30-julang" style="${getCanvaStyle('page30', 'julangNgapak')}" draggable="false" />

      <!-- Layer 5: Rumput & Bunga Latar Tengah + Pagar Kayu Kiri -->
      <img src="${assets.rumput}" alt="" class="layer layer-p30-rumput" style="${getCanvaStyle('page30', 'rumputMid')}" draggable="false" />
      <img src="${assets.bunga}" alt="" class="layer layer-p30-bunga" style="${getCanvaStyle('page30', 'bungaMid')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p30-pagar" style="${getCanvaStyle('page30', 'pagarLeft1')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p30-pagar" style="${getCanvaStyle('page30', 'pagarLeft2')}" draggable="false" />

      <!-- Layer 6: Pohon Rindang Kiri (depan pagar kiri) -->
      <img src="${assets.pohon}" alt="Pohon Rindang Kiri" class="layer layer-p30-pohon" style="${getCanvaStyle('page30', 'pohonLeft')}" draggable="false" />

      <!-- Layer 7: Bendera Merah Putih Kecil Membentang -->
      <img src="${assets.benderaKecil}" alt="" class="layer layer-p30-bendera" style="${getCanvaStyle('page30', 'bendera1')}" draggable="false" />
      <img src="${assets.benderaKecil}" alt="" class="layer layer-p30-bendera" style="${getCanvaStyle('page30', 'bendera2')}" draggable="false" />
      <img src="${assets.benderaKecil}" alt="" class="layer layer-p30-bendera" style="${getCanvaStyle('page30', 'bendera3')}" draggable="false" />
      <img src="${assets.benderaKecil}" alt="" class="layer layer-p30-bendera" style="${getCanvaStyle('page30', 'bendera4')}" draggable="false" />

      <!-- Layer 8: Papan Pojok Budaya Indonesia & 4 Sahabat Nusantara -->
      <img src="${assets.pojokBudaya}" alt="Naya, Rafi, Sinta, dan Danu mempresentasikan papan Pojok Budaya Indonesia" class="layer layer-p30-pojok-budaya" style="${getCanvaStyle('page30', 'pojokBudaya')}" draggable="false" />

      <!-- Layer 9: Teman-teman Berkumpul dengan Antusias (Kiri & Kanan) -->
      <img src="${assets.siswaSdTas}" alt="Siswa SD bertas biru menyimak Pojok Budaya" class="layer layer-p30-student" style="${getCanvaStyle('page30', 'siswaSdTas')}" draggable="false" />
      <img src="${assets.siswiSdHijab}" alt="Siswi SD berhijab menyimak Pojok Budaya" class="layer layer-p30-student" style="${getCanvaStyle('page30', 'siswiSdHijab')}" draggable="false" />
      <img src="${assets.siswaSdKebaya}" alt="Siswa berbusana adat Jawa menunjuk papan budaya" class="layer layer-p30-student" style="${getCanvaStyle('page30', 'siswaSdKebaya')}" draggable="false" />
      <img src="${assets.siswiSdTas}" alt="Siswi SD bertas cokelat mengagumi Pojok Budaya" class="layer layer-p30-student" style="${getCanvaStyle('page30', 'siswiSdTas')}" draggable="false" />
      <img src="${assets.siswiSdKebaya}" alt="Siswi berkebaya mencatat informasi Pojok Budaya" class="layer layer-p30-student" style="${getCanvaStyle('page30', 'siswiSdKebaya')}" draggable="false" />
      <img src="${assets.siswiSdBuku}" alt="Siswi SD memeluk buku melihat Pojok Budaya" class="layer layer-p30-student" style="${getCanvaStyle('page30', 'siswiSdBuku')}" draggable="false" />

      <!-- Layer 10: Semak Bunga Lili Kiri & Kanan Bawah -->
      <img src="${assets.bunga}" alt="" class="layer layer-p30-bunga" style="${getCanvaStyle('page30', 'bungaLeft')}" draggable="false" />
      <img src="${assets.bunga}" alt="" class="layer layer-p30-bunga" style="${getCanvaStyle('page30', 'bungaRight')}" draggable="false" />

      <!-- Layer 11: Teks Narasi Cerita (Gambar Canva) -->
      <img src="${assets.teksCerita}" alt="${bodyParagraphs.join(' ')}" class="layer layer-p30-story-text" style="${getCanvaStyle('page30', 'teksCerita')}" draggable="false" />
      <div class="sr-only">
        <h1>${title}</h1>
        ${bodyParagraphs.map((p) => `<p>${p}</p>`).join('')}
      </div>

      <!-- Layer 12: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p30" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 13: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage31(data) {
  const { assets, controls, title, bodyParagraphs = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-31-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Senja Pink Hangat -->
      <img src="${assets.background}" alt="" class="layer layer-p31-bg" draggable="false" />

      <!-- Layer 2: Awan Kiri & Kanan Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p31-awan layer-p31-awan-left" style="${getCanvaStyle('page31', 'awanLeft')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p31-awan layer-p31-awan-right" style="${getCanvaStyle('page31', 'awanRight')}" draggable="false" />

      <!-- Layer 3: Hamparan Padang Rumput Hijau -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p31-hamparan" style="${getCanvaStyle('page31', 'hamparanRumput')}" draggable="false" />

      <!-- Layer 4: Sekolah Kiri & Rumah Adat Kanan -->
      <img src="${assets.sekolah}" alt="Gedung Sekolah" class="layer layer-p31-sekolah" style="${getCanvaStyle('page31', 'sekolah')}" draggable="false" />
      <img src="${assets.joglo}" alt="Rumah Joglo" class="layer layer-p31-house layer-p31-joglo" style="${getCanvaStyle('page31', 'joglo')}" draggable="false" />
      <img src="${assets.honai}" alt="Rumah Honai" class="layer layer-p31-house layer-p31-honai" style="${getCanvaStyle('page31', 'honai')}" draggable="false" />
      <img src="${assets.gadang}" alt="Rumah Gadang" class="layer layer-p31-house layer-p31-gadang" style="${getCanvaStyle('page31', 'gadang')}" draggable="false" />

      <!-- Layer 5: Pohon Rindang Kiri & Kanan -->
      <img src="${assets.pohon}" alt="Pohon Rindang Kiri" class="layer layer-p31-pohon" style="${getCanvaStyle('page31', 'pohonLeft')}" draggable="false" />
      <img src="${assets.pohon}" alt="Pohon Rindang Kanan" class="layer layer-p31-pohon" style="${getCanvaStyle('page31', 'pohonRight')}" draggable="false" />

      <!-- Layer 6: Bunga & Rumput Latar Tengah/Kanan -->
      <img src="${assets.bunga}" alt="" class="layer layer-p31-bunga" style="${getCanvaStyle('page31', 'bungaMid')}" draggable="false" />
      <img src="${assets.rumput}" alt="" class="layer layer-p31-rumput" style="${getCanvaStyle('page31', 'rumputMid')}" draggable="false" />
      <img src="${assets.rumput}" alt="" class="layer layer-p31-rumput" style="${getCanvaStyle('page31', 'rumputRight')}" draggable="false" />

      <!-- Layer 7: Bendera Merah Putih Kecil Membentang -->
      <img src="${assets.benderaKecil}" alt="" class="layer layer-p31-bendera" style="${getCanvaStyle('page31', 'bendera1')}" draggable="false" />
      <img src="${assets.benderaKecil}" alt="" class="layer layer-p31-bendera" style="${getCanvaStyle('page31', 'bendera2')}" draggable="false" />
      <img src="${assets.benderaKecil}" alt="" class="layer layer-p31-bendera" style="${getCanvaStyle('page31', 'bendera3')}" draggable="false" />

      <!-- Layer 8: Anak-anak Menari & Bermusik di Latar Kiri + Penunjuk Arah -->
      <img src="${assets.orangRamaiKiri}" alt="Anak-anak merayakan budaya Nusantara dengan musik dan tarian tradisional" class="layer layer-p31-crowd-left" style="${getCanvaStyle('page31', 'orangRamaiKiri')}" draggable="false" />
      <img src="${assets.penunjukArah}" alt="Papan penunjuk arah Ruang Kelas dan Pojok Budaya" class="layer layer-p31-signpost" style="${getCanvaStyle('page31', 'penunjukArah')}" draggable="false" />

      <!-- Layer 9: Pagar Kayu Kiri -->
      <img src="${assets.pagar}" alt="" class="layer layer-p31-pagar" style="${getCanvaStyle('page31', 'pagarLeft1')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p31-pagar" style="${getCanvaStyle('page31', 'pagarLeft2')}" draggable="false" />

      <!-- Layer 10: Keramaian Guru, Teman-teman & 4 Sahabat di Pojok Budaya -->
      <img src="${assets.orangRamai}" alt="Guru-guru, teman-teman, serta Naya, Rafi, Sinta, dan Danu tersenyum bangga di depan Pojok Budaya Indonesia" class="layer layer-p31-crowd-main" style="${getCanvaStyle('page31', 'orangRamai')}" draggable="false" />

      <!-- Layer 11: Pagar Kayu Bawah Kanan -->
      <img src="${assets.pagar}" alt="" class="layer layer-p31-pagar" style="${getCanvaStyle('page31', 'pagarRight1')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p31-pagar" style="${getCanvaStyle('page31', 'pagarRight2')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p31-pagar" style="${getCanvaStyle('page31', 'pagarRight3')}" draggable="false" />

      <!-- Layer 12: Semak Bunga Lili Kiri & Kanan Bawah -->
      <img src="${assets.bunga}" alt="" class="layer layer-p31-bunga" style="${getCanvaStyle('page31', 'bungaLeft')}" draggable="false" />
      <img src="${assets.bunga}" alt="" class="layer layer-p31-bunga" style="${getCanvaStyle('page31', 'bungaRight')}" draggable="false" />

      <!-- Layer 13: Teks Narasi Cerita (Gambar Canva) -->
      <img src="${assets.teksCerita}" alt="${bodyParagraphs.join(' ')}" class="layer layer-p31-story-text" style="${getCanvaStyle('page31', 'teksCerita')}" draggable="false" />
      <div class="sr-only">
        <h1>${title}</h1>
        ${bodyParagraphs.map((p) => `<p>${p}</p>`).join('')}
      </div>

      <!-- Layer 14: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p31" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 15: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage32(data) {
  const { assets, controls, title, subtitle, question } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-32-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title} ${subtitle || ''}">
      <!-- Layer 1: Background Langit Senja Pink Hangat -->
      <img src="${assets.background}" alt="" class="layer layer-p32-bg" draggable="false" />

      <!-- Layer 2: Awan Kiri & Kanan Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p32-awan layer-p32-awan-left" style="${getCanvaStyle('page32', 'awanLeft')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p32-awan layer-p32-awan-right" style="${getCanvaStyle('page32', 'awanRight')}" draggable="false" />

      <!-- Layer 3: Hamparan Padang Rumput Hijau -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p32-hamparan" style="${getCanvaStyle('page32', 'hamparanRumput')}" draggable="false" />

      <!-- Layer 4: Sekolah, Pohon & Rumah Adat Latar -->
      <img src="${assets.sekolah}" alt="Gedung Sekolah" class="layer layer-p32-sekolah" style="${getCanvaStyle('page32', 'sekolah')}" draggable="false" />
      <img src="${assets.pohon}" alt="Pohon Rindang Kanan" class="layer layer-p32-pohon" style="${getCanvaStyle('page32', 'pohonRight')}" draggable="false" />
      <img src="${assets.honai}" alt="Rumah Honai" class="layer layer-p32-house" style="${getCanvaStyle('page32', 'honai')}" draggable="false" />
      <img src="${assets.pohon}" alt="Pohon Rindang Kiri" class="layer layer-p32-pohon" style="${getCanvaStyle('page32', 'pohonLeft')}" draggable="false" />
      <img src="${assets.julangNgapak}" alt="Rumah Julang Ngapak" class="layer layer-p32-house" style="${getCanvaStyle('page32', 'julangNgapak')}" draggable="false" />
      <img src="${assets.rumput}" alt="" class="layer layer-p32-rumput" style="${getCanvaStyle('page32', 'rumputRight')}" draggable="false" />

      <!-- Layer 5: Banner KUIS CERITA 3 SOAL 1 & Tanda Kuis -->
      <img src="${assets.kartuKuis}" alt="${title} ${subtitle || ''}" class="layer layer-p32-banner" style="${getCanvaStyle('page32', 'kartuKuis')}" draggable="false" />
      <img src="${assets.tandaKuis || '/pages/page-13/tanda-kuis.png'}" alt="" class="layer layer-quiz-badge" style="${getCanvaStyle('page32', 'tandaKuis')}" draggable="false" />

      <!-- Layer 6: Kartu Pertanyaan Putih + Ilustrasi Kucing -->
      <img src="${assets.kartuPertanyaan}" alt="${question}" class="layer layer-p32-card" style="${getCanvaStyle('page32', 'kartuPertanyaan')}" draggable="false" />

      <!-- Layer 7: Tombol Interaktif Pilihan Jawaban A, B, C -->
      <div class="p32-quiz-options-container">
        <button
          type="button"
          class="p32-quiz-option-btn p32-quiz-option-btn--a"
          data-key="A"
          style="${getCanvaStyle('page32', 'optionA')}"
          aria-label="Pilihan A: Mengenal, mempelajari, dan memperkenalkan budaya."
          title="Pilih Jawaban A"
        >
          <img src="${assets.optionA}" alt="Pilihan A" class="p32-quiz-option-img" draggable="false" />
        </button>

        <button
          type="button"
          class="p32-quiz-option-btn p32-quiz-option-btn--b"
          data-key="B"
          style="${getCanvaStyle('page32', 'optionB')}"
          aria-label="Pilihan B: Membiarkan budaya daerah tidak dikenal."
          title="Pilih Jawaban B"
        >
          <img src="${assets.optionB}" alt="Pilihan B" class="p32-quiz-option-img" draggable="false" />
        </button>

        <button
          type="button"
          class="p32-quiz-option-btn p32-quiz-option-btn--c"
          data-key="C"
          style="${getCanvaStyle('page32', 'optionC')}"
          aria-label="Pilihan C: Menganggap budaya daerah lain tidak penting."
          title="Pilih Jawaban C"
        >
          <img src="${assets.optionC}" alt="Pilihan C" class="p32-quiz-option-img" draggable="false" />
        </button>
      </div>

      <!-- Layer 8: Pagar Kayu & Batu Kiri & Kanan Bawah -->
      <img src="${assets.pagar}" alt="" class="layer layer-p32-pagar" style="${getCanvaStyle('page32', 'pagarLeft')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p32-pagar" style="${getCanvaStyle('page32', 'pagarRight')}" draggable="false" />

      <!-- Layer 9: Layer Pop-up Feedback (Jawaban Benar / Salah) -->
      <div id="p32-feedback-layer" class="p32-feedback-layer" aria-live="polite"></div>

      <!-- Layer 10: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p32" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 11: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderP32FeedbackHTML({ isRight, assets }) {
  const fb = isRight ? (assets?.feedbackRight || {}) : (assets?.feedbackWrong || {});
  const bg = fb.background || '/pages/page-32/feedback/background.png';
  const awan = fb.awan || '/pages/page-32/feedback/awan.png';
  const hamparan = fb.hamparanRumput || '/pages/page-32/feedback/hamparan-rumput.png';
  const sekolah = fb.sekolah || '/pages/page-32/feedback/sekolah.png';
  const pohon = fb.pohon || '/pages/page-32/feedback/pohon.png';
  const honai = fb.honai || '/pages/page-32/feedback/honai.png';
  const julang = fb.julangNgapak || '/pages/page-32/feedback/julang-ngapak.png';
  const rumput = fb.rumput || '/pages/page-32/feedback/rumput.png';
  const kartuKuis = fb.kartuKuis || '/pages/page-32/feedback/kartu-kuis.png';

  const statusImg = isRight
    ? (fb.jawabanBenar || '/pages/page-32/feedback/jawaban-benar.png')
    : (fb.jawabanSalah || '/pages/page-32/feedback/jawaban-salah.png');
  const cardImg = isRight
    ? (fb.kamuLuarBiasa || '/pages/page-32/feedback/kamu-luar-biasa.png')
    : (fb.cobaLagi || '/pages/page-32/feedback/coba-lagi.png');

  const statusAlt = isRight ? 'Jawaban Benar' : 'Jawaban Salah';
  const cardAlt = isRight
    ? 'Kamu Luar Biasa! Naya, Rafi, dan Danu peduli. Mereka membuat Pojok Budaya dan mengenalkan budaya kepada teman.'
    : 'Coba lagi, ya! Coba ingat kembali tujuan Pojok Budaya. Mereka membuatnya agar teman-teman dapat mengenal dan menghargai budaya Indonesia.';

  const viewClass = isRight ? 'p32-feedback-modal-view--right' : 'p32-feedback-modal-view--wrong';
  const viewId = isRight ? 'p32-feedback-right-view' : 'p32-feedback-wrong-view';
  const btnClass = isRight ? 'p32-feedback-btn--continue' : 'p32-feedback-btn--retry';
  const btnId = isRight ? 'btn-p32-feedback-continue' : 'btn-p32-feedback-retry';
  const label = isRight ? 'Lanjut Cerita' : 'Coba Lagi';

  const iconSvg = isRight
    ? `<svg class="p32-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`
    : `<svg class="p32-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>`;
  const btnInner = isRight ? `<span>${label}</span>${iconSvg}` : `${iconSvg}<span>${label}</span>`;

  return `
    <div class="p32-feedback-modal-view ${viewClass}" id="${viewId}">
      <div class="p32-feedback-canvas">
        <img src="${bg}" alt="" class="layer layer-p32-bg" draggable="false" />
        <img src="${awan}" alt="" class="layer layer-p32-awan layer-p32-awan-left" style="${getCanvaStyle('p32Feedback', 'awanLeft')}" draggable="false" />
        <img src="${awan}" alt="" class="layer layer-p32-awan layer-p32-awan-right" style="${getCanvaStyle('p32Feedback', 'awanRight')}" draggable="false" />
        <img src="${hamparan}" alt="" class="layer layer-p32-hamparan" style="${getCanvaStyle('p32Feedback', 'hamparanRumput')}" draggable="false" />
        <img src="${sekolah}" alt="" class="layer layer-p32-sekolah" style="${getCanvaStyle('p32Feedback', 'sekolah')}" draggable="false" />
        <img src="${pohon}" alt="" class="layer layer-p32-pohon" style="${getCanvaStyle('p32Feedback', 'pohonRight')}" draggable="false" />
        <img src="${honai}" alt="" class="layer layer-p32-house" style="${getCanvaStyle('p32Feedback', 'honai')}" draggable="false" />
        <img src="${pohon}" alt="" class="layer layer-p32-pohon" style="${getCanvaStyle('p32Feedback', 'pohonLeft')}" draggable="false" />
        <img src="${julang}" alt="" class="layer layer-p32-house" style="${getCanvaStyle('p32Feedback', 'julangNgapak')}" draggable="false" />
        <img src="${rumput}" alt="" class="layer layer-p32-rumput" style="${getCanvaStyle('p32Feedback', 'rumputRight')}" draggable="false" />
        <img src="${kartuKuis}" alt="Hasil Kuis 1" class="layer layer-p32-banner" style="${getCanvaStyle('p32Feedback', 'kartuKuis')}" draggable="false" />
        <img src="${statusImg}" alt="${statusAlt}" class="layer layer-p32-fb-pill" style="${getCanvaStyle('p32Feedback', 'statusPill')}" draggable="false" />
        <img src="${cardImg}" alt="${cardAlt}" class="layer layer-p32-fb-card" style="${getCanvaStyle('p32Feedback', 'cardPesan')}" draggable="false" />

        <button
          type="button"
          class="p32-feedback-btn ${btnClass}"
          id="${btnId}"
          aria-label="${label}"
          title="${label}"
        >
          ${btnInner}
        </button>
      </div>
    </div>
  `;
}

export function renderP32FeedbackRightHTML(assets) {
  return renderP32FeedbackHTML({ isRight: true, assets });
}

export function renderP32FeedbackWrongHTML(assets) {
  return renderP32FeedbackHTML({ isRight: false, assets });
}

function renderPage33(data) {
  const { assets, controls, title, subtitle, question } = data;
  const controlsHTML = renderControlsHTML(controls);

  return `
    <article class="page-33-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title} ${subtitle || ''}">
      <!-- Layer 1: Background Langit Senja Pink Hangat -->
      <img src="${assets.background}" alt="" class="layer layer-p33-bg" draggable="false" />

      <!-- Layer 2: Awan Kiri & Kanan Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p33-awan layer-p33-awan-left" style="${getCanvaStyle('page33', 'awanLeft')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p33-awan layer-p33-awan-right" style="${getCanvaStyle('page33', 'awanRight')}" draggable="false" />

      <!-- Layer 3: Hamparan Padang Rumput Hijau -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p33-hamparan" style="${getCanvaStyle('page33', 'hamparanRumput')}" draggable="false" />

      <!-- Layer 4: Sekolah, Pohon, Rumah Adat, Jalan Batu & Papan Kayu Latar -->
      <img src="${assets.sekolah}" alt="Gedung Sekolah" class="layer layer-p33-sekolah" style="${getCanvaStyle('page33', 'sekolah')}" draggable="false" />
      <img src="${assets.pohon}" alt="Pohon Rindang Kanan" class="layer layer-p33-pohon" style="${getCanvaStyle('page33', 'pohonRight')}" draggable="false" />
      <img src="${assets.honai}" alt="Rumah Honai" class="layer layer-p33-house" style="${getCanvaStyle('page33', 'honai')}" draggable="false" />
      <img src="${assets.pohon}" alt="Pohon Rindang Kiri" class="layer layer-p33-pohon" style="${getCanvaStyle('page33', 'pohonLeft')}" draggable="false" />
      <img src="${assets.julangNgapak}" alt="Rumah Julang Ngapak" class="layer layer-p33-house" style="${getCanvaStyle('page33', 'julangNgapak')}" draggable="false" />
      <img src="${assets.rumput}" alt="" class="layer layer-p33-rumput" style="${getCanvaStyle('page33', 'rumputRight')}" draggable="false" />
      <img src="${assets.jalanBatu}" alt="" class="layer layer-p33-jalan" style="${getCanvaStyle('page33', 'jalanBatu')}" draggable="false" />
      <img src="${assets.sing}" alt="" class="layer layer-p33-sign" style="${getCanvaStyle('page33', 'sing')}" draggable="false" />

      <!-- Layer 5: Banner KUIS CERITA 3 SOAL 2 & Tanda Kuis -->
      <img src="${assets.kartuKuis}" alt="${title} ${subtitle || ''}" class="layer layer-p33-banner" style="${getCanvaStyle('page33', 'kartuKuis')}" draggable="false" />
      <img src="${assets.tandaKuis || '/pages/page-13/tanda-kuis.png'}" alt="" class="layer layer-quiz-badge" style="${getCanvaStyle('page33', 'tandaKuis')}" draggable="false" />

      <!-- Layer 6: Kartu Pertanyaan Putih + Ilustrasi Kucing -->
      <img src="${assets.kartuPertanyaan}" alt="${question}" class="layer layer-p33-card" style="${getCanvaStyle('page33', 'kartuPertanyaan')}" draggable="false" />

      <!-- Layer 7: Tombol Interaktif Pilihan Jawaban A, B, C -->
      <div class="p33-quiz-options-container">
        <button
          type="button"
          class="p33-quiz-option-btn p33-quiz-option-btn--a"
          data-key="A"
          style="${getCanvaStyle('page33', 'optionA')}"
          aria-label="Pilihan A: Danu membiarkan buku itu tetap berdebu."
          title="Pilih Jawaban A"
        >
          <img src="${assets.optionA}" alt="Pilihan A" class="p33-quiz-option-img" draggable="false" />
        </button>

        <button
          type="button"
          class="p33-quiz-option-btn p33-quiz-option-btn--b"
          data-key="B"
          style="${getCanvaStyle('page33', 'optionB')}"
          aria-label="Pilihan B: Danu menyimpan buku itu di gudang."
          title="Pilih Jawaban B"
        >
          <img src="${assets.optionB}" alt="Pilihan B" class="p33-quiz-option-img" draggable="false" />
        </button>

        <button
          type="button"
          class="p33-quiz-option-btn p33-quiz-option-btn--c"
          data-key="C"
          style="${getCanvaStyle('page33', 'optionC')}"
          aria-label="Pilihan C: Danu membersihkan buku itu, lalu membacakannya kepada teman."
          title="Pilih Jawaban C"
        >
          <img src="${assets.optionC}" alt="Pilihan C" class="p33-quiz-option-img" draggable="false" />
        </button>
      </div>

      <!-- Layer 8: Pagar Kayu & Batu Kiri & Kanan Bawah -->
      <img src="${assets.pagar}" alt="" class="layer layer-p33-pagar" style="${getCanvaStyle('page33', 'pagarLeft')}" draggable="false" />
      <img src="${assets.pagar}" alt="" class="layer layer-p33-pagar" style="${getCanvaStyle('page33', 'pagarRight')}" draggable="false" />

      <!-- Layer 9: Layer Pop-up Feedback (Jawaban Benar / Salah) -->
      <div id="p33-feedback-layer" class="p33-feedback-layer" aria-live="polite"></div>

      <!-- Layer 10: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p33" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 11: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderP33FeedbackHTML({ isRight, assets }) {
  const fb = isRight ? (assets?.feedbackRight || {}) : (assets?.feedbackWrong || {});
  const bg = fb.background || '/pages/page-33/feedback/background.png';
  const awan = fb.awan || '/pages/page-33/feedback/awan.png';
  const hamparan = fb.hamparanRumput || '/pages/page-33/feedback/hamparan-rumput.png';
  const sekolah = fb.sekolah || '/pages/page-33/feedback/sekolah.png';
  const pohon = fb.pohon || '/pages/page-33/feedback/pohon.png';
  const honai = fb.honai || '/pages/page-33/feedback/honai.png';
  const julang = fb.julangNgapak || '/pages/page-33/feedback/julang-ngapak.png';
  const rumput = fb.rumput || '/pages/page-33/feedback/rumput.png';
  const jalanBatu = fb.jalanBatu || '/pages/page-33/feedback/jalan-batu.png';
  const sing = fb.sing || '/pages/page-33/feedback/sing.png';
  const pagar = fb.pagar || '/pages/page-33/feedback/pagar.png';
  const kartuKuis = fb.kartuKuis || '/pages/page-33/feedback/kartu-kuis.png';

  const statusImg = isRight
    ? (fb.jawabanBenar || '/pages/page-33/feedback/jawaban-benar.png')
    : (fb.jawabanSalah || '/pages/page-33/feedback/jawaban-salah.png');
  const statusKey = isRight ? 'statusPillRight' : 'statusPillWrong';
  const cardImg = isRight
    ? (fb.kamuLuarBiasa || '/pages/page-33/feedback/kamu-luar-biasa.png')
    : (fb.cobaLagi || '/pages/page-33/feedback/coba-lagi.png');

  const statusAlt = isRight ? 'Jawaban Benar' : 'Jawaban Salah';
  const cardAlt = isRight
    ? 'Kamu Luar Biasa! Danu merawat buku itu dan memperkenalkannya kepada teman. Peduli budaya dimulai dari mengenalnya dan membagikannya.'
    : 'Coba lagi, ya! Membiarkan atau menyimpan buku di gudang membuat budaya terlupakan. Pikirkan lagi cara menjaga budaya!';

  const viewClass = isRight ? 'p33-feedback-modal-view--right' : 'p33-feedback-modal-view--wrong';
  const viewId = isRight ? 'p33-feedback-right-view' : 'p33-feedback-wrong-view';
  const btnClass = isRight ? 'p33-feedback-btn--continue' : 'p33-feedback-btn--retry';
  const btnId = isRight ? 'btn-p33-feedback-continue' : 'btn-p33-feedback-retry';
  const label = isRight ? 'Lanjut Cerita' : 'Coba Lagi';

  const iconSvg = isRight
    ? `<svg class="p33-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`
    : `<svg class="p33-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>`;
  const btnInner = isRight ? `<span>${label}</span>${iconSvg}` : `${iconSvg}<span>${label}</span>`;

  return `
    <div class="p33-feedback-modal-view ${viewClass}" id="${viewId}">
      <div class="p33-feedback-canvas">
        <img src="${bg}" alt="" class="layer layer-p33-bg" draggable="false" />
        <img src="${awan}" alt="" class="layer layer-p33-awan layer-p33-awan-left" style="${getCanvaStyle('p33Feedback', 'awanLeft')}" draggable="false" />
        <img src="${awan}" alt="" class="layer layer-p33-awan layer-p33-awan-right" style="${getCanvaStyle('p33Feedback', 'awanRight')}" draggable="false" />
        <img src="${hamparan}" alt="" class="layer layer-p33-hamparan" style="${getCanvaStyle('p33Feedback', 'hamparanRumput')}" draggable="false" />
        <img src="${sekolah}" alt="" class="layer layer-p33-sekolah" style="${getCanvaStyle('p33Feedback', 'sekolah')}" draggable="false" />
        <img src="${pohon}" alt="" class="layer layer-p33-pohon" style="${getCanvaStyle('p33Feedback', 'pohonRight')}" draggable="false" />
        <img src="${honai}" alt="" class="layer layer-p33-house" style="${getCanvaStyle('p33Feedback', 'honai')}" draggable="false" />
        <img src="${pohon}" alt="" class="layer layer-p33-pohon" style="${getCanvaStyle('p33Feedback', 'pohonLeft')}" draggable="false" />
        <img src="${julang}" alt="" class="layer layer-p33-house" style="${getCanvaStyle('p33Feedback', 'julangNgapak')}" draggable="false" />
        <img src="${rumput}" alt="" class="layer layer-p33-rumput" style="${getCanvaStyle('p33Feedback', 'rumputRight')}" draggable="false" />
        <img src="${jalanBatu}" alt="" class="layer layer-p33-jalan" style="${getCanvaStyle('p33Feedback', 'jalanBatu')}" draggable="false" />
        <img src="${sing}" alt="" class="layer layer-p33-sign" style="${getCanvaStyle('p33Feedback', 'sing')}" draggable="false" />
        <img src="${pagar}" alt="" class="layer layer-p33-pagar" style="${getCanvaStyle('p33Feedback', 'pagarLeft')}" draggable="false" />
        <img src="${pagar}" alt="" class="layer layer-p33-pagar" style="${getCanvaStyle('p33Feedback', 'pagarRight')}" draggable="false" />
        <img src="${kartuKuis}" alt="Hasil Kuis 2" class="layer layer-p33-banner" style="${getCanvaStyle('p33Feedback', 'kartuKuis')}" draggable="false" />
        <img src="${statusImg}" alt="${statusAlt}" class="layer layer-p33-fb-pill" style="${getCanvaStyle('p33Feedback', statusKey)}" draggable="false" />
        <img src="${cardImg}" alt="${cardAlt}" class="layer layer-p33-fb-card" style="${getCanvaStyle('p33Feedback', 'cardPesan')}" draggable="false" />

        <button
          type="button"
          class="p33-feedback-btn ${btnClass}"
          id="${btnId}"
          aria-label="${label}"
          title="${label}"
        >
          ${btnInner}
        </button>
      </div>
    </div>
  `;
}

export function renderP33FeedbackRightHTML(assets) {
  return renderP33FeedbackHTML({ isRight: true, assets });
}

export function renderP33FeedbackWrongHTML(assets) {
  return renderP33FeedbackHTML({ isRight: false, assets });
}

function renderPage34(data) {
  const { assets, controls, title, messages = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  const p34Style = (key, fallback) => getCanvaStyle('page34', key) || fallback;

  return `
    <article class="page-34-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Biru Cerah -->
      <img src="${assets.background}" alt="" class="layer layer-p34-bg" draggable="false" />

      <!-- Layer 2: Awan Lembut Kiri & Kanan Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p34-awan layer-p34-awan-left" style="${p34Style('awanLeft', 'left: -0.63%; top: -0.50%; width: 51.25%; height: 20.00%; transform: scaleX(-1); z-index: 2;')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p34-awan layer-p34-awan-right" style="${p34Style('awanRight', 'left: 50.00%; top: -0.50%; width: 51.25%; height: 20.00%; z-index: 2;')}" draggable="false" />

      <!-- Layer 3: Ornamen Bunga & Kilau Pojok Atas Kiri & Kanan -->
      <img src="${assets.daunAtas}" alt="" class="layer layer-p34-daun layer-p34-daun-left" style="${p34Style('daunAtasLeft', 'left: -0.50%; top: -0.50%; width: 36.88%; height: 37.88%; transform: scaleX(-1); z-index: 4;')}" draggable="false" />
      <img src="${assets.daunAtas}" alt="" class="layer layer-p34-daun layer-p34-daun-right" style="${p34Style('daunAtasRight', 'left: 63.63%; top: -0.50%; width: 36.88%; height: 37.88%; z-index: 4;')}" draggable="false" />

      <!-- Layer 4: Rumah Gadang & Pohon Kiri, Rumah Honai & Julang Ngapak Kanan -->
      <img src="${assets.gadang}" alt="Rumah Gadang (Sumatera Barat)" class="layer layer-p34-house" style="${p34Style('gadang', 'left: 4.00%; top: 41.25%; width: 28.75%; height: 35.38%; z-index: 4;')}" draggable="false" />
      <img src="${assets.pohon}" alt="Pepohonan rindang" class="layer layer-p34-pohon" style="${p34Style('pohonLeft', 'left: -8.50%; top: 40.50%; width: 30.00%; height: 35.63%; z-index: 5;')}" draggable="false" />
      <img src="${assets.honai}" alt="Rumah Honai (Papua)" class="layer layer-p34-house" style="${p34Style('honai', 'left: 57.75%; top: 53.25%; width: 29.75%; height: 23.63%; z-index: 4;')}" draggable="false" />
      <img src="${assets.julangNgapak}" alt="Rumah Julang Ngapak (Jawa Barat)" class="layer layer-p34-house" style="${p34Style('julangNgapak', 'left: 77.25%; top: 47.75%; width: 33.13%; height: 29.00%; z-index: 5;')}" draggable="false" />

      <!-- Layer 5: Hamparan Rumput & Semak Bunga -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p34-hamparan" style="${p34Style('hamparanRumput', 'left: -2.25%; top: 64.50%; width: 104.50%; height: 36.00%; z-index: 6;')}" draggable="false" />

      <!-- Layer 6: Kartu Pesan Utama -->
      <img
        src="${assets.pesanUtama}"
        alt="${title}. ${messages.join(' ')}"
        class="layer layer-p34-card"
        style="${p34Style('pesanUtama', 'left: 11.63%; top: 4.63%; width: 78.00%; height: 41.63%; z-index: 12;')}"
        draggable="false"
      />
      <h1 class="sr-only">${title}</h1>

      <!-- Layer 7: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p34" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 8: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage35(data) {
  const { assets, controls, title } = data;
  const controlsHTML = renderControlsHTML(controls);

  const p35Style = (key, fallback) => getCanvaStyle('page35', key) || fallback;

  return `
    <article class="page-35-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Biru Cerah -->
      <img src="${assets.background}" alt="" class="layer layer-p35-bg" draggable="false" />

      <!-- Layer 2: Cahaya Lembut Atas -->
      <img src="${assets.cahaya}" alt="" class="layer layer-p35-cahaya" style="${p35Style('cahaya', 'left: -1.25%; top: 0.00%; width: 102.50%; height: 30.00%; z-index: 2;')}" draggable="false" />

      <!-- Layer 3: Ornamen Bunga & Kilau Pojok Atas Kiri & Kanan -->
      <img src="${assets.bunga}" alt="" class="layer layer-p35-bunga layer-p35-bunga-left" style="${p35Style('bungaLeft', 'left: -0.25%; top: -0.25%; width: 33.75%; height: 34.50%; transform: scaleX(-1); z-index: 4;')}" draggable="false" />
      <img src="${assets.bunga}" alt="" class="layer layer-p35-bunga layer-p35-bunga-right" style="${p35Style('bungaRight', 'left: 66.50%; top: -0.25%; width: 33.75%; height: 34.50%; z-index: 4;')}" draggable="false" />

      <!-- Layer 4: Burung Cenderawasih Kiri Atas -->
      <img src="${assets.burung}" alt="Burung Cenderawasih" class="layer layer-p35-bird" style="${p35Style('burung', 'left: 3.13%; top: 5.25%; width: 13.75%; height: 12.00%; z-index: 6;')}" draggable="false" />

      <!-- Layer 5: Hamparan Daun & Semak Bawah -->
      <img src="${assets.hamparanDaun}" alt="" class="layer layer-p35-ground" style="${p35Style('hamparanDaun', 'left: -1.50%; top: 62.00%; width: 103.00%; height: 41.63%; z-index: 5;')}" draggable="false" />

      <!-- Layer 6: Buku Catatan Spiral Bergaris -->
      <img src="${assets.kertas}" alt="Buku catatan bergaris" class="layer layer-p35-notebook" style="${p35Style('kertas', 'left: 20.75%; top: 15.25%; width: 57.50%; height: 70.63%; z-index: 10;')}" draggable="false" />

      <!-- Layer 7: Banner Judul "Hal menarik yang aku temukan dari buku ini:" -->
      <img src="${assets.halMenarik}" alt="${title}" class="layer layer-p35-banner" style="${p35Style('halMenarik', 'left: 22.75%; top: -0.25%; width: 54.38%; height: 17.75%; z-index: 12;')}" draggable="false" />
      <h1 class="sr-only">${title}</h1>

      <!-- Layer 8: Area Ketik Catatan Interaktif (Tersimpan Otomatis di Browser) -->
      <textarea
        id="p35-notes-textarea"
        class="p35-notes-textarea"
        rows="13"
        maxlength="900"
        placeholder="Tulis hal menarik yang kamu temukan di sini..."
        aria-label="Catatan: Hal menarik yang aku temukan dari buku ini"
        style="${p35Style('notesArea', 'left: 29.25%; top: 19.25%; width: 43.00%; height: 62.75%; z-index: 15;')}"
      ></textarea>

      <!-- Layer 9: Bunga Rafflesia Pojok Kanan Bawah -->
      <img src="${assets.anggrek}" alt="Bunga Rafflesia Arnoldii" class="layer layer-p35-rafflesia" style="${p35Style('anggrek', 'left: 86.25%; top: 85.75%; width: 17.25%; height: 13.50%; z-index: 14;')}" draggable="false" />

      <!-- Layer 10: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p35" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 11: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage36(data) {
  const { assets, controls, title, introText = '', questions = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  const p36Style = (key, fallback) => getCanvaStyle('page36', key) || fallback;

  return `
    <article class="page-36-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Biru Cerah -->
      <img src="${assets.background}" alt="" class="layer layer-p36-bg" draggable="false" />

      <!-- Layer 2: Awan Lembut Kiri & Kanan Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p36-awan layer-p36-awan-left" style="${p36Style('awanLeft', 'left: -0.63%; top: -0.50%; width: 51.25%; height: 20.00%; transform: scaleX(-1); z-index: 2;')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p36-awan layer-p36-awan-right" style="${p36Style('awanRight', 'left: 50.00%; top: -0.50%; width: 51.25%; height: 20.00%; z-index: 2;')}" draggable="false" />

      <!-- Layer 3: Rumah Gadang (Kiri), Pepohonan (Kiri) & Rumah Julang Ngapak (Kanan) -->
      <img src="${assets.gadang}" alt="Rumah Gadang" class="layer layer-p36-house" style="${p36Style('gadang', 'left: 2.50%; top: 51.25%; width: 18.50%; height: 22.75%; z-index: 3;')}" draggable="false" />
      <img src="${assets.pohon}" alt="Pepohonan rindang" class="layer layer-p36-pohon" style="${p36Style('pohon', 'left: -9.38%; top: 36.88%; width: 29.75%; height: 35.25%; z-index: 4;')}" draggable="false" />
      <img src="${assets.julangNgapak}" alt="Rumah Julang Ngapak" class="layer layer-p36-house" style="${p36Style('julangNgapak', 'left: 81.25%; top: 43.25%; width: 30.00%; height: 26.25%; z-index: 4;')}" draggable="false" />

      <!-- Layer 4: Hamparan Rumput & Semak Bunga -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p36-hamparan" style="${p36Style('hamparanRumput', 'left: -2.25%; top: 64.50%; width: 104.50%; height: 36.00%; z-index: 5;')}" draggable="false" />

      <!-- Layer 5: Kartu Refleksi Bersama & Ilustrasi Kucing Mengintip -->
      <img
        src="${assets.kartuRefleksiBersama}"
        alt="${title}. ${introText} ${questions.join(' ')}"
        class="layer layer-p36-card"
        style="${p36Style('kartuRefleksiBersama', 'left: 11.00%; top: 7.75%; width: 92.50%; height: 84.75%; z-index: 12;')}"
        draggable="false"
      />
      <h1 class="sr-only">${title}</h1>

      <!-- Layer 6: 3 Kolom Ketik Refleksi Interaktif (Tersimpan Otomatis) -->
      <div class="p36-reflection-form" aria-label="Kolom jawaban refleksi bersama">
        <input
          type="text"
          id="p36-input-1"
          class="p36-reflection-input"
          data-reflection-idx="1"
          maxlength="140"
          autocomplete="off"
          placeholder="Tulis jawabanmu di sini..."
          aria-label="Jawaban refleksi 1: Apa yang kamu pelajari tentang keberagaman budaya?"
          style="${p36Style('inputLine1', 'left: 24.25%; top: 54.25%; width: 52.75%; height: 4.50%; z-index: 18;')}"
        />
        <input
          type="text"
          id="p36-input-2"
          class="p36-reflection-input"
          data-reflection-idx="2"
          maxlength="140"
          autocomplete="off"
          placeholder="Tulis jawabanmu di sini..."
          aria-label="Jawaban refleksi 2: Bagaimana sikapmu ketika bertemu teman yang memiliki budaya berbeda?"
          style="${p36Style('inputLine2', 'left: 24.25%; top: 62.88%; width: 52.75%; height: 4.50%; z-index: 18;')}"
        />
        <input
          type="text"
          id="p36-input-3"
          class="p36-reflection-input"
          data-reflection-idx="3"
          maxlength="140"
          autocomplete="off"
          placeholder="Tulis jawabanmu di sini..."
          aria-label="Jawaban refleksi 3: Apa yang dapat kamu lakukan untuk menjaga budaya Indonesia?"
          style="${p36Style('inputLine3', 'left: 24.25%; top: 71.38%; width: 52.75%; height: 4.50%; z-index: 18;')}"
        />
      </div>

      <!-- Layer 7: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p36" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 8: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage37(data) {
  const { assets, controls, title, terms = [] } = data;
  const controlsHTML = renderControlsHTML(controls);

  const p37Style = (key, fallback) => getCanvaStyle('page37', key) || fallback;

  return `
    <article class="page-37-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Biru Cerah -->
      <img src="${assets.background}" alt="" class="layer layer-p37-bg" draggable="false" />

      <!-- Layer 2: Awan Lembut Kiri & Kanan Atas -->
      <img src="${assets.awan}" alt="" class="layer layer-p37-awan layer-p37-awan-left" style="${p37Style('awanLeft', 'left: -0.63%; top: -0.50%; width: 51.25%; height: 20.00%; transform: scaleX(-1); z-index: 2;')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p37-awan layer-p37-awan-right" style="${p37Style('awanRight', 'left: 50.00%; top: -0.50%; width: 51.25%; height: 20.00%; z-index: 2;')}" draggable="false" />

      <!-- Layer 3: Tiga Burung Merpati Terbang di Langit -->
      <img src="${assets.burung}" alt="" class="layer layer-p37-bird layer-p37-bird-1" style="${p37Style('burung1', 'left: 6.25%; top: 0.75%; width: 13.13%; height: 13.13%; z-index: 5;')}" draggable="false" />
      <img src="${assets.burung}" alt="" class="layer layer-p37-bird layer-p37-bird-2" style="${p37Style('burung2', 'left: 59.25%; top: 11.75%; width: 11.88%; height: 11.88%; z-index: 5;')}" draggable="false" />
      <img src="${assets.burung}" alt="" class="layer layer-p37-bird layer-p37-bird-3" style="${p37Style('burung3', 'left: 73.50%; top: 0.75%; width: 24.00%; height: 24.00%; z-index: 6;')}" draggable="false" />

      <!-- Layer 4: Rumah Gadang (Kiri), Pohon (Kiri) & Rumah Julang Ngapak (Kanan) -->
      <img src="${assets.gadang}" alt="Rumah Gadang" class="layer layer-p37-house" style="${p37Style('gadang', 'left: 2.50%; top: 51.25%; width: 18.50%; height: 22.75%; z-index: 3;')}" draggable="false" />
      <img src="${assets.pohon}" alt="Pepohonan rindang" class="layer layer-p37-pohon" style="${p37Style('pohon', 'left: -9.38%; top: 36.88%; width: 29.75%; height: 35.25%; z-index: 4;')}" draggable="false" />
      <img src="${assets.julangNgapak}" alt="Rumah Julang Ngapak" class="layer layer-p37-house" style="${p37Style('julangNgapak', 'left: 81.25%; top: 43.25%; width: 30.00%; height: 26.25%; z-index: 4;')}" draggable="false" />

      <!-- Layer 5: Hamparan Rumput & Semak Bunga -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p37-hamparan" style="${p37Style('hamparanRumput', 'left: -2.25%; top: 64.50%; width: 104.50%; height: 36.00%; z-index: 5;')}" draggable="false" />

      <!-- Layer 6: Kartu Glosarium -->
      <img
        src="${assets.glosarium}"
        alt="${title}. ${terms.join(' ')}"
        class="layer layer-p37-card"
        style="${p37Style('glosarium', 'left: 11.00%; top: 22.63%; width: 78.00%; height: 56.38%; z-index: 12;')}"
        draggable="false"
      />
      <h1 class="sr-only">${title}</h1>

      <!-- Layer 7: Hamparan Bunga Warna-warni di Bawah -->
      <img src="${assets.bungaBawah}" alt="" class="layer layer-p37-bunga" style="${p37Style('bungaBawah', 'left: -3.13%; top: 85.50%; width: 106.25%; height: 14.50%; z-index: 14;')}" draggable="false" />

      <!-- Layer 8: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p37" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 9: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage38(data) {
  const { assets, controls, title, authorName = '', authorRole = '', authorBio = '' } = data;
  const controlsHTML = renderControlsHTML(controls);

  const p38Style = (key, fallback) => getCanvaStyle('page38', key) || fallback;

  return `
    <article class="page-38-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Biru Cerah -->
      <img src="${assets.background}" alt="" class="layer layer-p38-bg" draggable="false" />

      <!-- Layer 2: Hamparan Rumput & Semak Bunga -->
      <img src="${assets.hamparanRumput}" alt="" class="layer layer-p38-hamparan" style="${p38Style('hamparanRumput', 'left: -3.13%; top: 63.75%; width: 106.25%; height: 36.75%; z-index: 3;')}" draggable="false" />

      <!-- Layer 3: Burung Merpati Terbang Kiri Atas -->
      <img src="${assets.burung}" alt="" class="layer layer-p38-bird" style="${p38Style('burung', 'left: 12.88%; top: 10.25%; width: 14.50%; height: 14.63%; z-index: 5;')}" draggable="false" />

      <!-- Layer 4: Bingkai Bunga 4 Sudut (Kiri Atas, Kanan Atas, Kiri Bawah, Kanan Bawah) -->
      <img src="${assets.bunga}" alt="" class="layer layer-p38-bunga" style="${p38Style('bungaTopLeft', 'left: 0.00%; top: 0.00%; width: 41.88%; height: 37.00%; transform: scaleX(-1); z-index: 6;')}" draggable="false" />
      <img src="${assets.bunga}" alt="" class="layer layer-p38-bunga" style="${p38Style('bungaTopRight', 'left: 58.13%; top: 0.00%; width: 41.88%; height: 37.00%; z-index: 6;')}" draggable="false" />
      <img src="${assets.bunga}" alt="" class="layer layer-p38-bunga" style="${p38Style('bungaBottomLeft', 'left: 0.00%; top: 63.00%; width: 41.88%; height: 37.00%; transform: scaleX(-1) scaleY(-1); z-index: 6;')}" draggable="false" />
      <img src="${assets.bunga}" alt="" class="layer layer-p38-bunga" style="${p38Style('bungaBottomRight', 'left: 58.13%; top: 63.00%; width: 41.88%; height: 37.00%; transform: scaleY(-1); z-index: 6;')}" draggable="false" />

      <!-- Layer 5: Judul Pill "Profil Penulis" -->
      <img src="${assets.profilPenulis}" alt="${title}" class="layer layer-p38-title" style="${p38Style('profilPenulis', 'left: 29.75%; top: 13.50%; width: 40.50%; height: 11.38%; z-index: 12;')}" draggable="false" />
      <h1 class="sr-only">${title}</h1>

      <!-- Layer 6: Kartu Bio Profil Penulis -->
      <img
        src="${assets.kartuPenulis}"
        alt="${authorName}, ${authorRole}. ${authorBio}"
        class="layer layer-p38-card"
        style="${p38Style('kartuPenulis', 'left: 1.50%; top: 27.63%; width: 96.00%; height: 47.13%; z-index: 12;')}"
        draggable="false"
      />

      <!-- Layer 7: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p38" id="floating-nav-dock" aria-label="Navigasi Halaman">
        ${controlsHTML}
      </nav>

      <!-- Layer 8: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}

function renderPage39(data) {
  const { assets, controls, title, subtitle } = data;
  const controlsHTML = renderControlsHTML(controls);

  const p39Style = (key, fallback) => getCanvaStyle('page39', key) || fallback;

  return `
    <article class="page-39-canvas page-canvas" data-page="${data.pageNumber}" aria-label="Halaman ${data.pageNumber}: ${title}">
      <!-- Layer 1: Background Langit Biru Cerah -->
      <img src="${assets.background}" alt="" class="layer layer-p39-bg" draggable="false" />

      <!-- Layer 2: Awan Batik Mega Mendung Kiri & Kanan -->
      <img src="${assets.awan}" alt="" class="layer layer-p39-awan layer-p39-awan-a" style="${p39Style('awan1', 'left: -3.13%; top: 0.00%; width: 27.50%; height: 10.75%; z-index: 2;')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p39-awan layer-p39-awan-b" style="${p39Style('awan2', 'left: -6.88%; top: 10.63%; width: 26.88%; height: 10.50%; z-index: 2;')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p39-awan layer-p39-awan-a" style="${p39Style('awan3', 'left: 19.38%; top: 5.25%; width: 27.75%; height: 10.88%; z-index: 2;')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p39-awan layer-p39-awan-b" style="${p39Style('awan4', 'left: 10.25%; top: 18.50%; width: 25.00%; height: 9.75%; z-index: 2;')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p39-awan layer-p39-awan-b" style="${p39Style('awan5', 'left: 69.38%; top: 0.00%; width: 27.50%; height: 10.75%; z-index: 2;')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p39-awan layer-p39-awan-a" style="${p39Style('awan6', 'left: 83.13%; top: 10.75%; width: 27.50%; height: 10.75%; z-index: 2;')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p39-awan layer-p39-awan-b" style="${p39Style('awan7', 'left: 64.75%; top: 16.25%; width: 27.25%; height: 10.63%; z-index: 2;')}" draggable="false" />
      <img src="${assets.awan}" alt="" class="layer layer-p39-awan layer-p39-awan-a" style="${p39Style('awan8', 'left: 81.50%; top: 23.25%; width: 27.50%; height: 10.75%; z-index: 2;')}" draggable="false" />

      <!-- Layer 3: Bukit Kuning, Jalan Setapak & Kolam Air -->
      <img src="${assets.jalanSetapak}" alt="" class="layer layer-p39-ground" style="${p39Style('jalanSetapak', 'left: 0.00%; top: 68.75%; width: 100.00%; height: 31.75%; z-index: 5;')}" draggable="false" />
      <img src="${assets.air}" alt="" class="layer layer-p39-decor" style="${p39Style('air', 'left: 18.50%; top: 84.75%; width: 29.13%; height: 10.25%; z-index: 7;')}" draggable="false" />

      <!-- Layer 4: Pohon Kiri, Rumah Julang Ngapak & Pohon Kanan -->
      <img src="${assets.julangNgapak}" alt="Rumah Julang Ngapak" class="layer layer-p39-house" style="${p39Style('julangNgapak', 'left: 78.25%; top: 56.75%; width: 22.25%; height: 27.25%; z-index: 7;')}" draggable="false" />
      <img src="${assets.pohonKiri}" alt="Pohon rindang kiri" class="layer layer-p39-pohon" style="${p39Style('pohonKiri', 'left: -0.25%; top: 32.25%; width: 28.00%; height: 49.88%; z-index: 8;')}" draggable="false" />
      <img src="${assets.pohon}" alt="Pohon rindang kanan" class="layer layer-p39-pohon" style="${p39Style('pohonKanan', 'left: 66.50%; top: 33.00%; width: 44.63%; height: 46.75%; z-index: 8;')}" draggable="false" />

      <!-- Layer 5: Semak Bunga Bawah Kiri & Kanan -->
      <img src="${assets.bungaBawah}" alt="" class="layer layer-p39-decor" style="${p39Style('bungaBawahLeft', 'left: -2.25%; top: 71.75%; width: 33.75%; height: 29.25%; transform: scaleX(-1); z-index: 10;')}" draggable="false" />
      <img src="${assets.bungaBawah}" alt="" class="layer layer-p39-decor" style="${p39Style('bungaBawahRight', 'left: 66.25%; top: 69.50%; width: 35.75%; height: 31.00%; z-index: 10;')}" draggable="false" />

      <!-- Layer 6: Alat Musik Tradisional & Bunga Rafflesia -->
      <img src="${assets.alatMusikLainnya}" alt="Alat musik tradisional" class="layer layer-p39-prop" style="${p39Style('alatMusikLainnya', 'left: 23.50%; top: 76.75%; width: 14.88%; height: 7.38%; z-index: 11;')}" draggable="false" />
      <img src="${assets.gendang}" alt="Gendang dan seruling tradisional" class="layer layer-p39-prop" style="${p39Style('gendang', 'left: 9.75%; top: 71.13%; width: 19.00%; height: 16.75%; z-index: 12;')}" draggable="false" />
      <img src="${assets.bungaAngrek}" alt="Bunga Rafflesia Arnoldii" class="layer layer-p39-prop" style="${p39Style('bungaAngrek', 'left: 74.50%; top: 74.63%; width: 20.75%; height: 13.25%; z-index: 12;')}" draggable="false" />

      <!-- Layer 7: Burung Cenderawasih & Teks Penutup -->
      <img src="${assets.burung}" alt="Burung Cenderawasih" class="layer layer-p39-bird" style="${p39Style('burung', 'left: 10.63%; top: 5.38%; width: 17.75%; height: 15.38%; z-index: 13;')}" draggable="false" />
      <img src="${assets.terimaKasih}" alt="${title}" class="layer layer-p39-title" style="${p39Style('terimaKasih', 'left: 13.75%; top: 16.13%; width: 74.63%; height: 31.75%; z-index: 14;')}" draggable="false" />
      <img src="${assets.sampaiJumpa}" alt="${subtitle}" class="layer layer-p39-title" style="${p39Style('sampaiJumpa', 'left: 9.75%; top: 45.00%; width: 81.63%; height: 23.50%; z-index: 14;')}" draggable="false" />
      <h1 class="sr-only">${title} ${subtitle}</h1>

      <!-- Layer 8: Tombol Navigasi Floating (Audio, Home, Back, Next) -->
      <nav class="floating-nav-dock floating-nav-dock--p39" id="floating-nav-dock" aria-label="Navigasi Halaman Penutup">
        ${controlsHTML}
      </nav>

      <!-- Layer 9: Lingkaran Nomor Halaman (Kanan Bawah) -->
      <div class="page-number-badge" aria-label="Halaman ${data.pageNumber}">
        <span>${data.pageNumber}</span>
      </div>
    </article>
  `;
}
