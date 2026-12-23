const STORAGE_KEY = "danbi_stage_posts_v2";
const ADMIN_SESSION_KEY = "danbi_stage_admin_v1";
const ADMIN_ID_HASH = "b26a527916592638059ff8baaa8267f948c56710e2cf507279867093b19ed4f8";
const ADMIN_PW_HASH = "c28b39301e7e776610caa863459bf05c4fc9890471d9c77ad061253930dc36ff";
let pendingAdminView = null;

const DEFAULT_POSTS = [
  {
    id: "p1",
    title: "O.S.T One Stage, Together",
    date: "2026.12.12",
    venue: "RNR",
    type: "video",
    meta: "03:42",
    status: "published",
    image: "assets/perf-blue-night.jpg",
    thumb: "assets/thumb-perf-blue-night.jpg",
    preRenderedCard: true,
    desc: "푸른 조명 아래 펼쳐진 라이브 합주 무대. 서온의 섬세한 보컬과 밴드 사운드가 어우러진 앙코르 실황을 담았습니다."
  },
  {
    id: "p2",
    title: "가을과 겨울 사이",
    date: "2026.10.17",
    venue: "온도 아트홀",
    type: "photo",
    meta: "24장",
    status: "published",
    image: "assets/perf-autumn-winter.jpg",
    thumb: "assets/thumb-perf-autumn-winter.jpg",
    preRenderedCard: true,
    desc: "따뜻한 어쿠스틱 기타 선율과 담백한 목소리로 채워진 계절 전환기 어쿠스틱 세션 현장 사진 모음입니다."
  },
  {
    id: "p3",
    title: "여름의 잔향",
    date: "2026.08.22",
    venue: "루프 스테이지",
    type: "video",
    meta: "05:18",
    status: "published",
    image: "assets/perf-summer-echo.jpg",
    thumb: "assets/thumb-perf-summer-echo.jpg",
    preRenderedCard: true,
    desc: "보랏빛 무대 조명과 신시사이저가 만들어낸 여름밤의 여운. 우주선의 대표곡 라이브 영상입니다."
  },
  {
    id: "p4",
    title: "초여름의 리듬",
    date: "2026.07.04",
    venue: "루프 스테이지",
    type: "video",
    meta: "04:32",
    status: "published",
    image: "assets/perf-early-summer.jpg",
    thumb: "assets/perf-early-summer.jpg",
    preRenderedCard: true,
    desc: "시원한 베이스 그루브와 함께 시작하는 초여름 밤의 라이브 세션 기록입니다."
  },
  {
    id: "p5",
    title: "골목 끝 라이브",
    date: "2026.06.20",
    venue: "온도 아트홀",
    type: "video",
    meta: "03:56",
    status: "published",
    image: "assets/perf-alley-live.jpg",
    thumb: "assets/perf-alley-live.jpg",
    preRenderedCard: true,
    desc: "작은 골목 끝 아지트에서 관객들과 가까이 호흡하며 만든 어쿠스틱 라이브 무대입니다."
  },
  {
    id: "p6",
    title: "오월의 앙코르",
    date: "2026.05.30",
    venue: "웨이브홀",
    type: "video",
    meta: "05:07",
    status: "published",
    image: "assets/perf-may-encore.jpg",
    thumb: "assets/perf-may-encore.jpg",
    preRenderedCard: true,
    desc: "봄의 마지막을 장식한 드럼 솔로와 밴드 앙코르 하이라이트 영상입니다."
  },
  {
    id: "p7",
    title: "리허설 다이어리",
    date: "2026.07.11",
    venue: "웨이브홀",
    type: "photo",
    meta: "18장",
    status: "private",
    image: "",
    thumb: "",
    preRenderedCard: false,
    desc: "공연 전날 음향 체크와 리허설 장면을 기록한 내부 아카이브 게시물입니다."
  },
  {
    id: "p8",
    title: "봄의 첫 장면",
    date: "2026.04.18",
    venue: "온도 아트홀",
    type: "video",
    meta: "04:10",
    status: "draft",
    image: "",
    thumb: "",
    preRenderedCard: false,
    desc: "편집 마무리 중인 봄 시즌 오프닝 공연 클립입니다."
  }
];

const ARTISTS = [
  {
    id: "seoon",
    num: "01",
    genre: "얼터너티브 R&B",
    name: "서온",
    bio: "몽환적인 멜로디와 섬세한 보컬로 한밤의 풍경을 그려요.",
    show: "O.S.T One Stage, Together",
    image: "assets/artist-seoon.jpg"
  },
  {
    id: "yunhae",
    num: "02",
    genre: "싱어송라이터",
    name: "윤해",
    bio: "일상의 장면을 담백한 가사와 어쿠스틱 기타로 풀어내요.",
    show: "가을과 겨울 사이",
    image: "assets/artist-yunhae.jpg"
  },
  {
    id: "woojuseon",
    num: "03",
    genre: "인디 록 밴드",
    name: "우주선",
    bio: "기타와 신시사이저를 겹쳐, 라이브에서 더 짙어지는 사운드를 만들어요.",
    show: "여름의 잔향",
    image: "assets/artist-woojuseon.jpg"
  }
];

let posts = loadPosts();
let currentFilter = "all";
let currentSearch = "";
let currentSort = "latest";
let showAllCards = false;
let editingId = null;
let uploadedDataUrl = "";
let slideIndex = 0;
let slideTimer = null;

function loadPosts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch (e) {}
  return [...DEFAULT_POSTS];
}

function savePosts() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch (e) {}
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2400);
}

/* Admin Auth */
function isAdmin() {
  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
  } catch (e) {
    return false;
  }
}

function updateAdminUI() {
  const loggedIn = isAdmin();
  document.querySelectorAll(".admin-only").forEach(el => {
    el.hidden = !loggedIn;
  });
  const loginBtn = document.getElementById("adminLoginBtn");
  if (loginBtn) loginBtn.hidden = loggedIn;
}

async function sha256Hex(text) {
  const enc = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest("SHA-256", enc);
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}

function openAdminModal(targetView = null) {
  pendingAdminView = targetView;
  const modal = document.getElementById("adminModal");
  const err = document.getElementById("adminError");
  const idInput = document.getElementById("adminId");
  const pwInput = document.getElementById("adminPw");
  if (err) err.hidden = true;
  if (idInput) idInput.value = "";
  if (pwInput) pwInput.value = "";
  if (modal) {
    modal.hidden = false;
    setTimeout(() => idInput && idInput.focus(), 50);
  }
}

function closeAdminModal() {
  const modal = document.getElementById("adminModal");
  if (modal) modal.hidden = true;
  pendingAdminView = null;
}

document.getElementById("adminLoginBtn")?.addEventListener("click", () => openAdminModal("manage"));
document.getElementById("adminLogoutBtn")?.addEventListener("click", () => {
  try { sessionStorage.removeItem(ADMIN_SESSION_KEY); } catch (e) {}
  updateAdminUI();
  navigate("archive");
  showToast("관리자 로그아웃되었어요.");
});
document.getElementById("adminModalClose")?.addEventListener("click", closeAdminModal);
document.getElementById("adminModal")?.addEventListener("click", e => {
  if (e.target.id === "adminModal") closeAdminModal();
});
document.getElementById("adminLoginForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const idVal = (document.getElementById("adminId")?.value || "").trim();
  const pwVal = document.getElementById("adminPw")?.value || "";
  const err = document.getElementById("adminError");
  const [idHash, pwHash] = await Promise.all([sha256Hex(idVal), sha256Hex(pwVal)]);
  if (idHash === ADMIN_ID_HASH && pwHash === ADMIN_PW_HASH) {
    try { sessionStorage.setItem(ADMIN_SESSION_KEY, "1"); } catch (e) {}
    updateAdminUI();
    const go = pendingAdminView || "manage";
    closeAdminModal();
    navigate(go);
    showToast("관리자로 로그인되었어요.");
  } else {
    if (err) err.hidden = false;
  }
});

/* Navigation */
function navigate(viewName, opts = {}) {
  if ((viewName === "manage" || viewName === "create") && !isAdmin()) {
    openAdminModal(viewName);
    return;
  }

  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.nav === viewName);
  });

  if (viewName === "create" && !opts.keepEdit) {
    resetForm();
  }
  if (viewName === "archive") renderArchive();
  if (viewName === "manage") renderManage();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-nav]").forEach(el => {
  el.addEventListener("click", () => navigate(el.dataset.nav));
});

updateAdminUI();

/* Hero Carousel */
const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll(".hero-dot");

function setSlide(idx) {
  slideIndex = (idx + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((s, i) => s.classList.toggle("active", i === slideIndex));
  heroDots.forEach((d, i) => d.classList.toggle("active", i === slideIndex));
}

function startCarousel() {
  stopCarousel();
  slideTimer = setInterval(() => setSlide(slideIndex + 1), 5200);
}

function stopCarousel() {
  if (slideTimer) clearInterval(slideTimer);
}

document.getElementById("heroPrev").addEventListener("click", () => {
  setSlide(slideIndex - 1);
  startCarousel();
});
document.getElementById("heroNext").addEventListener("click", () => {
  setSlide(slideIndex + 1);
  startCarousel();
});
heroDots.forEach(dot => {
  dot.addEventListener("click", () => {
    setSlide(Number(dot.dataset.slide));
    startCarousel();
  });
});
const heroCarousel = document.getElementById("heroCarousel");
heroCarousel.addEventListener("mouseenter", stopCarousel);
heroCarousel.addEventListener("mouseleave", startCarousel);

/* Archive Rendering */
function getFilteredArchivePosts() {
  let list = posts.filter(p => p.status === "published");
  if (currentFilter !== "all") {
    list = list.filter(p => p.type === currentFilter);
  }
  if (currentSearch.trim()) {
    const q = currentSearch.trim().toLowerCase();
    list = list.filter(p =>
      p.title.toLowerCase().includes(q) ||
      (p.venue || "").toLowerCase().includes(q)
    );
  }
  if (currentSort === "latest") {
    list.sort((a, b) => b.date.localeCompare(a.date));
  } else if (currentSort === "oldest") {
    list.sort((a, b) => a.date.localeCompare(b.date));
  } else if (currentSort === "title") {
    list.sort((a, b) => a.title.localeCompare(b.title, "ko"));
  }
  return list;
}

function renderArchive() {
  const grid = document.getElementById("perfGrid");
  const all = getFilteredArchivePosts();
  const visible = showAllCards ? all : all.slice(0, 3);

  if (!visible.length) {
    grid.innerHTML = `<div class="perf-empty">조건에 맞는 공연 기록이 없어요.</div>`;
  } else {
    grid.innerHTML = visible.map(p => {
      if (p.preRenderedCard && p.image) {
        return `
          <article class="perf-card" data-post-id="${p.id}" aria-label="${p.title}">
            <img src="${p.image}" alt="${p.title}" class="perf-card-img" />
          </article>
        `;
      }
      const badgeLabel = p.type === "video" ? "▶ 공연 영상" : "▣ 현장 사진";
      const bgStyle = p.image ? "" : `style="background: linear-gradient(145deg, #163350, #0c1d30)"`;
      return `
        <article class="perf-card" data-post-id="${p.id}" ${bgStyle} aria-label="${p.title}">
          ${p.image ? `<img src="${p.image}" alt="${p.title}" class="perf-card-img" />` : ""}
          <div class="perf-card-badge-overlay">
            <div class="perf-card-top">
              <span class="media-pill">${badgeLabel}</span>
              ${p.meta ? `<span class="duration-pill">${p.meta}</span>` : ""}
            </div>
            <div class="perf-play-center">${p.type === "video" ? "▶" : "▣"}</div>
            <div class="perf-card-bottom">
              <p class="perf-date">${p.date}</p>
              <h3 class="perf-title">${p.title}</h3>
              <p class="perf-venue">${p.venue || "DANBI STAGE"}</p>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  grid.querySelectorAll(".perf-card").forEach(card => {
    card.addEventListener("click", () => openModal(card.dataset.postId));
  });

  const moreWrap = document.getElementById("moreBtnWrap");
  if (all.length <= 3) {
    moreWrap.style.display = "none";
  } else {
    moreWrap.style.display = "flex";
    document.getElementById("toggleMoreLabel").textContent = showAllCards ? "영상 접기" : "영상 더보기";
    document.getElementById("toggleMoreIcon").style.transform = showAllCards ? "rotate(180deg)" : "rotate(0deg)";
  }
}

document.querySelectorAll(".filter-pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderArchive();
  });
});

document.getElementById("archiveSearch").addEventListener("input", e => {
  currentSearch = e.target.value;
  renderArchive();
});

document.getElementById("archiveSort").addEventListener("change", e => {
  currentSort = e.target.value;
  renderArchive();
});

document.getElementById("toggleMoreBtn").addEventListener("click", () => {
  showAllCards = !showAllCards;
  renderArchive();
});

/* Lineup Cards */
function renderLineup(targetId) {
  const container = document.getElementById(targetId);
  if (!container) return;
  container.innerHTML = ARTISTS.map(a => `
    <article class="lineup-card">
      <div class="lineup-card-top">
        <img src="${a.image}" alt="${a.name}" class="lineup-thumb" />
        <div>
          <span class="genre-pill">${a.genre}</span>
          <h3 class="lineup-name">${a.name}</h3>
          <p class="lineup-bio">${a.bio}</p>
        </div>
      </div>
      <div class="lineup-card-foot">
        <span>${a.num} 참여 공연</span>
        <strong>${a.show}</strong>
      </div>
    </article>
  `).join("");
}

/* Draggable ARTISTS strip */
const strip = document.getElementById("artistsStrip");
let isDown = false, startX = 0, scrollLeft = 0;
strip.addEventListener("mousedown", e => {
  isDown = true;
  strip.classList.add("dragging");
  startX = e.pageX - strip.offsetLeft;
  scrollLeft = strip.scrollLeft;
});
window.addEventListener("mouseup", () => {
  isDown = false;
  strip.classList.remove("dragging");
});
strip.addEventListener("mousemove", e => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - strip.offsetLeft;
  strip.scrollLeft = scrollLeft - (x - startX) * 1.4;
});

document.querySelectorAll("[data-artist]").forEach(btn => {
  btn.addEventListener("click", () => navigate("artists"));
});

/* Manage Rendering */
function statusLabel(s) {
  if (s === "published") return "● 공개";
  if (s === "private") return "● 비공개";
  return "● 임시저장";
}

function renderManage() {
  const total = posts.length;
  const pub = posts.filter(p => p.status === "published").length;
  const hidden = total - pub;

  document.getElementById("kpiTotal").textContent = total;
  document.getElementById("kpiPublished").textContent = pub;
  document.getElementById("kpiHidden").textContent = hidden;

  const filterVal = document.getElementById("manageStatusFilter").value;
  const q = document.getElementById("manageSearch").value.trim().toLowerCase();

  const filtered = posts.filter(p => {
    if (filterVal !== "all" && p.status !== filterVal) return false;
    if (q && !p.title.toLowerCase().includes(q)) return false;
    return true;
  });

  document.getElementById("tableCountPill").textContent = `${filtered.length}개`;
  document.getElementById("tableFooterInfo").textContent = `전체 ${total}개 중 1-${filtered.length}`;

  const tbody = document.getElementById("manageTableBody");
  tbody.innerHTML = filtered.map(p => `
    <tr>
      <td>
        <div class="post-cell">
          ${p.thumb || p.image
            ? `<img src="${p.thumb || p.image}" alt="${p.title}" class="post-thumb" />`
            : `<div class="post-thumb-placeholder">${p.type === "video" ? "▶" : "▣"}</div>`
          }
          <div>
            <div class="post-cell-title">${p.title}</div>
            <div class="post-cell-venue">${p.venue || "미지정"}</div>
          </div>
        </div>
      </td>
      <td>${p.type === "video" ? "▶ 공연 영상" : "▣ 현장 사진"}</td>
      <td>${p.date}</td>
      <td>
        <button class="status-pill ${p.status}" data-toggle-id="${p.id}" title="클릭해서 공개 상태 전환">
          ${statusLabel(p.status)}
        </button>
      </td>
      <td>
        <div class="row-actions">
          <button class="btn-row" data-edit-id="${p.id}">수정</button>
          <button class="btn-row danger" data-delete-id="${p.id}">삭제</button>
        </div>
      </td>
    </tr>
  `).join("");

  tbody.querySelectorAll("[data-toggle-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = posts.find(p => p.id === btn.dataset.toggleId);
      if (!target) return;
      target.status = target.status === "published" ? "private" : "published";
      savePosts();
      renderManage();
      renderArchive();
      showToast(`'${target.title}' 상태를 ${target.status === "published" ? "공개" : "비공개"}로 바꿨어요.`);
    });
  });

  tbody.querySelectorAll("[data-edit-id]").forEach(btn => {
    btn.addEventListener("click", () => startEdit(btn.dataset.editId));
  });

  tbody.querySelectorAll("[data-delete-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = posts.find(p => p.id === btn.dataset.deleteId);
      if (!target) return;
      if (!confirm(`'${target.title}' 게시물을 삭제할까요?`)) return;
      posts = posts.filter(p => p.id !== target.id);
      savePosts();
      renderManage();
      renderArchive();
      showToast("게시물을 삭제했어요.");
    });
  });
}

document.getElementById("manageStatusFilter").addEventListener("change", renderManage);
document.getElementById("manageSearch").addEventListener("input", renderManage);

/* Create / Edit Form */
function resetForm() {
  editingId = null;
  uploadedDataUrl = "";
  document.getElementById("formEyebrow").innerHTML = "STUDIO &nbsp;/&nbsp; NEW POST";
  document.getElementById("formTitle").textContent = "새 게시물";
  document.getElementById("postForm").reset();
  document.getElementById("uploadPreviewImg").hidden = true;
  document.getElementById("uploadPlaceholder").hidden = false;
  setRadio("published");
}

function startEdit(id) {
  const p = posts.find(x => x.id === id);
  if (!p) return;
  editingId = id;
  uploadedDataUrl = p.image || "";
  document.getElementById("formEyebrow").innerHTML = "STUDIO &nbsp;/&nbsp; EDIT POST";
  document.getElementById("formTitle").textContent = "게시물 수정";
  document.getElementById("inputTitle").value = p.title;
  document.getElementById("inputDate").value = p.date.replaceAll(".", "-");
  document.getElementById("inputVenue").value = p.venue || "";
  document.getElementById("inputType").value = p.type;
  document.getElementById("inputMeta").value = p.meta || "";
  document.getElementById("inputDesc").value = p.desc || "";
  setRadio(p.status === "private" ? "private" : "published");
  if (p.image) {
    const img = document.getElementById("uploadPreviewImg");
    img.src = p.image;
    img.hidden = false;
    document.getElementById("uploadPlaceholder").hidden = true;
  } else {
    document.getElementById("uploadPreviewImg").hidden = true;
    document.getElementById("uploadPlaceholder").hidden = false;
  }
  navigate("create", { keepEdit: true });
}

function setRadio(val) {
  document.querySelectorAll(".radio-card").forEach(card => {
    const active = card.dataset.radio === val;
    card.classList.toggle("active", active);
    card.querySelector("input").checked = active;
  });
}

document.querySelectorAll(".radio-card").forEach(card => {
  card.addEventListener("click", () => setRadio(card.dataset.radio));
});

const inputFile = document.getElementById("inputFile");
const dropzone = document.getElementById("uploadDropzone");

function handleFile(file) {
  if (!file || !file.type.startsWith("image/")) {
    showToast("사진 파일은 미리보기로 바로 들어가요!");
    return;
  }
  const reader = new FileReader();
  reader.onload = ev => {
    uploadedDataUrl = ev.target.result;
    const img = document.getElementById("uploadPreviewImg");
    img.src = uploadedDataUrl;
    img.hidden = false;
    document.getElementById("uploadPlaceholder").hidden = true;
  };
  reader.readAsDataURL(file);
}

inputFile.addEventListener("change", e => handleFile(e.target.files[0]));
dropzone.addEventListener("dragover", e => {
  e.preventDefault();
  dropzone.classList.add("dragover");
});
dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
dropzone.addEventListener("drop", e => {
  e.preventDefault();
  dropzone.classList.remove("dragover");
  handleFile(e.dataTransfer.files[0]);
});

function submitPost(statusOverride) {
  const title = document.getElementById("inputTitle").value.trim();
  const dateRaw = document.getElementById("inputDate").value;
  if (!title || !dateRaw) {
    showToast("공연 제목과 공연일을 입력해 주세요.");
    return;
  }
  const date = dateRaw.replaceAll("-", ".");
  const venue = document.getElementById("inputVenue").value.trim();
  const type = document.getElementById("inputType").value;
  const meta = document.getElementById("inputMeta").value.trim();
  const desc = document.getElementById("inputDesc").value.trim();
  const checkedRadio = document.querySelector('input[name="status"]:checked');
  const status = statusOverride || (checkedRadio ? checkedRadio.value : "published");

  if (editingId) {
    const target = posts.find(p => p.id === editingId);
    if (target) {
      Object.assign(target, {
        title, date, venue, type, meta, desc, status,
        image: uploadedDataUrl || target.image,
        thumb: uploadedDataUrl || target.thumb,
        preRenderedCard: uploadedDataUrl ? false : target.preRenderedCard
      });
    }
    showToast("게시물을 수정했어요.");
  } else {
    posts.unshift({
      id: "p_" + Date.now(),
      title, date, venue, type, meta, desc, status,
      image: uploadedDataUrl,
      thumb: uploadedDataUrl,
      preRenderedCard: false
    });
    showToast(status === "draft" ? "임시저장했어요." : "새 게시물을 올렸어요!");
  }

  savePosts();
  navigate("manage");
}

document.getElementById("postForm").addEventListener("submit", e => {
  e.preventDefault();
  submitPost();
});

document.getElementById("saveDraftBtn").addEventListener("click", () => {
  submitPost("draft");
});

/* Modal */
const detailModal = document.getElementById("detailModal");
function openModal(id) {
  const p = posts.find(x => x.id === id);
  if (!p) return;
  document.getElementById("modalImage").src = p.image || "assets/hero-slide2-bg.jpg";
  document.getElementById("modalBadge").textContent = `${p.type === "video" ? "공연 영상" : "현장 사진"}${p.meta ? " · " + p.meta : ""}`;
  document.getElementById("modalDate").textContent = p.date;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalVenue").textContent = p.venue ? `📍 ${p.venue}` : "";
  document.getElementById("modalDesc").textContent = p.desc || "DANBI와 함께 만든 공연 기록입니다.";
  detailModal.hidden = false;
}

document.getElementById("modalClose").addEventListener("click", () => detailModal.hidden = true);
detailModal.addEventListener("click", e => {
  if (e.target === detailModal) detailModal.hidden = true;
});

/* Init */
renderLineup("lineupGrid");
renderLineup("artistsPageGrid");
renderArchive();
renderManage();
startCarousel();
