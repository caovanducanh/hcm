import './style.css'

// ===================== HTML =====================
document.querySelector('#app').innerHTML = `
  <div id="loader">
    <div class="loader-inner">
      <div class="loader-star">★</div>
      <div class="loader-track"><div class="loader-fill"></div></div>
      <p>Đang tải...</p>
    </div>
  </div>

  <div id="progress-wrap"><div id="progress-bar"></div></div>

  <nav id="navbar">
    <a class="nav-brand" href="#hero">
      <span class="brand-star">★</span> TT Hồ Chí Minh
    </a>
    <ul class="nav-links" id="nav-links">
      <li><a href="#s-intro"   class="nl" data-s="s-intro">Giới thiệu</a></li>
      <li><a href="#s-nature"  class="nl" data-s="s-nature">Bản chất</a></li>
      <li><a href="#s-pillars" class="nl" data-s="s-pillars">Của – Do – Vì</a></li>
      <li><a href="#s-law"     class="nl" data-s="s-law">Pháp quyền</a></li>
      <li><a href="#s-apply"   class="nl" data-s="s-apply">Vận dụng</a></li>
      <li><a href="#s-end"     class="nl" data-s="s-end">Tổng kết</a></li>
    </ul>
  </nav>

  <!-- ===== HERO ===== -->
  <section id="hero">
    <canvas id="hero-canvas"></canvas>
    <div class="hero-content">
      <div class="hero-tag a1">✦ Học phần Tư tưởng Hồ Chí Minh ✦</div>
      <h1 class="hero-h1 a2">
        Nhà nước<br>
        <span class="grad-text">của – do – vì</span><br>
        Nhân Dân
      </h1>
      <p class="hero-sub a3">Nền tảng xây dựng Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam</p>
      <div class="hero-stats a4">
        <div class="hs"><div class="hs-n" data-count="7">0</div><div class="hs-l">Phần nội dung</div></div>
        <div class="hs-sep"></div>
        <div class="hs"><div class="hs-n" data-count="3">0</div><div class="hs-l">Trụ cột chính</div></div>
        <div class="hs-sep"></div>
        <div class="hs"><div class="hs-n" data-count="1945">0</div><div class="hs-l">Năm lập quốc</div></div>
      </div>
      <a class="hero-cta a5" href="#s-intro">Khám phá nội dung ↓</a>
    </div>
  </section>

  <!-- ===== S1: GIỚI THIỆU ===== -->
  <section class="sec" id="s-intro">
    <div class="sec-inner">
      <div class="sec-hd reveal">
        <span class="sec-num">01</span>
        <h2>Giới thiệu chương</h2>
      </div>
      <div class="intro-lay">
        <div class="intro-txt reveal">
          <p class="lead">Tư tưởng Hồ Chí Minh về Nhà nước là <strong>bộ phận quan trọng</strong> trong hệ thống tư tưởng của Chủ tịch Hồ Chí Minh. Nội dung cốt lõi là xây dựng một Nhà nước mới hoàn toàn, khác biệt với nhà nước phong kiến, thực dân và các bộ máy thống trị áp bức trước đây.</p>
        </div>
        <div class="intro-badges">
          <div class="ibadge reveal d1"><span class="ib-ico">👥</span><span>Của nhân dân</span></div>
          <div class="ibadge reveal d2"><span class="ib-ico">🗳️</span><span>Do nhân dân</span></div>
          <div class="ibadge reveal d3"><span class="ib-ico">❤️</span><span>Vì nhân dân</span></div>
        </div>
      </div>
      <blockquote class="pullq reveal">
        <span class="pq-mark">"</span>
        <p>Nhà nước phải phục vụ nhân dân, lấy nhân dân làm gốc và mọi quyền lực đều thuộc về nhân dân.</p>
        <cite>— Hồ Chí Minh</cite>
      </blockquote>

      <div class="img-gallery reveal" aria-label="Hình ảnh tư liệu">
        <div class="ig-hd">
          <h3>Hình ảnh tư liệu</h3>
          <p class="ig-sub">Bấm vào ảnh để xem rõ hơn</p>
        </div>
        <div class="ig-grid" id="ig-grid"></div>
      </div>
    </div>
  </section>

  <!-- ===== S2: BẢN CHẤT ===== -->
  <section class="sec sec-alt" id="s-nature">
    <div class="sec-inner">
      <div class="sec-hd reveal">
        <span class="sec-num">02</span>
        <h2>Bản chất của Nhà nước Việt Nam mới</h2>
      </div>
      <div class="nat-grid">
        <div class="nat-card reveal d1">
          <div class="nc-badge">2.1</div>
          <div class="nc-ico">🏭</div>
          <h3>Bản chất giai cấp công nhân</h3>
          <ul>
            <li>Do Đảng Cộng sản lãnh đạo</li>
            <li>Xây dựng chủ nghĩa xã hội</li>
            <li>Liên minh công – nông làm nền tảng</li>
          </ul>
          <div class="nc-foot">Đảm bảo định hướng cách mạng đúng đắn</div>
        </div>
        <div class="nat-card reveal d2">
          <div class="nc-badge">2.2</div>
          <div class="nc-ico">🤝</div>
          <h3>Tính nhân dân sâu sắc</h3>
          <ul>
            <li>Phục vụ lợi ích đa số nhân dân</li>
            <li>Bảo vệ quyền lợi người lao động</li>
            <li>Nhân dân là chủ thể quyền lực</li>
            <li>Trực tiếp tham gia quản lý đất nước</li>
          </ul>
          <div class="nc-foot">Thể hiện tính dân chủ rộng rãi</div>
        </div>
        <div class="nat-card reveal d3">
          <div class="nc-badge">2.3</div>
          <div class="nc-ico">🇻🇳</div>
          <h3>Tính dân tộc sâu sắc</h3>
          <ul>
            <li>Ra đời từ đấu tranh giải phóng</li>
            <li>Bảo vệ độc lập, chủ quyền quốc gia</li>
            <li>Phục vụ dân tộc Việt Nam</li>
          </ul>
          <div class="nc-foot">Không phục vụ lợi ích nước ngoài</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== S3: CỦA – DO – VÌ ===== -->
  <section class="sec" id="s-pillars">
    <div class="sec-inner">
      <div class="sec-hd reveal">
        <span class="sec-num">03</span>
        <h2>Nhà nước <span class="grad-text">của – do – vì</span> nhân dân</h2>
      </div>
      <div class="tab-nav reveal">
        <button class="tnav-btn active" data-target="tp1"><span>👥</span> Của nhân dân</button>
        <button class="tnav-btn" data-target="tp2"><span>🗳️</span> Do nhân dân</button>
        <button class="tnav-btn" data-target="tp3"><span>❤️</span> Vì nhân dân</button>
      </div>

      <div class="tab-panel active" id="tp1">
        <div class="tp-grid">
          <div class="tp-left">
            <h3>Mọi quyền lực thuộc về nhân dân</h3>
            <p>Nhân dân là người chủ của đất nước, có quyền quyết định vận mệnh quốc gia.</p>
            <div class="chips">
              <div class="chip">🗳️ Bầu cử & ứng cử</div>
              <div class="chip">🏛️ Quản lý nhà nước</div>
              <div class="chip">📜 Xây dựng pháp luật</div>
              <div class="chip">🔍 Kiểm tra & giám sát</div>
            </div>
            <blockquote class="ibq">"Nước ta là nước dân chủ, địa vị cao nhất là dân."</blockquote>
          </div>
          <div class="tp-right">
            <h4>So sánh chế độ</h4>
            <div class="cmp-tbl">
              <div class="cmp-row hdr"><div>Chế độ cũ</div><div>Nhà nước mới</div></div>
              <div class="cmp-row"><div>Vua là trung tâm quyền lực</div><div class="pos">✅ Nhân dân là chủ</div></div>
              <div class="cmp-row"><div>Nhân dân bị trị</div><div class="pos">✅ Nhân dân làm chủ</div></div>
              <div class="cmp-row"><div>Quyền lực giai cấp thống trị</div><div class="pos">✅ Quyền lực toàn dân</div></div>
            </div>
          </div>
        </div>
      </div>

      <div class="tab-panel" id="tp2">
        <div class="tp-grid single">
          <div class="tp-left full">
            <h3>Nhà nước do dân lập ra, tổ chức và bảo vệ</h3>
            <p>Thành lập qua <strong>tổng tuyển cử</strong>, <strong>bầu cử dân chủ</strong>. Nguồn gốc quyền lực xuất phát từ nhân dân.</p>
            <div class="chips">
              <div class="chip">💪 Đóng góp sức người, sức của</div>
              <div class="chip">🏗️ Tham gia quản lý, bảo vệ đất nước</div>
            </div>
            <div class="canbo-box">
              <h4>Quan điểm về cán bộ</h4>
              <p>Cán bộ là <strong>đầy tớ trung thành</strong> của nhân dân. Không được hách dịch, quan liêu, coi mình là "quan cách mạng".</p>
              <div class="cb-split">
                <div class="cb-col must">
                  <div class="cb-ttl">✅ Phải</div>
                  <ul><li>Gần dân</li><li>Hiểu dân</li><li>Học dân</li><li>Có trách nhiệm với dân</li></ul>
                </div>
                <div class="cb-col must-not">
                  <div class="cb-ttl">❌ Không được</div>
                  <ul><li>Hách dịch</li><li>Quan liêu</li><li>Coi mình là "quan cách mạng"</li></ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="tab-panel" id="tp3">
        <div class="tp-grid single">
          <div class="tp-left full">
            <h3>Mục tiêu cao nhất: Phục vụ nhân dân</h3>
            <p>Mọi hoạt động của Nhà nước phải hướng tới lợi ích, hạnh phúc và nâng cao đời sống của nhân dân.</p>
            <div class="goals-row">
              <div class="goal-chip">🕊️ Độc lập</div>
              <div class="goal-chip">🗽 Tự do</div>
              <div class="goal-chip">🗳️ Dân chủ</div>
              <div class="goal-chip">🍚 Cơm no áo ấm</div>
              <div class="goal-chip">😊 Hạnh phúc</div>
            </div>
            <blockquote class="ibq red">"Nếu nước độc lập mà dân không hưởng hạnh phúc tự do, thì độc lập cũng chẳng có nghĩa lý gì."</blockquote>
            <div class="virtues-box">
              <h4>Đạo đức cán bộ: <em>Cần – Kiệm – Liêm – Chính – Chí công vô tư</em></h4>
              <p>Không được tham ô, lãng phí, lợi dụng chức quyền.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== S4: PHÁP QUYỀN ===== -->
  <section class="sec sec-alt" id="s-law">
    <div class="sec-inner">
      <div class="sec-hd reveal">
        <span class="sec-num">04</span>
        <h2>Xây dựng Nhà nước pháp quyền trong sạch, vững mạnh</h2>
      </div>
      <div class="law-grid">
        <div class="law-card reveal d1">
          <div class="lc-rom">I</div>
          <h3>Quản lý bằng pháp luật</h3>
          <p>Pháp luật phải <strong>nghiêm minh, công bằng, nhân đạo</strong>. Mọi người bình đẳng trước pháp luật.</p>
          <ul class="tick">
            <li>Bảo vệ quyền lợi nhân dân</li>
            <li>Giữ ổn định xã hội</li>
            <li>Chống lạm quyền</li>
            <li>Nâng cao dân trí pháp luật</li>
          </ul>
        </div>
        <div class="law-card reveal d2">
          <div class="lc-rom">II</div>
          <h3>Kiểm soát quyền lực</h3>
          <p>Quyền lực không kiểm soát dễ bị <strong>tha hóa</strong>. Nhân dân phải giám sát, góp ý xây dựng chính quyền.</p>
          <ul class="tick">
            <li>Kiểm tra, giám sát quyền lực</li>
            <li>Phê bình và tự phê bình</li>
            <li>Sửa chữa sai lầm kịp thời</li>
          </ul>
        </div>
        <div class="law-card danger-lc reveal d3">
          <div class="lc-rom red-rom">III</div>
          <h3>Phòng chống tiêu cực</h3>
          <div class="giac-tag">⚔️ "Giặc nội xâm"</div>
          <p>Tham ô · Lãng phí · Quan liêu làm suy yếu Nhà nước, gây mất lòng tin nhân dân.</p>
          <ul class="tick">
            <li>Rèn luyện đạo đức cách mạng</li>
            <li>Nêu gương – nói đi đôi với làm</li>
            <li>Thanh tra, kiểm tra thường xuyên</li>
            <li>Dựa vào nhân dân phát hiện tiêu cực</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== S5: VẬN DỤNG ===== -->
  <section class="sec" id="s-apply">
    <div class="sec-inner">
      <div class="sec-hd reveal">
        <span class="sec-num">05</span>
        <h2>Vận dụng tư tưởng Hồ Chí Minh hiện nay</h2>
      </div>
      <div class="apply-grid">
        <div class="aitem reveal d1">
          <div class="aitem-ico">🏛️</div>
          <div class="aitem-body">
            <h3>Xây dựng Nhà nước pháp quyền XHCN</h3>
            <p>Hoàn thiện hệ thống pháp luật, nâng cao hiệu quả quản lý, bảo đảm quyền dân chủ của nhân dân.</p>
          </div>
        </div>
        <div class="aitem reveal d2">
          <div class="aitem-ico">⚖️</div>
          <div class="aitem-body">
            <h3>Chống tham nhũng và quan liêu</h3>
            <p>Minh bạch quyền lực, xử lý nghiêm tham nhũng, ngăn chặn lợi ích nhóm.</p>
          </div>
        </div>
        <div class="aitem reveal d3">
          <div class="aitem-ico">👨‍💼</div>
          <div class="aitem-body">
            <h3>Xây dựng đội ngũ cán bộ</h3>
            <p>Cán bộ phải có đạo đức, có năng lực, gần dân và tận tụy phục vụ nhân dân.</p>
          </div>
        </div>
        <div class="aitem reveal d4">
          <div class="aitem-ico">🗣️</div>
          <div class="aitem-body">
            <h3>Phát huy dân chủ</h3>
            <p>Lắng nghe ý kiến nhân dân, phát huy quyền làm chủ, tăng cường giám sát xã hội.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== S6+7: TỔNG KẾT ===== -->
  <section class="sec sec-alt" id="s-end">
    <div class="sec-inner">
      <div class="sec-hd reveal">
        <span class="sec-num">06–07</span>
        <h2>Ý nghĩa & Tổng kết</h2>
      </div>
      <div class="end-cards">
        <div class="ecard reveal d1">
          <div class="ecard-n">1</div>
          <h3>Khẳng định vai trò nhân dân</h3>
          <p>Nhân dân là chủ đất nước, là nền tảng sức mạnh của Nhà nước.</p>
        </div>
        <div class="ecard reveal d2">
          <div class="ecard-n">2</div>
          <h3>Xây dựng nền dân chủ mới</h3>
          <p>Nhà nước phục vụ nhân dân, không áp bức bóc lột, bảo đảm quyền con người.</p>
        </div>
        <div class="ecard reveal d3">
          <div class="ecard-n">3</div>
          <h3>Giá trị thực tiễn hiện nay</h3>
          <p>Tư tưởng vẫn nguyên giá trị trong xây dựng pháp quyền, chống tham nhũng, phát huy dân chủ.</p>
        </div>
      </div>
      <div class="final-box reveal">
        <div class="fb-label">✦ Kết luận ✦</div>
        <div class="fb-body">
          <p>Tư tưởng Hồ Chí Minh về Nhà nước là sự kết hợp giữa <strong>dân chủ và nhân văn</strong>, giữa quyền lực nhà nước và quyền làm chủ của nhân dân, giữa <strong>pháp luật và đạo đức cách mạng</strong>.</p>
          <p class="fb-final">Đây là nền tảng quan trọng cho việc xây dựng <strong>Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam</strong> hiện nay.</p>
        </div>
      </div>
    </div>
  </section>

  <footer id="site-footer">
    <div class="sf-inner">
      <div class="sf-star">★</div>
      <p>Tư tưởng Hồ Chí Minh về Nhà nước của dân, do dân, vì dân</p>
      <p class="sf-sub">Bài thuyết trình học phần Tư tưởng Hồ Chí Minh</p>
    </div>
  </footer>

  <!-- CHATBOT -->
  <button id="chatbot-toggle" class="chatbot-toggle">💬 Hỏi AI</button>
  <div id="chatbot-container" class="chatbot-container hidden">
    <div class="chatbot-header">
      <div class="ch-left">
        <div class="ch-ava">🤖</div>
        <div>
          <div class="ch-name">Trợ lý AI</div>
          <div class="ch-sub">Chuyên về TT Hồ Chí Minh</div>
        </div>
      </div>
      <button id="chatbot-close" class="chatbot-close">✕</button>
    </div>
    <div id="chatbot-messages" class="chatbot-messages">
      <div class="message ai-msg">Xin chào! Tôi là trợ lý AI chuyên về <strong>Tư tưởng Hồ Chí Minh về Nhà nước</strong>. Hãy đặt câu hỏi! 🏛️</div>
    </div>
    <div class="chatbot-input-row">
      <input type="text" id="chatbot-input-field" placeholder="Hỏi về tư tưởng Hồ Chí Minh..." />
      <button id="chatbot-send">➤</button>
    </div>
  </div>

  <!-- LIGHTBOX (GALLERY) -->
  <div id="lightbox" class="lightbox hidden" aria-hidden="true">
    <div class="lb-backdrop" data-lb-close></div>
    <div class="lb-panel" role="dialog" aria-modal="true" aria-label="Xem ảnh">
      <button class="lb-close" type="button" aria-label="Đóng" data-lb-close>✕</button>
      <button class="lb-nav lb-prev" type="button" aria-label="Ảnh trước">‹</button>
      <figure class="lb-fig">
        <img id="lb-img" class="lb-img" alt="" />
        <figcaption id="lb-cap" class="lb-cap"></figcaption>
      </figure>
      <button class="lb-nav lb-next" type="button" aria-label="Ảnh sau">›</button>
    </div>
  </div>
`

// ===================== GALLERY (3 ẢNH) =====================
const galleryItems = [
  {
    src: '/hcm-1.jpg',
    alt: 'Ảnh tư liệu 1',
    caption: 'Ảnh tư liệu 1'
  },
  {
    src: '/hcm-2.jpg',
    alt: 'Ảnh tư liệu 2',
    caption: 'Ảnh tư liệu 2'
  },
  {
    src: '/hcm-3.jpg',
    alt: 'Ảnh tư liệu 3',
    caption: 'Ảnh tư liệu 3'
  }
]

const igGrid = document.getElementById('ig-grid')
const lightbox = document.getElementById('lightbox')
const lbImg = document.getElementById('lb-img')
const lbCap = document.getElementById('lb-cap')
const lbPrev = lightbox.querySelector('.lb-prev')
const lbNext = lightbox.querySelector('.lb-next')

let lbIndex = 0
let lastFocusEl = null

function renderGallery() {
  if (!igGrid) return
  igGrid.innerHTML = galleryItems
    .map(
      (it, idx) => `
        <button class="ig-item" type="button" data-idx="${idx}" aria-label="Mở ${it.caption}">
          <img class="ig-img" src="${it.src}" alt="${it.alt}" loading="lazy" />
          <span class="ig-cap">${it.caption}</span>
        </button>
      `
    )
    .join('')
}

function setLightbox(index) {
  const safeIndex = (index + galleryItems.length) % galleryItems.length
  lbIndex = safeIndex
  const it = galleryItems[safeIndex]
  lbImg.src = it.src
  lbImg.alt = it.alt
  lbCap.textContent = it.caption
}

function openLightbox(index, focusReturnEl) {
  if (!lightbox) return
  lastFocusEl = focusReturnEl || document.activeElement
  setLightbox(index)
  lightbox.classList.remove('hidden')
  lightbox.setAttribute('aria-hidden', 'false')
  document.body.classList.add('no-scroll')
  lbPrev?.focus()
}

function closeLightbox() {
  if (!lightbox) return
  lightbox.classList.add('hidden')
  lightbox.setAttribute('aria-hidden', 'true')
  document.body.classList.remove('no-scroll')
  if (lastFocusEl && typeof lastFocusEl.focus === 'function') lastFocusEl.focus()
}

renderGallery()

igGrid?.addEventListener('click', (e) => {
  const btn = e.target?.closest?.('.ig-item')
  if (!btn) return
  const idx = Number(btn.dataset.idx)
  if (!Number.isFinite(idx)) return
  openLightbox(idx, btn)
})

lightbox?.addEventListener('click', (e) => {
  if (e.target?.closest?.('[data-lb-close]')) closeLightbox()
})

lbPrev?.addEventListener('click', () => setLightbox(lbIndex - 1))
lbNext?.addEventListener('click', () => setLightbox(lbIndex + 1))

window.addEventListener('keydown', (e) => {
  if (!lightbox || lightbox.classList.contains('hidden')) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowLeft') setLightbox(lbIndex - 1)
  if (e.key === 'ArrowRight') setLightbox(lbIndex + 1)
})

// ===================== LOADER =====================
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader')
    loader.classList.add('done')
  }, 800)
})

// ===================== HERO CANVAS =====================
const canvas = document.getElementById('hero-canvas')
const ctx = canvas.getContext('2d')
let particles = []

function resizeCanvas() {
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
}
resizeCanvas()
window.addEventListener('resize', resizeCanvas)

class Particle {
  constructor() { this.reset() }
  reset() {
    this.x = Math.random() * canvas.width
    this.y = Math.random() * canvas.height
    this.r = Math.random() * 1.5 + 0.3
    this.vx = (Math.random() - 0.5) * 0.3
    this.vy = (Math.random() - 0.5) * 0.3
    this.alpha = Math.random() * 0.6 + 0.1
    this.color = Math.random() > 0.7 ? '#c8963e' : '#ffffff'
  }
  update() {
    this.x += this.vx
    this.y += this.vy
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset()
  }
  draw() {
    ctx.globalAlpha = this.alpha
    ctx.fillStyle = this.color
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
    ctx.fill()
  }
}

for (let i = 0; i < 120; i++) particles.push(new Particle())

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  particles.forEach(p => { p.update(); p.draw() })
  ctx.globalAlpha = 1
  requestAnimationFrame(animateCanvas)
}
animateCanvas()

// ===================== SCROLL PROGRESS =====================
const progressBar = document.getElementById('progress-bar')
window.addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - window.innerHeight
  const pct = (window.scrollY / total) * 100
  progressBar.style.width = pct + '%'
})

// ===================== NAVBAR SCROLL =====================
const navbar = document.getElementById('navbar')
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60)
})

// ===================== ACTIVE NAV LINK =====================
const sections = document.querySelectorAll('.sec, section[id]')
const navLinks = document.querySelectorAll('.nl')
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'))
      const active = document.querySelector(`.nl[data-s="${e.target.id}"]`)
      if (active) active.classList.add('active')
    }
  })
}, { threshold: 0.4 })
sections.forEach(s => observer.observe(s))

// ===================== REVEAL ON SCROLL =====================
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible')
    }
  })
}, { threshold: 0.1 })
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el))

// ===================== COUNT UP =====================
const countObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = parseInt(e.target.dataset.count)
      let current = 0
      const step = Math.ceil(target / 60)
      const timer = setInterval(() => {
        current = Math.min(current + step, target)
        e.target.textContent = current.toLocaleString()
        if (current >= target) clearInterval(timer)
      }, 25)
      countObs.unobserve(e.target)
    }
  })
}, { threshold: 0.5 })
document.querySelectorAll('.hs-n').forEach(el => countObs.observe(el))

// ===================== TABS =====================
document.querySelectorAll('.tnav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tnav-btn').forEach(b => b.classList.remove('active'))
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'))
    btn.classList.add('active')
    const target = document.getElementById(btn.dataset.target)
    if (target) target.classList.add('active')
  })
})

// ===================== CHATBOT =====================
const chatToggle = document.getElementById('chatbot-toggle')
const chatContainer = document.getElementById('chatbot-container')
const chatClose = document.getElementById('chatbot-close')
const chatInput = document.getElementById('chatbot-input-field')
const chatSend = document.getElementById('chatbot-send')
const chatMessages = document.getElementById('chatbot-messages')

let chatHistory = [
  {
    role: "system",
    content: "Bạn là một trợ lý ảo chuyên sâu về Tư tưởng Hồ Chí Minh về Nhà nước. QUAN TRỌNG: Bạn CHỈ ĐƯỢC PHÉP trả lời các câu hỏi liên quan đến chủ đề 'Tư tưởng Hồ Chí Minh về Nhà nước', bao gồm: bản chất nhà nước, nhà nước của/do/vì nhân dân, nhà nước pháp quyền, phòng chống tham nhũng quan liêu, vận dụng tư tưởng HCM hiện nay. Trả lời bằng tiếng Việt, rõ ràng, ngắn gọn. Nếu người dùng hỏi ngoài chủ đề, lịch sự từ chối và nhắc họ hỏi đúng chủ đề."
  }
]

chatToggle.addEventListener('click', () => {
  chatContainer.classList.remove('hidden')
  chatToggle.style.display = 'none'
})
chatClose.addEventListener('click', () => {
  chatContainer.classList.add('hidden')
  chatToggle.style.display = 'flex'
})

function typewriterText(el, text) {
  const units = Array.from(text || '')
  const total = units.length
  if (!total) {
    el.textContent = ''
    return Promise.resolve()
  }

  // Tune speed so long answers don't take forever
  const charsPerTick = total > 1600 ? 6 : total > 900 ? 5 : total > 450 ? 4 : total > 220 ? 3 : 2
  const delayMs = total > 1600 ? 10 : total > 900 ? 12 : 14

  el.textContent = ''
  let i = 0
  return new Promise((resolve) => {
    const timer = setInterval(() => {
      if (!el.isConnected) {
        clearInterval(timer)
        resolve()
        return
      }
      el.textContent += units.slice(i, i + charsPerTick).join('')
      i += charsPerTick
      chatMessages.scrollTop = chatMessages.scrollHeight
      if (i >= total) {
        clearInterval(timer)
        resolve()
      }
    }, delayMs)
  })
}

async function sendMessage() {
  const text = chatInput.value.trim()
  if (!text) return

  const userEl = document.createElement('div')
  userEl.className = 'message user-msg'
  userEl.textContent = text
  chatMessages.appendChild(userEl)
  chatInput.value = ''
  chatMessages.scrollTop = chatMessages.scrollHeight

  chatHistory.push({ role: 'user', content: text })

  const loadEl = document.createElement('div')
  loadEl.className = 'message ai-msg loading'
  loadEl.innerHTML = '<span></span><span></span><span></span>'
  chatMessages.appendChild(loadEl)
  chatMessages.scrollTop = chatMessages.scrollHeight

  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
      },
      body: JSON.stringify({ model: 'llama-3.1-8b-instant', messages: chatHistory })
    })

    const data = await res.json()
    if (chatMessages.contains(loadEl)) chatMessages.removeChild(loadEl)

    if (!res.ok) throw new Error(data.error?.message || `Lỗi ${res.status}`)

    const reply = data.choices?.[0]?.message?.content
    if (!reply) throw new Error('Phản hồi không hợp lệ')

    chatHistory.push({ role: 'assistant', content: reply })
    const aiEl = document.createElement('div')
    aiEl.className = 'message ai-msg'
    chatMessages.appendChild(aiEl)
    await typewriterText(aiEl, reply)
  } catch (err) {
    if (chatMessages.contains(loadEl)) chatMessages.removeChild(loadEl)
    const errEl = document.createElement('div')
    errEl.className = 'message ai-msg err-msg'
    errEl.textContent = err.message || 'Đã có lỗi. Vui lòng thử lại.'
    chatMessages.appendChild(errEl)
  }
  chatMessages.scrollTop = chatMessages.scrollHeight
}

chatSend.addEventListener('click', sendMessage)
chatInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage() })
