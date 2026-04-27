/* ===== i18n Translation System ===== */
(function initI18n() {
  const translations = {
    en: {
      'status': 'Available for work',
      'nav.about': 'About', 'nav.skills': 'Skills', 'nav.projects': 'Projects',
      'nav.journey': 'Journey', 'nav.contact': 'Contact',
      'hero.tag': 'Creative Developer',
      'hero.desc': 'I craft <span class="text-gradient">digital experiences</span> that blend aesthetics with engineering precision. Specializing in interactive interfaces, AI-powered applications, and systems that feel alive.',
      'hero.stat1': 'Years of Experience', 'hero.stat2': 'Projects Delivered', 'hero.stat3': 'Open Source Repos',
      'hero.btn1': 'View My Work', 'hero.btn2': 'Get In Touch', 'hero.scroll': 'Scroll',
      'about.title': 'About Me',
      'about.lead': "I'm a full-stack developer and creative technologist based in the digital frontier, passionate about building things that live on the intersection of <em>design</em> and <em>technology</em>.",
      'about.p1': "With a deep fascination for how humans interact with digital systems, I've spent the past several years exploring the boundaries between art and engineering. From building real-time 3D experiences with WebGL to architecting AI agent systems, I believe the best software doesn't just work — it <strong>inspires</strong>.",
      'about.p2': 'When I\'m not writing code, you\'ll find me exploring generative art, contributing to open-source projects, or experimenting with new interaction paradigms. I\'m driven by a simple philosophy: <span class="text-highlight">technology should amplify human creativity, not replace it.</span>',
      'about.loc.label': 'Location', 'about.loc.value': 'Global / Remote',
      'about.focus.label': 'Focus', 'about.focus.value': 'Full-Stack & AI',
      'about.passion.label': 'Passion', 'about.passion.value': 'Creative Tech',
      'about.lang.label': 'Languages',
      'skills.title': 'Skills & Tools',
      'skills.frontend': 'Frontend', 'skills.backend': 'Backend',
      'skills.ai': 'AI & ML', 'skills.creative': 'Creative',
      'skills.llm': 'LLM Integration', 'skills.agent': 'Agent Systems',
      'skills.genart': 'Generative Art', 'skills.shader': 'Shader Programming', 'skills.motion': 'Motion Design',
      'projects.title': 'Selected Projects',
      'projects.nexus.type': 'AI Platform',
      'projects.nexus.desc': 'An intelligent agent orchestration platform with MCP integration, RAG pipelines, and multi-model routing. Built to handle complex reasoning workflows with hybrid LLM/SLM architecture.',
      'projects.view': 'View Project', 'projects.source': 'Source',
      'projects.spatial.type': 'Interactive',
      'projects.spatial.desc': 'Gesture-controlled 3D spatial interface using MediaPipe hand tracking and Three.js. Navigate and manipulate 3D environments with natural hand movements.',
      'projects.pulse.type': 'Data Viz',
      'projects.pulse.desc': 'Real-time data visualization dashboard with GPU-accelerated particle systems. Transforms live data streams into mesmerizing visual narratives.',
      'projects.echo.type': 'Open Source',
      'projects.echo.desc': 'A lightweight, real-time communication protocol for distributed systems. Designed for edge computing with sub-millisecond latency guarantees.',
      'journey.title': 'Journey',
      'journey.t1.date': '2024 — Present', 'journey.t1.role': 'Independent Creative Technologist',
      'journey.t1.company': 'Freelance / Self-Directed',
      'journey.t1.desc': 'Building AI-powered products and immersive web experiences. Consulting for startups on technical architecture and creative direction. Contributing to the open-source ecosystem.',
      'journey.t2.role': 'Senior Full-Stack Engineer', 'journey.t2.company': 'Tech Startup',
      'journey.t2.desc': 'Led the frontend architecture of a B2B SaaS platform. Designed and implemented real-time collaboration features, reducing page load times by 60% through innovative caching strategies.',
      'journey.t3.role': 'Creative Developer', 'journey.t3.company': 'Digital Agency',
      'journey.t3.desc': 'Crafted award-winning interactive web experiences for global brands. Specialized in WebGL, generative art, and performance optimization for high-traffic campaigns.',
      'journey.t4.role': 'The Beginning', 'journey.t4.company': 'Self-Taught Developer',
      'journey.t4.desc': 'Wrote my first line of code and fell in love with the craft. Started with HTML/CSS, quickly moved to JavaScript, and never looked back. The journey of a thousand commits begins with a single push.',
      'contact.title': "Let's Connect",
      'contact.lead': "Got an interesting project? Looking for a creative collaborator? Or just want to say hi?<br>I'd love to hear from you.",
      'footer.text': 'Designed & Built by Breck Neo'
    },
    zh: {
      'status': '可接受工作邀约',
      'nav.about': '关于我', 'nav.skills': '技能', 'nav.projects': '项目',
      'nav.journey': '历程', 'nav.contact': '联系',
      'hero.tag': '创意开发者',
      'hero.desc': '我专注于打造融合美学与工程精度的<span class="text-gradient">数字体验</span>。擅长交互界面、AI 驱动应用，以及充满生命力的系统。',
      'hero.stat1': '年开发经验', 'hero.stat2': '交付项目', 'hero.stat3': '开源仓库',
      'hero.btn1': '查看作品', 'hero.btn2': '联系我', 'hero.scroll': '滑动',
      'about.title': '关于我',
      'about.lead': '我是一名全栈开发者和创意技术人，热衷于构建处于<em>设计</em>与<em>技术</em>交汇处的作品。',
      'about.p1': '我对人类与数字系统的交互方式有着深切的着迷，过去几年来一直在探索艺术与工程的边界。从构建 WebGL 实时 3D 体验到架构 AI 智能体系统，我始终相信最好的软件不仅仅是能用——它要能<strong>激发灵感</strong>。',
      'about.p2': '不写代码的时候，你会发现我在探索生成艺术、参与开源项目，或者尝试新的交互范式。我的理念很简单：<span class="text-highlight">技术应该放大人类的创造力，而非取代它。</span>',
      'about.loc.label': '地点', 'about.loc.value': '全球 / 远程',
      'about.focus.label': '方向', 'about.focus.value': '全栈 & AI',
      'about.passion.label': '热爱', 'about.passion.value': '创意科技',
      'about.lang.label': '语言',
      'skills.title': '技能 & 工具',
      'skills.frontend': '前端', 'skills.backend': '后端',
      'skills.ai': 'AI & 机器学习', 'skills.creative': '创意',
      'skills.llm': '大模型集成', 'skills.agent': '智能体系统',
      'skills.genart': '生成艺术', 'skills.shader': '着色器编程', 'skills.motion': '动效设计',
      'projects.title': '精选项目',
      'projects.nexus.type': 'AI 平台',
      'projects.nexus.desc': '一个智能体编排平台，集成 MCP 协议、RAG 管道和多模型路由。采用混合 LLM/SLM 架构，处理复杂推理工作流。',
      'projects.view': '查看项目', 'projects.source': '源码',
      'projects.spatial.type': '交互体验',
      'projects.spatial.desc': '基于 MediaPipe 手势追踪和 Three.js 的 3D 空间交互界面。通过自然手势导航和操控 3D 环境。',
      'projects.pulse.type': '数据可视化',
      'projects.pulse.desc': '实时数据可视化面板，采用 GPU 加速粒子系统。将实时数据流转化为迷人的视觉叙事。',
      'projects.echo.type': '开源项目',
      'projects.echo.desc': '轻量级实时通信协议，专为分布式系统设计。面向边缘计算，保证亚毫秒级延迟。',
      'journey.title': '历程',
      'journey.t1.date': '2024 — 至今', 'journey.t1.role': '独立创意技术人',
      'journey.t1.company': '自由职业 / 自主方向',
      'journey.t1.desc': '构建 AI 驱动的产品和沉浸式 Web 体验。为初创公司提供技术架构和创意方向咨询。积极参与开源生态。',
      'journey.t2.role': '高级全栈工程师', 'journey.t2.company': '科技初创',
      'journey.t2.desc': '主导 B2B SaaS 平台的前端架构。设计并实现实时协作功能，通过创新缓存策略将页面加载时间减少 60%。',
      'journey.t3.role': '创意开发者', 'journey.t3.company': '数字代理商',
      'journey.t3.desc': '为全球品牌打造获奖的交互式 Web 体验。专注于 WebGL、生成艺术和高流量活动的性能优化。',
      'journey.t4.role': '起点', 'journey.t4.company': '自学开发者',
      'journey.t4.desc': '写下第一行代码，从此爱上这门手艺。从 HTML/CSS 入门，快速转向 JavaScript，一发不可收拾。千里之行，始于第一次 push。',
      'contact.title': '联系我',
      'contact.lead': '有有趣的项目？寻找创意合作伙伴？或者只是想打个招呼？<br>期待你的来信。',
      'footer.text': '由 Breck Neo 设计并构建'
    }
  };

  let currentLang = 'zh';

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (el.getAttribute('data-i18n-html') === 'true') {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });
    // Update active state on toggle
    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === lang);
    });
    // Update page title
    document.title = lang === 'zh'
      ? 'Breck Neo — 创意开发者 & 数字匠人'
      : 'Breck Neo — Creative Developer & Digital Craftsman';
  }

  // Init: set active class on default lang
  applyLang('zh');

  // Toggle click
  document.getElementById('lang-toggle').addEventListener('click', () => {
    applyLang(currentLang === 'zh' ? 'en' : 'zh');
  });
})();

/* ===== Particle Canvas ===== */
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];
  const COUNT = 80;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.4 + 0.1
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(124,92,252,${p.alpha})`;
      ctx.fill();
    }
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(124,92,252,${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ===== Cursor Glow ===== */
(function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;
  let mx = -500, my = -500;
  document.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; });
  function update() {
    glow.style.left = mx + 'px';
    glow.style.top = my + 'px';
    requestAnimationFrame(update);
  }
  update();
})();

/* ===== Nav Scroll ===== */
(function initNav() {
  const nav = document.getElementById('main-nav');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section, #hero');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
    // Active link
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 200) current = s.id;
    });
    links.forEach(l => {
      l.classList.toggle('active', l.dataset.section === current);
    });
  });
})();

/* ===== Stat Counter ===== */
(function initCounters() {
  const nums = document.querySelectorAll('.stat-number[data-count]');
  let counted = false;

  function countUp() {
    if (counted) return;
    const trigger = window.innerHeight * 0.8;
    nums.forEach(el => {
      if (el.getBoundingClientRect().top < trigger) {
        counted = true;
        const target = parseInt(el.dataset.count);
        let current = 0;
        const step = Math.ceil(target / 40);
        const interval = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(interval); }
          el.textContent = current;
        }, 40);
      }
    });
  }
  window.addEventListener('scroll', countUp);
  countUp();
})();

/* ===== Scroll Reveal ===== */
(function initReveal() {
  // Add reveal class to animatable elements
  const selectors = [
    '.about-grid', '.skill-category', '.project-card',
    '.timeline-item', '.contact-content'
  ];
  document.querySelectorAll(selectors.join(',')).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4) * 0.1 + 's';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* ===== Smooth Scroll ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
