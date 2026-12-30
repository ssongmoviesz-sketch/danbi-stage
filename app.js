const PHOTO_ICON_SVG = (size = 14) => `<svg class="photo-icon-svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m21 15-5-5-4 4-3-3-6 6"/></svg>`;

const STORAGE_KEY = "danbi_stage_posts_v4";
const SUPABASE_URL = "https://ebjoysuktdjevqepgzlf.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_QP2SBLuFrPuJre2j0owDTA_mcW7HhZ5";
const ADMIN_EMAIL = "ssongmovie.sz@gmail.com";
const ADMIN_AUTH_STORAGE_KEY = "danbi_stage_admin_auth_v1";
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
    images: [
      "assets/hero-slide2-clean-bg.jpg",
      "assets/thumb-perf-autumn-winter.jpg",
      "assets/thumb-perf-blue-night.jpg",
      "assets/thumb-perf-summer-echo.jpg",
      "assets/artist-yunhae.jpg",
      "assets/artist-seoon.jpg",
      "assets/artist-woojuseon.jpg",
      "assets/artist-extra1.jpg",
      "assets/artist-extra2.jpg"
    ],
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
    image: "assets/artist-rnr-1-hq.jpg"
  },
  {
    id: "yunhae",
    num: "02",
    genre: "싱어송라이터",
    name: "윤해",
    bio: "일상의 장면을 담백한 가사와 어쿠스틱 기타로 풀어내요.",
    show: "가을과 겨울 사이",
    image: "assets/artist-rnr-2-hq.jpg"
  },
  {
    id: "woojuseon",
    num: "03",
    genre: "인디 록 밴드",
    name: "우주선",
    bio: "기타와 신시사이저를 겹쳐, 라이브에서 더 짙어지는 사운드를 만들어요.",
    show: "여름의 잔향",
    image: "assets/artist-rnr-3-hq.jpg"
  }
];

let posts = loadPosts();
let currentFilter = "all";
let currentSearch = "";
let currentSort = "custom";
let showAllCards = false;
let editingId = null;
let uploadedImages = [];
let lightboxImages = [];
let lightboxIndex = 0;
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

/* Supabase Auth (JWT) session helpers — admin only, no external SDK */
function loadAuthSession() {
  try {
    const raw = localStorage.getItem(ADMIN_AUTH_STORAGE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    if (s && typeof s.access_token === "string" && s.access_token && s.user && s.user.email === ADMIN_EMAIL) return s;
  } catch (e) {}
  return null;
}

function saveAuthSession(session) {
  try { localStorage.setItem(ADMIN_AUTH_STORAGE_KEY, JSON.stringify(session)); } catch (e) {}
}

function clearAuthSession() {
  try { localStorage.removeItem(ADMIN_AUTH_STORAGE_KEY); } catch (e) {}
}

function authSessionToStore(data, fallbackRefresh = "") {
  if (!data || !data.access_token || !data.user || data.user.email !== ADMIN_EMAIL) return null;
  const expiresAt = Number(data.expires_at) || (Math.floor(Date.now() / 1000) + (Number(data.expires_in) || 3600));
  return {
    access_token: data.access_token,
    refresh_token: data.refresh_token || fallbackRefresh,
    expires_at: expiresAt,
    user: { email: data.user.email }
  };
}

async function refreshAuthSession() {
  const s = loadAuthSession();
  if (!s || !s.refresh_token) { clearAuthSession(); return null; }
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
      method: "POST",
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: s.refresh_token })
    });
    if (!res.ok) { clearAuthSession(); return null; }
    const data = await res.json();
    const next = authSessionToStore(data, s.refresh_token);
    if (!next) { clearAuthSession(); return null; }
    saveAuthSession(next);
    return next;
  } catch (e) {
    return null;
  }
}

async function ensureFreshAuth() {
  const s = loadAuthSession();
  if (!s) return null;
  const now = Math.floor(Date.now() / 1000);
  const exp = Number(s.expires_at) || 0;
  if (exp && exp - now > 60) return s;
  const refreshed = await refreshAuthSession();
  if (!refreshed) clearAuthSession();
  return refreshed;
}

/* Supabase cloud sync for stage_posts (phone, PC, and all visitors stay in sync) */
function sbHeaders(extra = {}) {
  const session = loadAuthSession();
  const token = session && session.access_token ? session.access_token : SUPABASE_PUBLISHABLE_KEY;
  return {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
    ...extra
  };
}

function rowToPost(r) {
  return {
    id: r.id,
    title: r.title,
    date: r.date,
    venue: r.venue || "",
    type: r.type || "video",
    meta: r.meta || "",
    desc: r.description || "",
    status: r.status || "published",
    isPoster: !!r.is_poster,
    videoUrl: r.video_url || "",
    thumb: r.thumb || "",
    image: r.image || "",
    images: Array.isArray(r.images) ? r.images : [],
    preRenderedCard: !!r.pre_rendered_card,
    sortOrder: Number.isFinite(r.sort_order) ? r.sort_order : 0
  };
}

function postToRow(p, idx = 0) {
  return {
    id: String(p.id),
    title: String(p.title || ""),
    date: String(p.date || ""),
    venue: String(p.venue || ""),
    type: p.type === "photo" || p.type === "poster" ? p.type : "video",
    meta: String(p.meta || ""),
    description: String(p.desc || ""),
    status: p.status === "private" || p.status === "draft" ? p.status : "published",
    is_poster: !!(p.isPoster || p.type === "poster"),
    video_url: String(p.videoUrl || ""),
    thumb: String(p.thumb || ""),
    image: String(p.image || ""),
    images: Array.isArray(p.images) ? p.images : [],
    pre_rendered_card: !!p.preRenderedCard,
    sort_order: idx,
    updated_at: new Date().toISOString()
  };
}

function hasCustomLocalPosts(list) {
  if (!Array.isArray(list)) return false;
  return list.some(p => p && (p.isPoster || p.type === "poster" || String(p.id).startsWith("p_")));
}

async function syncAllPostsToSupabase() {
  try {
    await ensureFreshAuth();
    if (!isAdmin()) return false;
    const rows = posts.map((p, idx) => postToRow(p, idx));
    const res = await fetch(`${SUPABASE_URL}/rest/v1/stage_posts?on_conflict=id`, {
      method: "POST",
      headers: sbHeaders({ Prefer: "resolution=merge-duplicates,return=minimal" }),
      body: JSON.stringify(rows)
    });
    return res.ok;
  } catch (e) {
    return false;
  }
}

async function upsertPostToSupabase(post, idx = 0) {
  try {
    await ensureFreshAuth();
    if (!isAdmin()) return false;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/stage_posts?on_conflict=id`, {
      method: "POST",
      headers: sbHeaders({ Prefer: "resolution=merge-duplicates,return=minimal" }),
      body: JSON.stringify([postToRow(post, idx)])
    });
    return res.ok;
  } catch (e) {
    return false;
  }
}

async function deletePostFromSupabase(id) {
  try {
    await ensureFreshAuth();
    if (!isAdmin()) return false;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/stage_posts?id=eq.${encodeURIComponent(String(id))}`, {
      method: "DELETE",
      headers: sbHeaders({ Prefer: "return=minimal" })
    });
    return res.ok;
  } catch (e) {
    return false;
  }
}

async function syncPostsFromSupabase() {
  try {
    if (loadAuthSession()) {
      await ensureFreshAuth();
      updateAdminUI();
    }
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/stage_posts?select=*&order=is_poster.desc,sort_order.asc,created_at.desc`,
      { headers: sbHeaders() }
    );
    if (!res.ok) return;
    const rows = await res.json();
    if (Array.isArray(rows) && rows.length > 0) {
      posts = rows.map(rowToPost);
      savePosts();
      lpActiveIndex = 0;
      renderArchive();
      renderManage();
    } else if (hasCustomLocalPosts(posts)) {
      // First device with user's real uploaded poster/posts pushes them to the cloud DB!
      await syncAllPostsToSupabase();
    }
  } catch (e) {
    // Keep local fallback if offline
  }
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
  const s = loadAuthSession();
  return !!(s && s.access_token && s.user && s.user.email === ADMIN_EMAIL);
}

function updateAdminUI() {
  const loggedIn = isAdmin();
  document.querySelectorAll(".admin-only").forEach(el => {
    el.hidden = !loggedIn;
  });
  const loginBtn = document.getElementById("adminLoginBtn");
  if (loginBtn) loginBtn.hidden = loggedIn;
}

/* Old hardcoded-password flag from before Supabase Auth — drop it if present */
try { sessionStorage.removeItem("danbi_stage_admin_v1"); } catch (e) {}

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
document.getElementById("adminLogoutBtn")?.addEventListener("click", async () => {
  const session = loadAuthSession();
  if (session && session.access_token) {
    try {
      await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
        method: "POST",
        headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${session.access_token}` }
      });
    } catch (e) {}
  }
  clearAuthSession();
  updateAdminUI();
  await syncPostsFromSupabase();
  navigate("archive");
  showToast("관리자 로그아웃되었어요.");
});
document.getElementById("adminModalClose")?.addEventListener("click", closeAdminModal);
document.getElementById("adminModal")?.addEventListener("click", e => {
  if (e.target.id === "adminModal") closeAdminModal();
});
document.getElementById("adminLoginForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const emailVal = (document.getElementById("adminId")?.value || "").trim().toLowerCase();
  const pwVal = document.getElementById("adminPw")?.value || "";
  const err = document.getElementById("adminError");
  const submitBtn = e.currentTarget.querySelector('button[type="submit"]');
  if (err) { err.hidden = true; err.textContent = "관리자 이메일 또는 비밀번호가 맞지 않아요."; }
  if (emailVal !== ADMIN_EMAIL) {
    if (err) err.hidden = false;
    return;
  }
  if (submitBtn) submitBtn.disabled = true;
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ email: ADMIN_EMAIL, password: pwVal })
    });
    const data = await res.json().catch(() => null);
    const session = res.ok ? authSessionToStore(data) : null;
    if (!session) {
      if (err) err.hidden = false;
      return;
    }
    saveAuthSession(session);
    updateAdminUI();
    const go = pendingAdminView || "manage";
    closeAdminModal();
    await syncPostsFromSupabase();
    navigate(go);
    showToast("관리자로 로그인되었어요.");
  } catch (e) {
    if (err) {
      err.textContent = "로그인 요청에 실패했어요. 잠시 후 다시 시도해 주세요.";
      err.hidden = false;
    }
  } finally {
    if (submitBtn) submitBtn.disabled = false;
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
  // Always place pinned poster / poster post first on the LP wheel
  list.sort((a, b) => {
    const ap = (a.isPoster || a.type === "poster") ? 1 : 0;
    const bp = (b.isPoster || b.type === "poster") ? 1 : 0;
    return bp - ap;
  });
  return list;
}

function getDefaultVisibleCount() {
  return window.innerWidth > 640 ? 6 : 3;
}

let lastArchiveIsDesktop = window.innerWidth > 640;

let lpActiveIndex = 0;
let lpWheelBound = false;
let lpDidDrag = false;

function renderArchive() {
  const grid = document.getElementById("perfGrid");
  const dotsWrap = document.getElementById("archiveSwipeDots");
  const moreWrap = document.getElementById("moreBtnWrap");
  const all = getFilteredArchivePosts();
  updateArtistVideoHints();

  grid.classList.remove("is-editorial-paged", "is-wall", "is-paged");
  grid.onscroll = null;

  if (moreWrap) moreWrap.style.display = "none";

  if (!all.length) {
    grid.classList.remove("is-lp-mode");
    grid.innerHTML = `<div class="perf-empty">조건에 맞는 공연 기록이 없어요.</div>`;
    if (dotsWrap) {
      dotsWrap.hidden = true;
      dotsWrap.innerHTML = "";
    }
    return;
  }

  if (lpActiveIndex >= all.length) lpActiveIndex = 0;
  if (lpActiveIndex < 0) lpActiveIndex = all.length - 1;

  grid.classList.add("is-lp-mode");

  const getThumb = p => {
    const parsedVid = p.type === "video" ? parseVideoUrl(p.videoUrl) : null;
    return {
      parsedVid,
      canInlinePlay: !!(parsedVid && (parsedVid.kind === "youtube" || parsedVid.kind === "vimeo" || parsedVid.kind === "embed" || parsedVid.kind === "file")),
      thumbSrc: p.thumb || p.image || (parsedVid?.thumbUrl || "")
    };
  };

  const active = all[lpActiveIndex];
  const activeMeta = getThumb(active);
  const isPosterCard = !!(active.isPoster || active.type === "poster");
  const isVideoFrame = active.type === "video" && !isPosterCard;
  const isYtHqThumb = isVideoFrame && isYouTubeLowResThumb(activeMeta.thumbSrc);
  const activeBadge = isPosterCard
    ? "공연 포스터"
    : (active.type === "video" ? "▶ 공연 영상" : `${PHOTO_ICON_SVG(12)}<span>현장 사진</span>`);

  // Show up to 2 side discs on each side cleanly along the arc
  const sideSlots = [];
  const total = all.length;
  const maxSide = Math.min(2, Math.floor((total - 1) / 2));
  const offsets = [];
  if (total === 2) {
    offsets.push(1);
  } else {
    for (let s = -maxSide; s <= maxSide; s++) {
      if (s !== 0) offsets.push(s);
    }
  }

  offsets.forEach(offset => {
    const idx = mod(lpActiveIndex + offset, total);
    const p = all[idx];
    const meta = getThumb(p);
    const angle = offset * 40; // degrees along curved vinyl rim
    sideSlots.push(`
      <button
        type="button"
        class="lp-wedge-item offset-${offset < 0 ? "l" : "r"}${Math.abs(offset)}"
        data-lp-idx="${idx}"
        style="--lp-angle: ${angle}deg;"
        aria-label="${p.title} 선택"
      >
        <div class="lp-wedge-card">
          ${meta.thumbSrc
            ? `<img src="${meta.thumbSrc}" alt="${p.title}" draggable="false" />`
            : `<div class="lp-wedge-fallback">${p.title}</div>`}
          <span class="lp-wedge-shade"></span>
          <span class="lp-wedge-title">${p.title}</span>
        </div>
      </button>
    `);
  });

  grid.innerHTML = `
    <div class="lp-stage" id="lpStage">
      <div class="lp-top-bar">
        <button type="button" class="lp-medallion${currentFilter === "video" ? " active" : ""}" data-lp-filter="video" aria-label="공연 영상만 보기">
          <span class="lp-medallion-inner">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
          </span>
        </button>

        <div class="lp-top-chevron" aria-hidden="true">⌄</div>

        <button type="button" class="lp-medallion" id="lpPosterBtn" aria-label="고정 포스터로 이동" title="고정 포스터로 이동">
          <span class="lp-medallion-inner">
            ${PHOTO_ICON_SVG(19)}
          </span>
        </button>
      </div>

      <div class="lp-disc-arena" id="lpDiscArena">
        <!-- Spinning vinyl record rim -->
        <div class="lp-vinyl-bg" id="lpVinylBg" style="transform: translateX(-50%) rotate(${lpVinylDeg}deg);" aria-hidden="true">
          <div class="lp-vinyl-grooves"></div>
          <div class="lp-vinyl-glow-arc"></div>
          <div class="lp-vinyl-sheen"></div>
        </div>

        <!-- Side fanned album cards on the rim -->
        <div class="lp-wedge-ring">
          ${sideSlots.join("")}
        </div>

        <!-- Left / Right radial arrows -->
        <button type="button" class="lp-nav-arrow prev" id="lpPrevBtn" aria-label="이전 게시물">‹</button>
        <button type="button" class="lp-nav-arrow next" id="lpNextBtn" aria-label="다음 게시물">›</button>

        <!-- Center elevated selected post -->
        <article
          class="lp-active-card${activeMeta.canInlinePlay ? " is-inline-video" : ""}${isPosterCard ? " is-poster-clean" : ""}${isVideoFrame ? " is-video-frame" : ""}${isYtHqThumb ? " is-yt-hq" : ""}"
          data-post-id="${active.id}"
          data-inline-play="${activeMeta.canInlinePlay ? "1" : "0"}"
          tabindex="0"
          role="button"
          aria-label="${active.title} 열기"
        >
          ${activeMeta.thumbSrc
            ? `<img src="${activeMeta.thumbSrc}" alt="${active.title}" class="lp-active-img" draggable="false" />`
            : `<div class="lp-active-fallback"></div>`}
          <div class="lp-active-scrim"${isPosterCard ? ' style="display:none"' : ""}>
            <span class="lp-active-pill">${activeBadge}</span>
            <div class="lp-active-center-btn">${active.type === "video" ? "▶" : PHOTO_ICON_SVG(22)}</div>
            <div class="lp-active-meta">
              <p class="lp-active-date">${active.date}${active.venue ? ` · ${active.venue}` : ""}</p>
              <h3 class="lp-active-title">${active.title}</h3>
            </div>
          </div>
        </article>

        <!-- Curved vinyl center label arc -->
        <div class="lp-label-hub" id="lpLabelHub" role="slider" aria-label="LP 빠른 회전 다이얼" tabindex="0">
          <svg viewBox="0 0 360 150" class="lp-label-svg">
            <defs>
              <path id="lpTextArc" d="M 38 142 A 142 142 0 0 1 322 142" />
            </defs>
            <text class="lp-arc-text">
              <textPath href="#lpTextArc" startOffset="50%" text-anchor="middle">
                DANBI STAGE  ·  LIVE ARCHIVE  ·  JEJU
              </textPath>
            </text>
          </svg>
          <button type="button" class="lp-hub-needle" id="lpHubNeedle" aria-label="파란 화살표를 돌리거나 눌러서 빠르게 회전"></button>
        </div>
      </div>

      <p class="lp-hint">좌우로 돌리면 다양한 사진 영상을 볼 수 있어요. 가운데 탭하면 열려요.</p>
    </div>
  `;

  // Left medallion: filter to videos only (tap again to return to all)
  grid.querySelector('.lp-medallion[data-lp-filter="video"]')?.addEventListener("click", () => {
    const next = currentFilter === "video" ? "all" : "video";
    currentFilter = next;
    lpActiveIndex = 0;
    document.querySelectorAll(".filter-pill").forEach(p => {
      p.classList.toggle("active", p.dataset.filter === next);
    });
    renderArchive();
  });

  // Right photo medallion: spin the LP straight to the pinned poster post
  document.getElementById("lpPosterBtn")?.addEventListener("click", goToPosterPost);

  // Side wedges select that post onto center
  grid.querySelectorAll(".lp-wedge-item").forEach(btn => {
    btn.addEventListener("click", () => {
      if (lpDidDrag) return;
      lpActiveIndex = Number(btn.dataset.lpIdx);
      spinVinylPulse();
      renderArchive();
    });
  });

  // Prev / Next arrows
  const goPrev = () => {
    lpActiveIndex = mod(lpActiveIndex - 1, all.length);
    spinVinylPulse(-1);
    renderArchive();
  };
  const goNext = () => {
    lpActiveIndex = mod(lpActiveIndex + 1, all.length);
    spinVinylPulse(1);
    renderArchive();
  };
  document.getElementById("lpPrevBtn")?.addEventListener("click", goPrev);
  document.getElementById("lpNextBtn")?.addEventListener("click", goNext);

  // Center card opens video modal or photo collage modal
  const activeCard = grid.querySelector(".lp-active-card");
  if (activeCard) {
    const activate = () => {
      if (lpDidDrag) return;
      const id = activeCard.dataset.postId;
      if (activeCard.dataset.inlinePlay === "1") {
        startInlineVideo(activeCard, id);
      } else {
        openModal(id);
      }
    };
    activeCard.addEventListener("click", activate);
    activeCard.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  }

  // Swipe / drag horizontally to rotate the LP
  const arena = document.getElementById("lpDiscArena");
  if (arena) {
    let startX = null;
    const onDown = x => { startX = x; lpDidDrag = false; };
    const onUp = x => {
      if (startX === null) return;
      const dx = x - startX;
      startX = null;
      if (Math.abs(dx) > 42) {
        lpDidDrag = true;
        if (dx < 0) goNext();
        else goPrev();
        setTimeout(() => { lpDidDrag = false; }, 60);
      }
    };
    arena.addEventListener("touchstart", e => onDown(e.touches[0].clientX), { passive: true });
    arena.addEventListener("touchend", e => onUp(e.changedTouches[0].clientX), { passive: true });
    arena.addEventListener("pointerdown", e => {
      if (e.pointerType === "mouse") onDown(e.clientX);
    });
    arena.addEventListener("pointerup", e => {
      if (e.pointerType === "mouse") onUp(e.clientX);
    });
  }

  // Interactive blue needle / dial hub -> exact 1:1 stepping like ARTISTS carousel (zero overshoot!)
  const hubEl = document.getElementById("lpLabelHub");
  const needleEl = document.getElementById("lpHubNeedle");
  if (hubEl && needleEl && all.length > 1) {
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let dragAccum = 0;
    const STEP_PX = 44;

    const getCenter = () => {
      const r = hubEl.getBoundingClientRect();
      return { cx: r.left + r.width / 2 };
    };

    const setNeedleTilt = (tiltDeg) => {
      needleEl.style.setProperty("--needle-rot", `${Math.max(-44, Math.min(44, tiltDeg))}deg`);
    };

    const updateCenterInPlace = (nextIdx) => {
      lpActiveIndex = mod(nextIdx, all.length);
      const next = all[lpActiveIndex];
      const nextMeta = getThumb(next);
      const isPosterNext = !!(next.isPoster || next.type === "poster");
      const isVideoFrameNext = next.type === "video" && !isPosterNext;
      const card = grid.querySelector(".lp-active-card");
      if (card) {
        card.dataset.postId = next.id;
        card.dataset.inlinePlay = nextMeta.canInlinePlay ? "1" : "0";
        card.setAttribute("aria-label", `${next.title} 열기`);
        card.classList.toggle("is-poster-clean", isPosterNext);
        card.classList.toggle("is-video-frame", isVideoFrameNext);
        card.classList.toggle("is-yt-hq", isVideoFrameNext && isYouTubeLowResThumb(nextMeta.thumbSrc));
        const img = card.querySelector(".lp-active-img");
        if (img && nextMeta.thumbSrc) img.src = nextMeta.thumbSrc;
        const scrim = card.querySelector(".lp-active-scrim");
        if (scrim) {
          scrim.style.display = isPosterNext ? "none" : "";
          const pill = scrim.querySelector(".lp-active-pill");
          const cbtn = scrim.querySelector(".lp-active-center-btn");
          const dt = scrim.querySelector(".lp-active-date");
          const tt = scrim.querySelector(".lp-active-title");
          if (pill) pill.innerHTML = next.type === "video" ? "▶ 공연 영상" : `${PHOTO_ICON_SVG(12)}<span>현장 사진</span>`;
          if (cbtn) cbtn.innerHTML = next.type === "video" ? "▶" : PHOTO_ICON_SVG(22);
          if (dt) dt.textContent = `${next.date}${next.venue ? ` · ${next.venue}` : ""}`;
          if (tt) tt.textContent = next.title;
        }
      }
      // Update side wedge cards cleanly around the new center index
      const total = all.length;
      grid.querySelectorAll(".lp-wedge-item").forEach(btn => {
        const curIdx = Number(btn.dataset.lpIdx);
        // keep offset relative to new active index synced on release
        if (curIdx === lpActiveIndex) btn.classList.add("is-current");
      });
      if (dotsWrap) {
        dotsWrap.querySelectorAll(".archive-swipe-dot").forEach((d, i) => {
          d.classList.toggle("active", i === lpActiveIndex);
        });
      }
    };

    hubEl.addEventListener("pointerdown", e => {
      e.stopPropagation();
      stopLpSpin();
      hubEl.setPointerCapture?.(e.pointerId);
      dragging = true;
      moved = false;
      lastX = e.clientX;
      dragAccum = 0;
      hubEl.classList.add("is-spinning");
    });

    hubEl.addEventListener("pointermove", e => {
      if (!dragging) return;
      e.stopPropagation();
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      if (Math.abs(dx) > 1) moved = true;
      dragAccum += dx;
      lpVinylDeg += dx * 1.1;
      const bg = document.getElementById("lpVinylBg");
      if (bg) bg.style.transform = `translateX(-50%) rotate(${lpVinylDeg}deg)`;
      const { cx } = getCenter();
      setNeedleTilt((e.clientX - cx) * 0.3);

      // Step cleanly 1 card at a time right under the finger
      while (Math.abs(dragAccum) >= STEP_PX) {
        const dir = dragAccum < 0 ? 1 : -1;
        dragAccum += dir * STEP_PX;
        updateCenterInPlace(lpActiveIndex + dir);
      }
    });

    const finishDial = () => {
      if (!dragging) return;
      dragging = false;
      hubEl.classList.remove("is-spinning");
      setNeedleTilt(0);
      if (!moved) {
        // Quick tap on blue arrow -> advance exactly 1 post
        lpActiveIndex = mod(lpActiveIndex + 1, all.length);
        spinVinylPulse(1);
      }
      // Lock exactly on lpActiveIndex (ZERO overshoot, side wedges re-synced cleanly!)
      renderArchive();
    };

    hubEl.addEventListener("pointerup", e => {
      if (!dragging) return;
      e.stopPropagation();
      finishDial();
    });
    hubEl.addEventListener("pointercancel", finishDial);
  }

  // Dots indicator below
  if (dotsWrap) {
    if (all.length > 1) {
      dotsWrap.hidden = false;
      dotsWrap.innerHTML = all.map((_, i) =>
        `<button type="button" class="archive-swipe-dot${i === lpActiveIndex ? " active" : ""}" data-lp-dot="${i}" aria-label="${i + 1}번째 게시물"></button>`
      ).join("");
      dotsWrap.querySelectorAll(".archive-swipe-dot").forEach(d => {
        d.addEventListener("click", () => {
          lpActiveIndex = Number(d.dataset.lpDot);
          spinVinylPulse(1);
          renderArchive();
        });
      });
    } else {
      dotsWrap.hidden = true;
      dotsWrap.innerHTML = "";
    }
  }

  if (!lpWheelBound) {
    lpWheelBound = true;
    document.addEventListener("keydown", e => {
      const view = document.getElementById("view-archive");
      if (!view || !view.classList.contains("active")) return;
      if ((detailModal && !detailModal.hidden) || (videoPlayerModal && !videoPlayerModal.hidden)) return;
      const list = getFilteredArchivePosts();
      if (list.length < 2) return;
      if (e.key === "ArrowLeft") {
        lpActiveIndex = mod(lpActiveIndex - 1, list.length);
        spinVinylPulse(-1);
        renderArchive();
      } else if (e.key === "ArrowRight") {
        lpActiveIndex = mod(lpActiveIndex + 1, list.length);
        spinVinylPulse(1);
        renderArchive();
      }
    });
  }
}

let lpVinylDeg = 0;
let lpSpinRaf = null;
function stopLpSpin() {
  if (lpSpinRaf) {
    cancelAnimationFrame(lpSpinRaf);
    lpSpinRaf = null;
  }
}
function spinVinylPulse(dir = 1) {
  stopLpSpin();
  lpVinylDeg += dir * 28;
  requestAnimationFrame(() => {
    const bg = document.getElementById("lpVinylBg");
    if (bg) bg.style.transform = `translateX(-50%) rotate(${lpVinylDeg}deg)`;
  });
}

// 사진 메달리온 버튼 -> 고정 포스터(is_poster) 게시물로 LP판을 돌려 이동 (없으면 첫 게시물)
function goToPosterPost() {
  const hadFocus = document.activeElement?.id === "lpPosterBtn";

  // 영상만 보기 필터·검색어 때문에 포스터가 가려져 있으면 전체 보기로 되돌린다
  let all = getFilteredArchivePosts();
  let posterIdx = all.findIndex(p => p.isPoster === true);
  if (posterIdx < 0 && (currentFilter !== "all" || currentSearch.trim())) {
    currentFilter = "all";
    currentSearch = "";
    const searchEl = document.getElementById("archiveSearch");
    if (searchEl) searchEl.value = "";
    document.querySelectorAll(".filter-pill").forEach(p => {
      p.classList.toggle("active", p.dataset.filter === "all");
    });
    all = getFilteredArchivePosts();
    posterIdx = all.findIndex(p => p.isPoster === true);
  }
  if (!all.length) return;

  const total = all.length;
  const targetIdx = posterIdx >= 0 ? posterIdx : 0;
  const steps = mod(targetIdx - lpActiveIndex, total);
  const prevDeg = lpVinylDeg;
  const spin = steps === 0 ? 360 : 72 + Math.min(steps, 8) * 36;
  lpVinylDeg += spin;
  lpActiveIndex = targetIdx;
  renderArchive();

  // 새로 그려진 LP판을 이전 각도에서 시작해 포스터 방향으로 부드럽게 회전
  const bg = document.getElementById("lpVinylBg");
  if (bg) {
    bg.style.transition = "none";
    bg.style.transform = `translateX(-50%) rotate(${prevDeg}deg)`;
    void bg.offsetWidth;
    bg.style.transition = "";
    requestAnimationFrame(() => {
      bg.style.transform = `translateX(-50%) rotate(${lpVinylDeg}deg)`;
    });
  }
  const stage = document.getElementById("lpStage");
  if (stage) {
    stage.classList.add("is-poster-jump");
  }
  if (hadFocus) document.getElementById("lpPosterBtn")?.focus({ preventScroll: true });
}

const videoPlayerModal = document.getElementById("videoPlayerModal");
const cinemaChips = document.getElementById("cinemaChips");

function hideCinemaChips() {
  if (!cinemaChips) return;
  cinemaChips.hidden = true;
  cinemaChips.innerHTML = "";
}

function closeCinemaModal() {
  if (!videoPlayerModal) return;
  videoPlayerModal.hidden = true;
  hideCinemaChips();
  const screen = document.getElementById("cinemaScreen");
  if (screen) screen.innerHTML = "";
  document.body.style.overflow = "";
}

function playArtistVideos(artistName) {
  const vids = getArtistVideos(artistName);
  if (!vids.length) {
    showToast("아직 등록된 영상이 없어요.");
    return;
  }
  openArtistVideoModal(vids, vids[0].id);
}

function openArtistVideoModal(vids, firstId) {
  startInlineVideo(null, firstId, { keepChips: true });
  if (!videoPlayerModal || videoPlayerModal.hidden) return;
  if (!cinemaChips) return;
  if (vids.length > 1) {
    cinemaChips.innerHTML = vids.map(v =>
      `<button type="button" class="cinema-chip${v.id === firstId ? " active" : ""}" data-chip-id="${escapeHtml(v.id)}">${escapeHtml(v.title)}</button>`
    ).join("");
    cinemaChips.hidden = false;
    cinemaChips.querySelectorAll(".cinema-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        cinemaChips.querySelectorAll(".cinema-chip").forEach(c => c.classList.toggle("active", c === chip));
        startInlineVideo(null, chip.dataset.chipId, { keepChips: true });
      });
    });
  } else {
    hideCinemaChips();
  }
}

document.getElementById("cinemaClose")?.addEventListener("click", closeCinemaModal);
videoPlayerModal?.addEventListener("click", e => {
  if (e.target === videoPlayerModal) closeCinemaModal();
});

function startInlineVideo(card, id, opts = {}) {
  const p = posts.find(x => x.id === id);
  if (!p) return;
  const parsedVid = parseVideoUrl(p.videoUrl);
  if (!parsedVid) {
    openModal(id);
    return;
  }
  if (!opts.keepChips) hideCinemaChips();
  recordPostView(id);
  if (isAdmin()) renderManageViewsOnly();

  const posterSrc = p.thumb || p.image || (parsedVid.thumbUrl || "");
  let mediaHtml = "";
  if (parsedVid.kind === "youtube") {
    const sep = parsedVid.embedUrl.includes("?") ? "&" : "?";
    const autoUrl = `${parsedVid.embedUrl}${sep}autoplay=1&mute=1&playsinline=1&enablejsapi=1`;
    mediaHtml = `<iframe class="cinema-frame" src="${autoUrl}" title="${p.title}" allow="autoplay; encrypted-media; accelerometer; clipboard-write; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  } else if (parsedVid.kind === "vimeo") {
    const sep = parsedVid.embedUrl.includes("?") ? "&" : "?";
    const autoUrl = `${parsedVid.embedUrl}${sep}autoplay=1&muted=1&playsinline=1`;
    mediaHtml = `<iframe class="cinema-frame" src="${autoUrl}" title="${p.title}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  } else if (parsedVid.kind === "embed") {
    mediaHtml = `<iframe class="cinema-frame" src="${parsedVid.embedUrl}" title="${p.title}" allow="autoplay; encrypted-media; accelerometer; clipboard-write; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  } else if (parsedVid.kind === "file") {
    mediaHtml = `<video class="cinema-video" src="${parsedVid.src}" ${posterSrc ? `poster="${posterSrc}"` : ""} controls autoplay muted playsinline preload="auto"></video>`;
  } else {
    openModal(id);
    return;
  }

  const screen = document.getElementById("cinemaScreen");
  const titleEl = document.getElementById("cinemaTitle");
  const subEl = document.getElementById("cinemaSub");
  if (!videoPlayerModal || !screen) return;

  screen.innerHTML = mediaHtml;
  const videoEl = screen.querySelector("video");
  if (videoEl) {
    const tryPlay = () => {
      videoEl.play().catch(() => {
        videoEl.muted = true;
        videoEl.play().catch(() => {});
      });
    };
    if (videoEl.readyState >= 2) tryPlay();
    else videoEl.addEventListener("loadeddata", tryPlay, { once: true });
    tryPlay();
  }
  if (titleEl) titleEl.textContent = p.title;
  if (subEl) subEl.textContent = [p.date, p.venue].filter(Boolean).join(" · ");
  videoPlayerModal.hidden = false;
  document.body.style.overflow = "hidden";
}

let editorialLayoutVariant = 0;
let editorialLayoutTimer = null;
let editorialPaused = false;

function startEditorialMotion() {
  if (editorialLayoutTimer) clearInterval(editorialLayoutTimer);
  editorialLayoutTimer = setInterval(() => {
    if (editorialPaused || window.innerWidth > 640) return;
    if (document.hidden) return;
    if ((videoPlayerModal && !videoPlayerModal.hidden) || (detailModal && !detailModal.hidden)) return;
    editorialLayoutVariant = (editorialLayoutVariant + 1) % 3;
    document.querySelectorAll(".perf-page-editorial").forEach(page => {
      page.dataset.layout = String(editorialLayoutVariant);
    });
  }, 6500);
}

function bindEditorialPause(grid) {
  if (!grid || grid.dataset.motionBound) return;
  grid.dataset.motionBound = "1";
  const pauseBriefly = () => {
    editorialPaused = true;
    clearTimeout(grid._resumeTimer);
    grid._resumeTimer = setTimeout(() => { editorialPaused = false; }, 5000);
  };
  grid.addEventListener("touchstart", pauseBriefly, { passive: true });
  grid.addEventListener("pointerdown", pauseBriefly, { passive: true });
}

startEditorialMotion();

window.addEventListener("resize", () => {
  const isDesktop = window.innerWidth > 640;
  if (isDesktop !== lastArchiveIsDesktop) {
    lastArchiveIsDesktop = isDesktop;
    renderArchive();
  }
});

document.querySelectorAll(".filter-pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderArchive();
  });
});

document.getElementById("archiveSearch")?.addEventListener("input", e => {
  currentSearch = e.target.value;
  renderArchive();
});

document.getElementById("archiveSort")?.addEventListener("change", e => {
  currentSort = e.target.value;
  renderArchive();
});

document.getElementById("toggleMoreBtn")?.addEventListener("click", () => {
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

/* Dynamic 12-Artist Spotlight Carousel (center trio rotates as you swipe/drag) */
const STAGE_ARTIST_PHOTOS = [
  { src: "assets/artist-minsu-v3.jpg", alt: "민수", name: "민수", team: "DANBI" },
  { src: "assets/artist-mingyu-v2.jpg", alt: "민규", name: "민규", team: "DANBI" },
  { src: "assets/artist-seungju-v2.jpg", alt: "승주", name: "승주", team: "ONEMUSICSTUDIO" },
  { src: "assets/artist-taji-v4.jpg", alt: "타지", name: "타지", team: "ONEMUSICSTUDIO", role: "부원장" },
  { src: "assets/artist-jeongondal-v5.jpg", alt: "정온달", name: "정온달", team: "ONEMUSICSTUDIO", role: "원장" },
  { src: "assets/artist-sumin-v4.jpg", alt: "수민", name: "수민", team: "DANBI" },
  { src: "assets/artist-suhwan-v2.jpg", alt: "수환", name: "수환", team: "ONEMUSICSTUDIO" },
  { src: "assets/artist-daesik-v2.jpg", alt: "대식", name: "대식", team: "DANBI" },
  { src: "assets/artist-yunseong-v2.jpg", alt: "윤성", name: "윤성", team: "DANBI" },
  { src: "assets/artist-eunjeong-v2.jpg", alt: "은정", name: "은정", team: "DANBI", role: "대표" },
  { src: "assets/artist-donggeon-v2.jpg", alt: "동건", name: "동건", team: "DANBI" },
  { src: "assets/artist-seungyeop-v3.jpg", alt: "승엽", name: "승엽", team: "ONEMUSICSTUDIO" }
];

/* Artist ↔ video dynamic matching (published video posts mentioning the artist in title/description) */
const ARTIST_FULLNAMES = {
  민수: ["김민수"],
  민규: ["김민규"],
  승주: ["안승주"],
  타지: [],
  정온달: [],
  수민: ["김수민"],
  수환: ["지수환"],
  대식: ["김대식"],
  윤성: ["최윤성"],
  은정: ["진은정"],
  동건: ["김동건"],
  승엽: ["백승엽"]
};
const KOREAN_PARTICLES = "의은는이가와과도만님께서에게";

function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function artistMentionedIn(text, artistName) {
  const src = String(text || "");
  if (!src || !artistName) return false;
  const fullNames = ARTIST_FULLNAMES[artistName] || [];
  for (const full of fullNames) {
    if (full && src.includes(full)) return true;
  }
  // Given name (2–3 syllables): ignore matches buried inside a longer Hangul word (e.g. "타지역")
  if (artistName.length > 2) {
    return src.includes(artistName);
  }
  for (let i = 0; i < src.length; i++) {
    if (!src.startsWith(artistName, i)) continue;
    const before = i > 0 ? src[i - 1] : "";
    const after = src[i + artistName.length] || "";
    const beforeOk = !/[\uAC00-\uD7A3]/.test(before);
    const afterOk = !after || !/[\uAC00-\uD7A3]/.test(after) || KOREAN_PARTICLES.includes(after);
    if (beforeOk && afterOk) return true;
  }
  return false;
}

function isPlayableVideoPost(p) {
  if (!p || p.status !== "published" || p.type !== "video") return false;
  const parsed = parseVideoUrl(p.videoUrl);
  return !!(parsed && (parsed.kind === "youtube" || parsed.kind === "vimeo" || parsed.kind === "embed" || parsed.kind === "file"));
}

function isSoloArtistPost(post, artistName) {
  if (!post || !artistName) return false;
  const title = String(post.title || "").replace(/^\s*(?:\[[^\]]*\]\s*)+/, "");
  const sepIdx = title.indexOf(" - ");
  if (sepIdx < 0) return false;
  const performerPart = title.slice(0, sepIdx).trim();
  if (!performerPart) return false;
  if (/[·,／/]/.test(performerPart)) return false;
  return artistMentionedIn(performerPart, artistName);
}

function getArtistVideos(artistName) {
  if (!artistName) return [];
  return posts
    .filter(isPlayableVideoPost)
    .filter(p => artistMentionedIn(p.title, artistName) || artistMentionedIn(p.desc, artistName))
    .sort((a, b) => {
      const soloA = isSoloArtistPost(a, artistName) ? 1 : 0;
      const soloB = isSoloArtistPost(b, artistName) ? 1 : 0;
      if (soloA !== soloB) return soloB - soloA;
      const da = a.date || "";
      const db = b.date || "";
      if (da !== db) return db.localeCompare(da);
      return (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0);
    });
}

const artistsStage = document.getElementById("artistsStage");
const artistsWrap = document.getElementById("artistsStrip");
const artistsCounter = document.getElementById("artistsCounter");
function pickRandomInitialArtistIdx() {
  const total = STAGE_ARTIST_PHOTOS.length;
  if (total <= 1) return 0;
  let last = -1;
  try {
    const saved = localStorage.getItem("danbi_last_first_artist");
    if (saved !== null) last = Number(saved);
  } catch {}
  let next = Math.floor(Math.random() * total);
  if (next === last) next = (next + 1 + Math.floor(Math.random() * (total - 1))) % total;
  try {
    localStorage.setItem("danbi_last_first_artist", String(next));
  } catch {}
  return next;
}
let artistActiveIdx = pickRandomInitialArtistIdx();

function mod(n, m) {
  return ((n % m) + m) % m;
}

function initArtistsCarousel() {
  if (!artistsStage) return;
  artistsStage.innerHTML = STAGE_ARTIST_PHOTOS.map((a, i) => `
    <button type="button" class="artist-spot-card" data-spot-idx="${i}" data-artist-name="${escapeHtml(a.name)}" aria-label="${escapeHtml(a.alt)} 가운데로 보기">
      <div class="artist-spot-img-wrap">
        <img src="${a.src}" alt="${a.alt}" draggable="false" />
      </div>
      <span class="artist-spot-play" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>영상 보기</span></span>
      ${(a.team || a.name) ? `
        <span class="artist-spot-meta">
          ${a.team ? `<span class="artist-spot-team">${a.team}</span>` : ""}
          ${a.role ? `<span class="artist-spot-role">${a.role}</span>` : ""}
          ${a.name ? `<span class="artist-spot-name">${a.name}</span>` : ""}
        </span>
      ` : ""}
    </button>
  `).join("");

  artistsStage.querySelectorAll(".artist-spot-card").forEach(btn => {
    btn.addEventListener("click", () => {
      if (artistDidDrag) return;
      const target = Number(btn.dataset.spotIdx);
      if (target !== artistActiveIdx) {
        // Side card: rotate to center first; tap again to play
        artistActiveIdx = target;
        layoutArtistsCarousel();
        return;
      }
      playArtistVideos(STAGE_ARTIST_PHOTOS[target].name);
    });
  });

  updateArtistVideoHints();
}

function updateArtistVideoHints() {
  if (!artistsStage) return;
  artistsStage.querySelectorAll(".artist-spot-card").forEach(card => {
    const name = card.dataset.artistName || "";
    card.classList.toggle("has-video", getArtistVideos(name).length > 0);
  });
  layoutArtistsCarousel();
}

function layoutArtistsCarousel() {
  if (!artistsStage) return;
  const total = STAGE_ARTIST_PHOTOS.length;
  const isMobile = window.innerWidth <= 640;
  const cards = artistsStage.querySelectorAll(".artist-spot-card");

  const sizes = isMobile
    ? { 0: 132, 1: 100, 2: 72, 3: 54 }
    : { 0: 224, 1: 172, 2: 120, 3: 88 };
  const offsets = isMobile
    ? { 0: 0, 1: 110, 2: 194, 3: 258 }
    : { 0: 0, 1: 196, 2: 344, 3: 458 };

  cards.forEach((card, i) => {
    let diff = i - artistActiveIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    const abs = Math.abs(diff);

    card.classList.toggle("is-center", abs === 0);
    const artistName = card.dataset.artistName || "";
    const hasVideo = card.classList.contains("has-video");
    card.setAttribute(
      "aria-label",
      abs === 0
        ? (hasVideo ? `${artistName} 영상 재생` : `${artistName} — 등록된 영상 없음`)
        : `${artistName} 가운데로 보기`
    );

    if (abs <= 3) {
      const sz = sizes[abs];
      const tx = diff === 0 ? 0 : Math.sign(diff) * offsets[abs];
      card.style.width = `${sz}px`;
      card.style.height = `${sz}px`;
      card.style.opacity = abs === 0 ? "1" : abs === 1 ? "0.92" : abs === 2 ? "0.62" : "0.34";
      card.style.zIndex = String(10 - abs);
      card.style.pointerEvents = "auto";
      card.style.transform = `translate(calc(-50% + ${tx}px), -50%)`;
    } else {
      const tx = Math.sign(diff) * (offsets[3] + 120);
      card.style.width = `${sizes[3]}px`;
      card.style.height = `${sizes[3]}px`;
      card.style.opacity = "0";
      card.style.zIndex = "1";
      card.style.pointerEvents = "none";
      card.style.transform = `translate(calc(-50% + ${tx}px), -50%)`;
    }
  });

  if (artistsCounter) {
    artistsCounter.textContent = `← 좌우로 드래그 · ${artistActiveIdx + 1} / ${total} →`;
  }
}

function stepArtists(delta) {
  artistActiveIdx = mod(artistActiveIdx + delta, STAGE_ARTIST_PHOTOS.length);
  layoutArtistsCarousel();
}

document.getElementById("artistsPrev")?.addEventListener("click", () => stepArtists(-1));
document.getElementById("artistsNext")?.addEventListener("click", () => stepArtists(1));

let artistPointerDown = false;
let artistStartX = 0;
let artistDidDrag = false;

artistsWrap?.addEventListener("pointerdown", e => {
  if (e.target.closest(".artists-nav")) return;
  artistPointerDown = true;
  artistDidDrag = false;
  artistStartX = e.clientX;
  artistsWrap.classList.add("dragging");
});

window.addEventListener("pointermove", e => {
  if (!artistPointerDown) return;
  const dx = e.clientX - artistStartX;
  if (Math.abs(dx) > 52) {
    artistDidDrag = true;
    stepArtists(dx < 0 ? 1 : -1);
    artistStartX = e.clientX;
  }
});

window.addEventListener("pointerup", () => {
  artistPointerDown = false;
  artistsWrap?.classList.remove("dragging");
});

window.addEventListener("resize", layoutArtistsCarousel);
initArtistsCarousel();

/* Manage Rendering */
function statusLabel(s) {
  if (s === "published") return "● 공개";
  if (s === "private") return "● 비공개";
  return "● 임시저장";
}

/* Admin-only Analytics Tracker (Supabase real-time global stats + local cache fallback) */
const ANALYTICS_KEY = "danbi_stage_analytics_v1";
const VISIT_SESSION_KEY = "danbi_stage_home_counted_v1";
let remoteAnalyticsCache = null;
let remoteAnalyticsFetching = false;

function getTodayKey() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const y = parts.find(p => p.type === "year")?.value || "2026";
  const m = parts.find(p => p.type === "month")?.value || "01";
  const d = parts.find(p => p.type === "day")?.value || "01";
  return `${y}-${m}-${d}`;
}

function loadAnalytics() {
  if (remoteAnalyticsCache) return remoteAnalyticsCache;
  try {
    const raw = JSON.parse(localStorage.getItem(ANALYTICS_KEY) || "null");
    if (raw && typeof raw === "object") {
      return {
        homeTotal: Number(raw.homeTotal) || 0,
        homeDaily: raw.homeDaily && typeof raw.homeDaily === "object" ? raw.homeDaily : {},
        postTotal: raw.postTotal && typeof raw.postTotal === "object" ? raw.postTotal : {},
        postDaily: raw.postDaily && typeof raw.postDaily === "object" ? raw.postDaily : {}
      };
    }
  } catch {}
  return { homeTotal: 0, homeDaily: {}, postTotal: {}, postDaily: {} };
}

function saveAnalytics(data) {
  try {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(data));
  } catch {}
}

function sendRemoteView(kind, targetId = "") {
  fetch(`${SUPABASE_URL}/rest/v1/rpc/record_site_view`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ p_kind: kind, p_target_id: targetId }),
    keepalive: true
  }).then(() => {
    if (isAdmin()) refreshRemoteAnalytics(true);
  }).catch(() => {});
}

function refreshRemoteAnalytics(force = false) {
  if (remoteAnalyticsFetching && !force) return;
  remoteAnalyticsFetching = true;
  fetch(`${SUPABASE_URL}/rest/v1/rpc/get_site_analytics`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      "Content-Type": "application/json"
    },
    body: "{}"
  }).then(r => (r.ok ? r.json() : null)).then(res => {
    if (res && typeof res === "object") {
      remoteAnalyticsCache = {
        homeTotal: Number(res.homeTotal) || 0,
        homeDaily: res.homeDaily && typeof res.homeDaily === "object" ? res.homeDaily : {},
        postTotal: res.postTotal && typeof res.postTotal === "object" ? res.postTotal : {},
        postDaily: res.postDaily && typeof res.postDaily === "object" ? res.postDaily : {}
      };
      saveAnalytics(remoteAnalyticsCache);
      if (isAdmin()) renderManageViewsOnly();
    }
  }).catch(() => {}).finally(() => {
    remoteAnalyticsFetching = false;
  });
}

function recordHomeVisitOnce() {
  try {
    if (sessionStorage.getItem(VISIT_SESSION_KEY) === "1") return;
    sessionStorage.setItem(VISIT_SESSION_KEY, "1");
  } catch {}
  const data = loadAnalytics();
  const today = getTodayKey();
  data.homeTotal += 1;
  data.homeDaily[today] = (Number(data.homeDaily[today]) || 0) + 1;
  saveAnalytics(data);
  sendRemoteView("home", "");
}

function recordPostView(postId) {
  if (!postId) return;
  const data = loadAnalytics();
  const today = getTodayKey();
  data.postTotal[postId] = (Number(data.postTotal[postId]) || 0) + 1;
  if (!data.postDaily[today]) data.postDaily[today] = {};
  data.postDaily[today][postId] = (Number(data.postDaily[today][postId]) || 0) + 1;
  saveAnalytics(data);
  sendRemoteView("post", postId);
}

function getRecentDateKeys(days = 7) {
  const keys = [];
  for (let i = 0; i < days; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Seoul",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(d);
    const y = parts.find(p => p.type === "year")?.value || "2026";
    const m = parts.find(p => p.type === "month")?.value || "01";
    const day = parts.find(p => p.type === "day")?.value || "01";
    keys.push(`${y}-${m}-${day}`);
  }
  return keys;
}

function renderManageViewsOnly() {
  const analytics = loadAnalytics();
  const todayKey = getTodayKey();
  const todayPostViewsMap = analytics.postDaily[todayKey] || {};
  renderAnalyticsSummary(analytics);
  document.querySelectorAll("[data-views-post-id]").forEach(el => {
    const pid = el.dataset.viewsPostId;
    const t = Number(todayPostViewsMap[pid]) || 0;
    const all = Number(analytics.postTotal[pid]) || 0;
    el.innerHTML = `${t.toLocaleString()} / <strong>${all.toLocaleString()}</strong>`;
  });
}

function renderAnalyticsSummary(data) {
  const today = getTodayKey();
  const homeToday = Number(data.homeDaily[today]) || 0;
  const homeTotal = Number(data.homeTotal) || 0;
  const todayPostMap = data.postDaily[today] || {};
  const postToday = Object.values(todayPostMap).reduce((a, b) => a + (Number(b) || 0), 0);
  const postTotal = Object.values(data.postTotal).reduce((a, b) => a + (Number(b) || 0), 0);

  const elHT = document.getElementById("statHomeToday");
  const elHAll = document.getElementById("statHomeTotal");
  const elPT = document.getElementById("statPostToday");
  const elPAll = document.getElementById("statPostTotal");
  if (elHT) elHT.textContent = homeToday.toLocaleString();
  if (elHAll) elHAll.textContent = homeTotal.toLocaleString();
  if (elPT) elPT.textContent = postToday.toLocaleString();
  if (elPAll) elPAll.textContent = postTotal.toLocaleString();

  const dailyBody = document.getElementById("analyticsDailyBody");
  if (dailyBody) {
    dailyBody.innerHTML = getRecentDateKeys(7).map(k => {
      const h = Number(data.homeDaily[k]) || 0;
      const pMap = data.postDaily[k] || {};
      const pSum = Object.values(pMap).reduce((a, b) => a + (Number(b) || 0), 0);
      return `
        <tr>
          <td>${k}${k === today ? " <span class=\"today-chip\">오늘</span>" : ""}</td>
          <td>${h.toLocaleString()}회</td>
          <td>${pSum.toLocaleString()}회</td>
          <td><strong>${(h + pSum).toLocaleString()}회</strong></td>
        </tr>
      `;
    }).join("");
  }
}

recordHomeVisitOnce();

let dragPostId = null;

function reorderPostByDelta(postId, delta) {
  const idx = posts.findIndex(p => p.id === postId);
  const nextIdx = idx + delta;
  if (idx === -1 || nextIdx < 0 || nextIdx >= posts.length) return;
  const [item] = posts.splice(idx, 1);
  posts.splice(nextIdx, 0, item);
  savePosts();
  syncAllPostsToSupabase();
  currentSort = "custom";
  const sortEl = document.getElementById("archiveSort");
  if (sortEl) sortEl.value = "custom";
  renderManage();
  renderArchive();
  showToast(`'${item.title}' 위치를 ${nextIdx + 1}번째로 옮겼어요.`);
}

function reorderPostToTarget(srcId, targetId) {
  if (!srcId || !targetId || srcId === targetId) return;
  const srcIdx = posts.findIndex(p => p.id === srcId);
  const targetIdx = posts.findIndex(p => p.id === targetId);
  if (srcIdx === -1 || targetIdx === -1) return;
  const [item] = posts.splice(srcIdx, 1);
  posts.splice(targetIdx, 0, item);
  savePosts();
  syncAllPostsToSupabase();
  currentSort = "custom";
  const sortEl = document.getElementById("archiveSort");
  if (sortEl) sortEl.value = "custom";
  renderManage();
  renderArchive();
  showToast(`'${item.title}' 위치를 ${targetIdx + 1}번째로 옮겼어요.`);
}

function renderManage() {
  const analytics = loadAnalytics();
  const todayKey = getTodayKey();
  const todayPostViewsMap = analytics.postDaily[todayKey] || {};
  renderAnalyticsSummary(analytics);
  refreshRemoteAnalytics(false);

  const total = posts.length;
  const pub = posts.filter(p => p.status === "published").length;
  const hidden = total - pub;

  document.getElementById("kpiTotal").textContent = total;
  document.getElementById("kpiPublished").textContent = pub;
  document.getElementById("kpiHidden").textContent = hidden;

  const filterVal = document.getElementById("manageStatusFilter").value;
  const q = document.getElementById("manageSearch").value.trim().toLowerCase();
  const canReorder = filterVal === "all" && !q;

  const filtered = posts.filter(p => {
    if (filterVal !== "all" && p.status !== filterVal) return false;
    if (q && !p.title.toLowerCase().includes(q)) return false;
    return true;
  });

  document.getElementById("tableCountPill").textContent = `${filtered.length}개`;
  document.getElementById("tableFooterInfo").textContent = `전체 ${total}개 중 1-${filtered.length}`;

  const tbody = document.getElementById("manageTableBody");
  tbody.innerHTML = filtered.map((p, idx) => `
    <tr class="manage-post-row ${canReorder ? "is-reorderable" : ""}" data-row-id="${p.id}" ${canReorder ? 'draggable="true"' : ""}>
      <td class="order-cell">
        <div class="order-controls">
          <span class="drag-handle" title="${canReorder ? "드래그해서 순서 변경" : "필터를 해제하면 순서 변경 가능"}" aria-hidden="true">⋮⋮</span>
          <span class="order-num">${idx + 1}</span>
          <div class="order-btn-group">
            <button type="button" class="btn-order" data-move-up="${p.id}" aria-label="${p.title} 위로 이동" ${!canReorder || idx === 0 ? "disabled" : ""}>▲</button>
            <button type="button" class="btn-order" data-move-down="${p.id}" aria-label="${p.title} 아래로 이동" ${!canReorder || idx === filtered.length - 1 ? "disabled" : ""}>▼</button>
          </div>
        </div>
      </td>
      <td>
        <div class="post-cell">
          ${p.thumb || p.image
            ? `<img src="${p.thumb || p.image}" alt="${p.title}" class="post-thumb" />`
            : `<div class="post-thumb-placeholder">${p.type === "video" ? "▶" : "▣"}</div>`
          }
          <div>
            <div class="post-cell-title">${p.title}${(p.isPoster || p.type === "poster") ? ` <span class="poster-pin-badge">포스터</span>` : ""}</div>
            <div class="post-cell-venue">${p.venue || "미지정"}</div>
          </div>
        </div>
      </td>
      <td>${p.type === "poster" ? `<span class="inline-photo-badge">${PHOTO_ICON_SVG(13)}<span>공연 포스터</span></span>` : (p.type === "video" ? "▶ 공연 영상" : `<span class="inline-photo-badge">${PHOTO_ICON_SVG(13)}<span>현장 사진</span></span>`)}</td>
      <td>${p.date}</td>
      <td><span class="views-cell" data-views-post-id="${p.id}">${(Number(todayPostViewsMap[p.id]) || 0).toLocaleString()} / <strong>${(Number(analytics.postTotal[p.id]) || 0).toLocaleString()}</strong></span></td>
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

  tbody.querySelectorAll("[data-move-up]").forEach(btn => {
    btn.addEventListener("click", () => reorderPostByDelta(btn.dataset.moveUp, -1));
  });

  tbody.querySelectorAll("[data-move-down]").forEach(btn => {
    btn.addEventListener("click", () => reorderPostByDelta(btn.dataset.moveDown, 1));
  });

  if (canReorder) {
    tbody.querySelectorAll("tr.manage-post-row").forEach(row => {
      row.addEventListener("dragstart", e => {
        if (e.target.closest("button, a, input")) {
          e.preventDefault();
          return;
        }
        dragPostId = row.dataset.rowId;
        row.classList.add("is-dragging");
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", dragPostId);
      });

      row.addEventListener("dragover", e => {
        e.preventDefault();
        if (dragPostId && dragPostId !== row.dataset.rowId) {
          row.classList.add("is-drop-target");
        }
      });

      row.addEventListener("dragleave", () => {
        row.classList.remove("is-drop-target");
      });

      row.addEventListener("drop", e => {
        e.preventDefault();
        row.classList.remove("is-drop-target");
        const srcId = dragPostId || e.dataTransfer.getData("text/plain");
        reorderPostToTarget(srcId, row.dataset.rowId);
        dragPostId = null;
      });

      row.addEventListener("dragend", () => {
        dragPostId = null;
        tbody.querySelectorAll("tr.manage-post-row").forEach(r => {
          r.classList.remove("is-dragging", "is-drop-target");
        });
      });
    });
  }

  tbody.querySelectorAll("[data-toggle-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = posts.find(p => p.id === btn.dataset.toggleId);
      if (!target) return;
      target.status = target.status === "published" ? "private" : "published";
      const idx = posts.indexOf(target);
      savePosts();
      upsertPostToSupabase(target, idx >= 0 ? idx : 0);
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
      deletePostFromSupabase(target.id);
      renderManage();
      renderArchive();
      showToast("게시물을 삭제했어요.");
    });
  });
}

document.getElementById("manageStatusFilter").addEventListener("change", renderManage);
document.getElementById("manageSearch").addEventListener("input", renderManage);

/* Create / Edit Form */
let dragSrcIdx = null;

function moveUploadedImage(fromIdx, toIdx) {
  if (fromIdx === toIdx || toIdx < 0 || toIdx >= uploadedImages.length) return;
  const [item] = uploadedImages.splice(fromIdx, 1);
  uploadedImages.splice(toIdx, 0, item);
  renderUploadGallery();
  syncAutoMeta();
}

function renderUploadGallery() {
  const grid = document.getElementById("uploadGalleryGrid");
  const header = document.getElementById("uploadMultiHeader");
  const count = document.getElementById("uploadMultiCount");
  const dropzoneEl = document.getElementById("uploadDropzone");
  if (!grid || !header || !count || !dropzoneEl) return;

  if (!uploadedImages.length) {
    grid.hidden = true;
    header.hidden = true;
    dropzoneEl.hidden = false;
    grid.innerHTML = "";
    return;
  }

  dropzoneEl.hidden = true;
  header.hidden = false;
  grid.hidden = false;
  count.textContent = `${uploadedImages.length}장 (드래그 또는 ‹ › 로 순서 변경 · 1번이 대표)`;
  grid.innerHTML = uploadedImages.map((src, idx) => `
    <div class="upload-thumb-item" draggable="true" data-idx="${idx}">
      <img src="${src}" alt="업로드 사진 ${idx + 1}" />
      ${idx === 0 ? `<span class="upload-cover-tag">대표</span>` : `<span class="upload-order-tag">${idx + 1}</span>`}
      <button type="button" class="upload-remove-btn" data-remove-idx="${idx}" aria-label="사진 삭제">×</button>
      <div class="upload-move-bar">
        <button type="button" class="upload-move-btn" data-move-from="${idx}" data-move-to="${idx - 1}" ${idx === 0 ? "disabled" : ""} aria-label="앞으로 이동">‹</button>
        <button type="button" class="upload-move-btn" data-move-from="${idx}" data-move-to="${idx + 1}" ${idx === uploadedImages.length - 1 ? "disabled" : ""} aria-label="뒤로 이동">›</button>
      </div>
    </div>
  `).join("");

  grid.querySelectorAll("[data-remove-idx]").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const idx = Number(btn.dataset.removeIdx);
      uploadedImages.splice(idx, 1);
      renderUploadGallery();
      syncAutoMeta();
    });
  });

  grid.querySelectorAll("[data-move-from]").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      moveUploadedImage(Number(btn.dataset.moveFrom), Number(btn.dataset.moveTo));
    });
  });

  grid.querySelectorAll(".upload-thumb-item").forEach(tile => {
    tile.addEventListener("dragstart", e => {
      dragSrcIdx = Number(tile.dataset.idx);
      tile.classList.add("dragging");
      e.dataTransfer.effectAllowed = "move";
    });
    tile.addEventListener("dragend", () => {
      tile.classList.remove("dragging");
      grid.querySelectorAll(".upload-thumb-item").forEach(el => el.classList.remove("drag-over"));
    });
    tile.addEventListener("dragover", e => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      tile.classList.add("drag-over");
    });
    tile.addEventListener("dragleave", () => {
      tile.classList.remove("drag-over");
    });
    tile.addEventListener("drop", e => {
      e.preventDefault();
      tile.classList.remove("drag-over");
      const toIdx = Number(tile.dataset.idx);
      if (dragSrcIdx !== null && dragSrcIdx !== toIdx) {
        moveUploadedImage(dragSrcIdx, toIdx);
      }
      dragSrcIdx = null;
    });
  });
}

function syncAutoMeta() {
  const typeEl = document.getElementById("inputType");
  const metaEl = document.getElementById("inputMeta");
  if (typeEl?.value === "photo" && uploadedImages.length > 0 && metaEl) {
    metaEl.value = `${uploadedImages.length}장`;
  }
}

function resetForm() {
  editingId = null;
  uploadedImages = [];
  uploadedVideoDataUrl = "";
  uploadedThumbDataUrl = "";
  document.getElementById("formEyebrow").innerHTML = "STUDIO &nbsp;/&nbsp; NEW POST";
  document.getElementById("formTitle").textContent = "새 게시물";
  document.getElementById("postForm").reset();
  renderUploadGallery();
  renderThumbPicker();
  setRadio("published");
}

function startEdit(id) {
  const p = posts.find(x => x.id === id);
  if (!p) return;
  editingId = id;
  if (Array.isArray(p.images) && p.images.length) {
    uploadedImages = [...p.images];
  } else if (p.image) {
    uploadedImages = [p.image];
  } else {
    uploadedImages = [];
  }
  uploadedThumbDataUrl = p.thumb || "";
  document.getElementById("formEyebrow").innerHTML = "STUDIO &nbsp;/&nbsp; EDIT POST";
  document.getElementById("formTitle").textContent = "게시물 수정";
  document.getElementById("inputTitle").value = p.title;
  document.getElementById("inputDate").value = p.date.replaceAll(".", "-");
  document.getElementById("inputVenue").value = p.venue || "";
  document.getElementById("inputType").value = p.type;
  document.getElementById("inputMeta").value = p.meta || "";
  document.getElementById("inputDesc").value = p.desc || "";
  const pinEl = document.getElementById("inputPinPoster");
  if (pinEl) pinEl.checked = !!(p.isPoster || p.type === "poster");
  const vu = document.getElementById("inputVideoUrl");
  if (vu) vu.value = p.videoUrl || "";
  setRadio(p.status === "private" ? "private" : "published");
  renderUploadGallery();
  renderThumbPicker();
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
document.getElementById("btnAddMorePhotos")?.addEventListener("click", () => inputFile.click());

function compressImageFile(file) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        const MAX = 920;
        let w = img.width;
        let h = img.height;
        if (w > MAX || h > MAX) {
          if (w >= h) {
            h = Math.round(h * (MAX / w));
            w = MAX;
          } else {
            w = Math.round(w * (MAX / h));
            h = MAX;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = () => resolve(ev.target.result);
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

let uploadedVideoDataUrl = "";
let uploadedThumbDataUrl = "";

function renderThumbPicker() {
  const imgEl = document.getElementById("thumbPreviewImg");
  const emptyEl = document.getElementById("thumbPreviewEmpty");
  const clearBtn = document.getElementById("btnClearThumb");
  const ytBtn = document.getElementById("btnUseYtThumb");
  const vuVal = document.getElementById("inputVideoUrl")?.value || "";
  const parsedVid = parseVideoUrl(vuVal);
  const ytThumb = parsedVid?.thumbUrl || "";

  if (ytBtn) ytBtn.hidden = !ytThumb;

  const previewSrc = uploadedThumbDataUrl || uploadedImages[0] || ytThumb || "";
  if (imgEl && emptyEl) {
    if (previewSrc) {
      imgEl.src = previewSrc;
      imgEl.hidden = false;
      emptyEl.hidden = true;
    } else {
      imgEl.src = "";
      imgEl.hidden = true;
      emptyEl.hidden = false;
    }
  }
  if (clearBtn) clearBtn.hidden = !uploadedThumbDataUrl;
}

document.getElementById("inputThumbFile")?.addEventListener("change", async e => {
  const f = e.target.files?.[0];
  if (!f || !f.type.startsWith("image/")) return;
  uploadedThumbDataUrl = await compressImageFile(f);
  e.target.value = "";
  renderThumbPicker();
  showToast("썸네일 이미지를 선택했어요!");
});

document.getElementById("btnUseYtThumb")?.addEventListener("click", () => {
  const vuVal = document.getElementById("inputVideoUrl")?.value || "";
  const parsed = parseVideoUrl(vuVal);
  if (parsed?.thumbUrl) {
    uploadedThumbDataUrl = parsed.thumbUrl;
    renderThumbPicker();
    showToast("유튜브 기본 썸네일로 설정했어요.");
  }
});

document.getElementById("btnClearThumb")?.addEventListener("click", () => {
  uploadedThumbDataUrl = "";
  renderThumbPicker();
  showToast("썸네일 선택을 초기화했어요.");
});

document.getElementById("inputVideoUrl")?.addEventListener("input", () => {
  renderThumbPicker();
});

function captureVideoFrame(file) {
  return new Promise(resolve => {
    try {
      const url = URL.createObjectURL(file);
      const video = document.createElement("video");
      video.muted = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.src = url;
      const done = dataUrl => {
        URL.revokeObjectURL(url);
        resolve(dataUrl || "");
      };
      video.addEventListener("loadeddata", () => {
        try {
          video.currentTime = Math.min(0.5, (video.duration || 1) / 4);
        } catch (err) {
          done("");
        }
      }, { once: true });
      video.addEventListener("seeked", () => {
        try {
          const canvas = document.createElement("canvas");
          const MAX = 920;
          let w = video.videoWidth || 640;
          let h = video.videoHeight || 360;
          if (w > MAX || h > MAX) {
            if (w >= h) { h = Math.round(h * (MAX / w)); w = MAX; }
            else { w = Math.round(w * (MAX / h)); h = MAX; }
          }
          canvas.width = w;
          canvas.height = h;
          canvas.getContext("2d").drawImage(video, 0, 0, w, h);
          done(canvas.toDataURL("image/jpeg", 0.78));
        } catch (err) {
          done("");
        }
      }, { once: true });
      video.addEventListener("error", () => done(""), { once: true });
      setTimeout(() => done(""), 3500);
    } catch (err) {
      resolve("");
    }
  });
}

// YouTube hqdefault / sddefault thumbnails are 4:3 frames with baked-in black bars
// above and below the 16:9 video (maxresdefault is already pure 16:9).
function isYouTubeLowResThumb(src) {
  return /\/vi\/[^/]+\/(?:hqdefault|sddefault)\.(?:jpe?g|webp|png)(?:\?|$)/i.test(String(src || ""));
}

function parseVideoUrl(raw) {
  let url = String(raw || "").trim();
  if (!url) return null;
  // Support pasted <iframe src="..."> embed snippets
  const iframeMatch = url.match(/<iframe[^>]+src=["']([^"']+)["']/i);
  if (iframeMatch) {
    url = iframeMatch[1].trim();
  }
  if (url.startsWith("data:video/")) {
    return { kind: "file", src: url, thumbUrl: "" };
  }
  // YouTube (handles watch?v=, watch?si=...&v=, youtu.be/, embed/, shorts/, live/, m.youtube.com)
  const ytMatch = url.match(/(?:youtube\.com\/(?:.*[?&]v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,15})/);
  if (ytMatch) {
    const id = ytMatch[1];
    return {
      kind: "youtube",
      embedUrl: `https://www.youtube.com/embed/${id}?rel=0`,
      thumbUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`
    };
  }
  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return {
      kind: "vimeo",
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
      thumbUrl: ""
    };
  }
  // Google Drive shared video link
  const gdriveMatch = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:.*&)?id=)([A-Za-z0-9_-]+)/);
  if (gdriveMatch) {
    return {
      kind: "embed",
      embedUrl: `https://drive.google.com/file/d/${gdriveMatch[1]}/preview`,
      thumbUrl: `https://drive.google.com/thumbnail?id=${gdriveMatch[1]}&sz=w1000`
    };
  }
  // Instagram Reel / Post / TV
  const igMatch = url.match(/instagram\.com\/(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/);
  if (igMatch) {
    const kind = igMatch[1] === "reels" ? "reel" : igMatch[1];
    return {
      kind: "embed",
      embedUrl: `https://www.instagram.com/${kind}/${igMatch[2]}/embed/`,
      thumbUrl: ""
    };
  }
  // TikTok
  const ttMatch = url.match(/tiktok\.com\/.*\/video\/(\d+)/);
  if (ttMatch) {
    return {
      kind: "embed",
      embedUrl: `https://www.tiktok.com/embed/v2/${ttMatch[1]}`,
      thumbUrl: ""
    };
  }
  // Direct video file URL
  if (/^https?:\/\//i.test(url) && /\.(mp4|webm|mov|m4v)(\?|$)/i.test(url)) {
    return { kind: "file", src: url, thumbUrl: "" };
  }
  return { kind: "external", src: url, thumbUrl: "" };
}

function readVideoFileAsDataUrl(file) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = ev => resolve(ev.target.result || "");
    reader.onerror = () => resolve("");
    reader.readAsDataURL(file);
  });
}

async function handleFiles(fileList) {
  const all = Array.from(fileList || []);
  const imgFiles = all.filter(f => f.type.startsWith("image/"));
  const vidFiles = all.filter(f => f.type.startsWith("video/"));

  if (!imgFiles.length && !vidFiles.length) {
    showToast("사진(JPG·PNG) 또는 영상(MP4) 파일을 선택해 주세요.");
    return;
  }

  for (const file of imgFiles) {
    const dataUrl = await compressImageFile(file);
    uploadedImages.push(dataUrl);
  }

  if (vidFiles.length) {
    const vf = vidFiles[0];
    const maxBytes = 3 * 1024 * 1024;
    if (vf.size > maxBytes) {
      showToast("영상이 3MB를 넘어 브라우저 저장이 어려워요. 위 '영상 링크'에 유튜브 주소를 넣어 주세요!");
    } else {
      uploadedVideoDataUrl = await readVideoFileAsDataUrl(vf);
      const typeSel = document.getElementById("inputType");
      if (typeSel) typeSel.value = "video";
      if (!uploadedThumbDataUrl) {
        const frame = await captureVideoFrame(vf);
        if (frame) uploadedThumbDataUrl = frame;
      }
      renderThumbPicker();
      showToast(`영상 '${vf.name}'을(를) 첨부했어요!`);
    }
  }

  inputFile.value = "";
  renderUploadGallery();
  syncAutoMeta();
  if (imgFiles.length && !vidFiles.length) {
    showToast(`${imgFiles.length}장을 추가했어요!`);
  }
}

inputFile.addEventListener("change", e => handleFiles(e.target.files));
dropzone.addEventListener("dragover", e => {
  e.preventDefault();
  dropzone.classList.add("dragover");
});
dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
dropzone.addEventListener("drop", e => {
  e.preventDefault();
  dropzone.classList.remove("dragover");
  handleFiles(e.dataTransfer.files);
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
  let meta = document.getElementById("inputMeta").value.trim();
  if (type === "photo" && !meta && uploadedImages.length > 0) {
    meta = `${uploadedImages.length}장`;
  }
  const desc = document.getElementById("inputDesc").value.trim();
  const checkedRadio = document.querySelector('input[name="status"]:checked');
  const status = statusOverride || (checkedRadio ? checkedRadio.value : "published");
  const rawVideoUrl = (document.getElementById("inputVideoUrl")?.value || "").trim();
  const finalVideoUrl = rawVideoUrl || uploadedVideoDataUrl || "";
  const parsedVid = parseVideoUrl(finalVideoUrl);
  const autoThumb = parsedVid?.thumbUrl || "";
  const cover = uploadedThumbDataUrl || uploadedImages[0] || autoThumb || "";

  const pinPoster = !!(document.getElementById("inputPinPoster")?.checked || type === "poster");
  if (pinPoster) {
    posts.forEach(p => { p.isPoster = false; });
  }

  if (editingId) {
    const idx = posts.findIndex(p => p.id === editingId);
    const target = idx >= 0 ? posts[idx] : null;
    if (target) {
      const nextVideoUrl = finalVideoUrl || (rawVideoUrl === "" ? "" : target.videoUrl || "");
      Object.assign(target, {
        title, date, venue, type, meta, desc, status,
        isPoster: pinPoster,
        videoUrl: nextVideoUrl,
        images: [...uploadedImages],
        image: cover || target.image,
        thumb: cover || target.thumb,
        preRenderedCard: cover ? false : target.preRenderedCard
      });
      if (pinPoster && idx > 0) {
        posts.splice(idx, 1);
        posts.unshift(target);
      }
    }
    showToast(pinPoster ? "공연 포스터로 맨 앞에 고정했어요!" : "게시물을 수정했어요.");
  } else {
    const newPost = {
      id: "p_" + Date.now(),
      title, date, venue, type, meta, desc, status,
      isPoster: pinPoster,
      videoUrl: finalVideoUrl,
      images: [...uploadedImages],
      image: cover,
      thumb: cover,
      preRenderedCard: false
    };
    posts.unshift(newPost);
    showToast(status === "draft" ? "임시저장했어요." : (pinPoster ? "공연 포스터로 맨 앞에 올렸어요!" : "새 게시물을 올렸어요!"));
  }
  if (pinPoster) lpActiveIndex = 0;

  uploadedVideoDataUrl = "";
  uploadedThumbDataUrl = "";
  const vuInput = document.getElementById("inputVideoUrl");
  if (vuInput) vuInput.value = "";
  renderThumbPicker();
  savePosts();
  syncAllPostsToSupabase();
  navigate("manage");
}

document.getElementById("postForm").addEventListener("submit", e => {
  e.preventDefault();
  submitPost();
});

document.getElementById("saveDraftBtn").addEventListener("click", () => {
  submitPost("draft");
});

/* Editorial Collage Modal & Lightbox */
const detailModal = document.getElementById("detailModal");
const lightboxModal = document.getElementById("lightboxModal");
const COLLAGE_VARIANTS = ["tile-sm", "tile-md", "tile-lg", "tile-tall", "tile-wide", "tile-sm-alt"];

function openLightbox(images, index) {
  lightboxImages = images;
  lightboxIndex = (index + images.length) % images.length;
  updateLightbox();
  lightboxModal.hidden = false;
}

function updateLightbox() {
  const img = document.getElementById("lightboxImg");
  const counter = document.getElementById("lightboxCounter");
  if (img) img.src = lightboxImages[lightboxIndex] || "";
  if (counter) counter.textContent = `${lightboxIndex + 1} / ${lightboxImages.length}`;
  document.getElementById("lightboxPrev").hidden = lightboxImages.length < 2;
  document.getElementById("lightboxNext").hidden = lightboxImages.length < 2;
}

document.getElementById("lightboxClose")?.addEventListener("click", () => lightboxModal.hidden = true);
document.getElementById("lightboxPrev")?.addEventListener("click", () => {
  lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
  updateLightbox();
});
document.getElementById("lightboxNext")?.addEventListener("click", () => {
  lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
  updateLightbox();
});
lightboxModal?.addEventListener("click", e => {
  if (e.target === lightboxModal) lightboxModal.hidden = true;
});
document.addEventListener("keydown", e => {
  if (!lightboxModal.hidden) {
    if (e.key === "Escape") lightboxModal.hidden = true;
    if (e.key === "ArrowLeft") document.getElementById("lightboxPrev").click();
    if (e.key === "ArrowRight") document.getElementById("lightboxNext").click();
  } else if (videoPlayerModal && !videoPlayerModal.hidden && e.key === "Escape") {
    closeCinemaModal();
  } else if (!detailModal.hidden && e.key === "Escape") {
    detailModal.hidden = true;
  }
});

function openModal(id) {
  const p = posts.find(x => x.id === id);
  if (!p) return;
  recordPostView(id);
  if (isAdmin()) renderManage();
  const gallery = (Array.isArray(p.images) && p.images.length)
    ? p.images
    : [p.thumb || p.image || "assets/hero-slide2-clean-bg.jpg"];

  const badgeEl = document.getElementById("modalBadge");
  if (p.type === "video") {
    badgeEl.textContent = `공연 영상${p.meta ? " · " + p.meta : ""}`;
  } else {
    badgeEl.innerHTML = `<span class="inline-photo-badge">${PHOTO_ICON_SVG(13)}<span>현장 사진${p.meta ? " · " + p.meta : ""}</span></span>`;
  }
  document.getElementById("modalDate").textContent = p.date;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalVenue").textContent = p.venue ? ` · ${p.venue}` : "";
  document.getElementById("modalDesc").textContent = p.desc || "DANBI와 함께 만든 공연 기록입니다.";

  const wall = document.getElementById("editorialCollage");
  const parsedVid = parseVideoUrl(p.videoUrl);
  let videoHtml = "";
  if (parsedVid) {
    if (parsedVid.kind === "youtube" || parsedVid.kind === "vimeo" || parsedVid.kind === "embed") {
      videoHtml = `<div class="modal-video-wrap"><iframe src="${parsedVid.embedUrl}" title="${p.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
    } else if (parsedVid.kind === "file") {
      videoHtml = `<div class="modal-video-wrap"><video src="${parsedVid.src}" controls playsinline preload="metadata"></video></div>`;
    } else if (parsedVid.kind === "external") {
      videoHtml = `<div class="modal-video-link-wrap"><a href="${parsedVid.src}" target="_blank" rel="noopener" class="modal-video-ext-btn">▶ 영상 열기</a></div>`;
    }
  }

  // Split into staggered horizontal brick rows (3 rows when 5+ photos, otherwise 1-2 balanced rows)
  const hasRealPhotos = Array.isArray(p.images) && p.images.length > 0;
  let photosHtml = "";
  if (!parsedVid || hasRealPhotos) {
    const rowCount = gallery.length >= 6 ? 3 : gallery.length >= 3 ? 2 : 1;
    const rows = Array.from({ length: rowCount }, () => []);
    gallery.forEach((src, idx) => {
      rows[idx % rowCount].push({ src, idx });
    });
    photosHtml = rows.map((items, rIdx) => `
      <div class="filmwall-row ${rIdx % 2 === 1 ? "offset" : ""}">
        ${items.map(item => `
          <button type="button" class="filmwall-tile" data-lb-idx="${item.idx}" aria-label="사진 ${item.idx + 1} 크게 보기">
            <img src="${item.src}" alt="${p.title} 사진 ${item.idx + 1}" />
          </button>
        `).join("")}
      </div>
    `).join("");
  }

  wall.innerHTML = videoHtml + photosHtml;

  detailModal.querySelectorAll("[data-lb-idx]").forEach(btn => {
    btn.addEventListener("click", () => openLightbox(gallery, Number(btn.dataset.lbIdx)));
  });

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
syncPostsFromSupabase();
