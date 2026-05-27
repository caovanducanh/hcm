import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="background-overlay"></div>
  
  <header class="hero">
    <div class="hero-content">
      <div class="badge">Tài liệu học tập</div>
      <h1 class="title">Tư tưởng Hồ Chí Minh về Nhà nước</h1>
      <p class="subtitle">Nhà nước của nhân dân, do nhân dân, vì nhân dân</p>
    </div>
  </header>

  <main class="container">
    <section class="card glass-effect fade-in">
      <h2>1. Giới thiệu chương</h2>
      <h3>Khái quát</h3>
      <p>Tư tưởng Hồ Chí Minh về Nhà nước là một bộ phận quan trọng trong hệ thống tư tưởng của Chủ tịch Hồ Chí Minh. Nội dung cốt lõi của tư tưởng này là xây dựng một Nhà nước: <strong>của nhân dân, do nhân dân, vì nhân dân.</strong></p>
      <p>Đây là kiểu Nhà nước mới, khác hoàn toàn với nhà nước phong kiến, nhà nước thực dân, các bộ máy thống trị áp bức bóc lột trước đây.</p>
      <div class="quote-box">
        <p>Theo Hồ Chí Minh: Nhà nước phải phục vụ nhân dân, lấy nhân dân làm gốc và mọi quyền lực đều thuộc về nhân dân.</p>
      </div>
    </section>

    <section class="card glass-effect fade-in">
      <h2>2. Bản chất của Nhà nước Việt Nam mới</h2>
      
      <div class="grid-2">
        <div class="sub-card hover-glow">
          <h3>2.1. Bản chất giai cấp công nhân</h3>
          <p>Hồ Chí Minh khẳng định Nhà nước Việt Nam mới mang bản chất giai cấp công nhân vì: do Đảng Cộng sản lãnh đạo, hoạt động theo mục tiêu xây dựng chủ nghĩa xã hội, lấy liên minh công – nông làm nền tảng.</p>
          <p class="highlight-text">Ý nghĩa: Điều này bảo đảm Nhà nước đi đúng định hướng cách mạng, chống áp bức bóc lột, bảo vệ quyền lợi nhân dân lao động.</p>
        </div>

        <div class="sub-card hover-glow">
          <h3>2.2. Tính nhân dân sâu sắc</h3>
          <p>Khác với nhà nước bóc lột trước đây, Nhà nước Việt Nam phục vụ lợi ích của đa số nhân dân, bảo vệ quyền lợi của người lao động, chăm lo đời sống của nhân dân.</p>
          <p>Nhân dân là chủ thể quyền lực, trực tiếp tham gia quản lý đất nước.</p>
          <p class="highlight-text">Ý nghĩa: Điều này thể hiện tính dân chủ rộng rãi của Nhà nước.</p>
        </div>

        <div class="sub-card full-width hover-glow">
          <h3>2.3. Tính dân tộc sâu sắc</h3>
          <p>Nhà nước Việt Nam ra đời từ cuộc đấu tranh giải phóng dân tộc. Mục tiêu: bảo vệ độc lập dân tộc, giữ vững chủ quyền quốc gia, phát triển đất nước.</p>
          <p class="highlight-text">Ý nghĩa: Nhà nước không phục vụ lợi ích của nước ngoài hay giai cấp thống trị mà phục vụ dân tộc Việt Nam.</p>
        </div>
      </div>
    </section>

    <section class="card glass-effect fade-in">
      <h2>3. Nhà nước của nhân dân, do nhân dân, vì nhân dân</h2>

      <div class="tabs">
        <div class="tab">
          <div class="tab-header">
            <span class="number">I</span>
            <h3>Nhà nước của nhân dân</h3>
          </div>
          <p><strong>Khái niệm:</strong> “Nhà nước của nhân dân” nghĩa là mọi quyền lực trong Nhà nước đều thuộc về nhân dân. Nhân dân là người chủ của đất nước, có quyền quyết định vận mệnh quốc gia.</p>
          <p><strong>Các quyền của nhân dân:</strong> Bầu cử, ứng cử, tham gia quản lý nhà nước, tham gia xây dựng pháp luật, kiểm tra và giám sát hoạt động của bộ máy nhà nước.</p>
          <div class="quote-box">
            <p>“Nước ta là nước dân chủ, địa vị cao nhất là dân.”</p>
          </div>
          <p class="section-title">So sánh với chế độ cũ:</p>
          <div class="comparison-table">
            <div class="row header">
              <div>Chế độ cũ</div>
              <div>Nhà nước mới</div>
            </div>
            <div class="row">
              <div>Vua là trung tâm quyền lực</div>
              <div class="positive">Nhân dân là chủ</div>
            </div>
            <div class="row">
              <div>Nhân dân bị trị</div>
              <div class="positive">Nhân dân làm chủ</div>
            </div>
            <div class="row">
              <div>Quyền lực thuộc giai cấp thống trị</div>
              <div class="positive">Quyền lực thuộc toàn dân</div>
            </div>
          </div>
        </div>

        <div class="tab">
          <div class="tab-header">
            <span class="number">II</span>
            <h3>Nhà nước do nhân dân</h3>
          </div>
          <p><strong>Khái niệm:</strong> “Do nhân dân” nghĩa là Nhà nước do dân lập ra, do dân tổ chức, do dân xây dựng và bảo vệ. Nhà nước được thành lập thông qua tổng tuyển cử, bầu cử dân chủ.</p>
          <p><strong>Vai trò của nhân dân:</strong> Đóng góp sức người, sức của, tham gia quản lý và bảo vệ đất nước. Điều này cho thấy nguồn gốc quyền lực nhà nước xuất phát từ nhân dân.</p>
          <p><strong>Quan điểm về cán bộ:</strong> Cán bộ là đầy tớ trung thành của nhân dân. Không được hách dịch, quan liêu, coi mình là “quan cách mạng”. Cán bộ phải gần dân, hiểu dân, học dân, có trách nhiệm với dân.</p>
        </div>

        <div class="tab">
          <div class="tab-header">
            <span class="number">III</span>
            <h3>Nhà nước vì nhân dân</h3>
          </div>
          <p><strong>Khái niệm:</strong> “Vì nhân dân” nghĩa là mục tiêu cao nhất của Nhà nước là phục vụ nhân dân. Mọi hoạt động của Nhà nước phải hướng tới lợi ích nhân dân, hạnh phúc của nhân dân, nâng cao đời sống nhân dân.</p>
          <p><strong>Mục tiêu:</strong> Nhà nước phải đem lại độc lập, tự do, dân chủ, cơm no áo ấm, hạnh phúc cho nhân dân.</p>
          <div class="quote-box">
            <p>“Nếu nước độc lập mà dân không hưởng hạnh phúc tự do, thì độc lập cũng chẳng có nghĩa lý gì.”</p>
          </div>
          <p><strong>Đạo đức cán bộ:</strong> Cần, kiệm, liêm, chính, chí công vô tư. Không được tham ô, lãng phí, lợi dụng chức quyền.</p>
        </div>
      </div>
    </section>

    <section class="card glass-effect fade-in">
      <h2>4. Xây dựng Nhà nước pháp quyền trong sạch, vững mạnh</h2>
      
      <div class="accordion">
        <div class="accordion-item hover-glow">
          <h3>I. Nhà nước quản lý xã hội bằng pháp luật</h3>
          <p>Hồ Chí Minh rất coi trọng pháp luật. Theo Người, pháp luật phải nghiêm minh, mọi người đều bình đẳng trước pháp luật, sống và làm việc theo Hiến pháp và pháp luật.</p>
          <p>Pháp luật phải nghiêm minh, công bằng, nhân đạo, giúp bảo vệ quyền lợi nhân dân, giữ ổn định xã hội, chống lạm quyền. Nhà nước cần nâng cao dân trí, giáo dục pháp luật, giúp nhân dân hiểu quyền và nghĩa vụ.</p>
        </div>
        <div class="accordion-item hover-glow">
          <h3>II. Kiểm soát quyền lực nhà nước</h3>
          <p>Quyền lực nếu không được kiểm soát sẽ dễ bị tha hóa. Do đó phải kiểm tra, giám sát quyền lực, chống lạm quyền.</p>
          <p>Nhân dân có quyền giám sát cán bộ, kiểm tra hoạt động của Nhà nước, góp ý xây dựng chính quyền. Hồ Chí Minh cũng yêu cầu phát huy phê bình, tự phê bình trong Đảng và Nhà nước để sửa chữa sai lầm, nâng cao chất lượng bộ máy nhà nước.</p>
        </div>
        <div class="accordion-item hover-glow">
          <h3>III. Phòng chống tiêu cực trong Nhà nước</h3>
          <p>Hồ Chí Minh coi tham ô, lãng phí, quan liêu là “giặc nội xâm”. Những căn bệnh này làm suy yếu Nhà nước, gây mất lòng tin nhân dân, cản trở sự phát triển đất nước.</p>
          <p><strong>Biện pháp:</strong> Rèn luyện đạo đức cách mạng, nêu gương cán bộ, tăng cường kiểm tra giám sát, dựa vào nhân dân để phát hiện tiêu cực, đấu tranh chống tham nhũng.</p>
        </div>
      </div>
    </section>

    <section class="card glass-effect fade-in">
      <h2>5. Vận dụng tư tưởng Hồ Chí Minh hiện nay</h2>
      <ul class="feature-list">
        <li class="hover-glow">
          <div class="icon-wrap">
            <span class="icon">🏛️</span>
          </div>
          <div>
            <strong>Xây dựng Nhà nước pháp quyền XHCN:</strong> Hoàn thiện hệ thống pháp luật, nâng cao hiệu quả quản lý, bảo đảm quyền dân chủ của nhân dân.
          </div>
        </li>
        <li class="hover-glow">
          <div class="icon-wrap">
            <span class="icon">⚖️</span>
          </div>
          <div>
            <strong>Chống tham nhũng và quan liêu:</strong> Minh bạch quyền lực, xử lý nghiêm tham nhũng, ngăn chặn lợi ích nhóm.
          </div>
        </li>
        <li class="hover-glow">
          <div class="icon-wrap">
            <span class="icon">👥</span>
          </div>
          <div>
            <strong>Xây dựng đội ngũ cán bộ:</strong> Cán bộ phải có đạo đức, có năng lực, gần dân, phục vụ nhân dân.
          </div>
        </li>
        <li class="hover-glow">
          <div class="icon-wrap">
            <span class="icon">🗣️</span>
          </div>
          <div>
            <strong>Phát huy dân chủ:</strong> Lắng nghe ý kiến nhân dân, phát huy quyền làm chủ, tăng cường giám sát xã hội.
          </div>
        </li>
      </ul>
    </section>

    <section class="card glass-effect fade-in emphasis">
      <h2>6. Ý nghĩa & Tổng kết</h2>
      <div class="summary-content">
        <div class="summary-col">
          <h3>Nội dung cốt lõi</h3>
          <p>Tư tưởng Hồ Chí Minh về Nhà nước nhấn mạnh: <strong>dân là chủ, dân làm chủ, Nhà nước phục vụ nhân dân, mọi quyền lực thuộc về nhân dân.</strong></p>
          <p>Nhà nước phải trong sạch, vững mạnh, dân chủ, gắn bó với nhân dân. Cán bộ là công bộc của dân, không được xa dân, phải phục vụ nhân dân.</p>
        </div>
        <div class="summary-col">
          <h3>Kết luận</h3>
          <p>Tư tưởng này là sự kết hợp giữa dân chủ và nhân văn, giữa quyền lực nhà nước và quyền làm chủ của nhân dân, giữa pháp luật và đạo đức cách mạng.</p>
          <p class="highlight-box">Đây là nền tảng quan trọng cho việc xây dựng Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam hiện nay.</p>
        </div>
      </div>
    </section>
  </main>
  
  <footer>
    <p>Tư tưởng Hồ Chí Minh về Nhà nước - Trình bày bởi Antigravity</p>
  </footer>

  <!-- Chatbot UI -->
  <button id="chatbot-toggle" class="chatbot-toggle">💬 Hỏi AI</button>
  <div id="chatbot-container" class="chatbot-container hidden">
    <div class="chatbot-header">
      <h3>Trợ lý ảo AI</h3>
      <button id="chatbot-close" class="chatbot-close">&times;</button>
    </div>
    <div id="chatbot-messages" class="chatbot-messages">
      <div class="message ai-message">Xin chào! Tôi là trợ lý AI. Bạn có câu hỏi nào về Tư tưởng Hồ Chí Minh về Nhà nước không?</div>
    </div>
    <div class="chatbot-input">
      <input type="text" id="chatbot-input-field" placeholder="Nhập câu hỏi..." />
      <button id="chatbot-send">Gửi</button>
    </div>
  </div>
`

// Chatbot Logic
const chatToggle = document.getElementById('chatbot-toggle');
const chatContainer = document.getElementById('chatbot-container');
const chatClose = document.getElementById('chatbot-close');
const chatInput = document.getElementById('chatbot-input-field');
const chatSend = document.getElementById('chatbot-send');
const chatMessages = document.getElementById('chatbot-messages');

let chatHistory = [
  { role: "system", content: "Bạn là một trợ lý ảo am hiểu về Tư tưởng Hồ Chí Minh về Nhà nước. QUAN TRỌNG: Bạn CHỈ ĐƯỢC PHÉP trả lời các câu hỏi liên quan đến chủ đề 'Tư tưởng Hồ Chí Minh về Nhà nước'. Nếu người dùng hỏi bất cứ vấn đề nào ngoài chủ đề này, hãy lịch sự từ chối và yêu cầu họ hỏi đúng trọng tâm." }
];

chatToggle.addEventListener('click', () => {
  chatContainer.classList.remove('hidden');
  chatToggle.classList.add('hidden');
});

chatClose.addEventListener('click', () => {
  chatContainer.classList.add('hidden');
  chatToggle.classList.remove('hidden');
});

async function sendMessage() {
  const userText = chatInput.value.trim();
  if (!userText) return;

  // Add user message to UI
  const userMsgEl = document.createElement('div');
  userMsgEl.className = 'message user-message';
  userMsgEl.textContent = userText;
  chatMessages.appendChild(userMsgEl);
  chatInput.value = '';
  chatMessages.scrollTop = chatMessages.scrollHeight;

  chatHistory.push({ role: "user", content: userText });

  // Add loading indicator
  const loadingEl = document.createElement('div');
  loadingEl.className = 'message ai-message loading';
  loadingEl.textContent = 'Đang suy nghĩ...';
  chatMessages.appendChild(loadingEl);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: chatHistory
      })
    });

    const data = await response.json();
    
    if (chatMessages.contains(loadingEl)) {
      chatMessages.removeChild(loadingEl);
    }

    if (!response.ok) {
      console.error("API Error Response:", data);
      throw new Error(data.error?.message || `Lỗi từ server: ${response.status}`);
    }

    if (data.choices && data.choices.length > 0) {
      const aiReply = data.choices[0].message.content;
      chatHistory.push({ role: "assistant", content: aiReply });
      
      const aiMsgEl = document.createElement('div');
      aiMsgEl.className = 'message ai-message';
      aiMsgEl.textContent = aiReply;
      chatMessages.appendChild(aiMsgEl);
    } else {
      throw new Error("Invalid response format");
    }
  } catch (err) {
    console.error(err);
    if (chatMessages.contains(loadingEl)) {
      chatMessages.removeChild(loadingEl);
    }
    const errorEl = document.createElement('div');
    errorEl.className = 'message ai-message error';
    errorEl.textContent = err.message || 'Đã có lỗi xảy ra. Vui lòng thử lại sau.';
    chatMessages.appendChild(errorEl);
  }
  
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

chatSend.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});

// Simple scroll animation observer
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
