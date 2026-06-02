import { useState, useEffect, useRef, useCallback } from "react";

/* ─── Data ─── */
const NAV = ["About", "Skills", "Projects", "Certifications", "Contact"];

const SKILLS = {
  Languages: ["Python", "Java", "JavaScript", "C", "R"],
  Frontend: ["React.js", "Responsive Web Design", "Bootstrap"],
  "Tools & DB": ["SQL", "Git", "GitHub"],
  "Core Subjects": ["DSA", "DBMS", "OOPs", "Operating Systems", "Computer Networking"],
  Interpersonal: ["Adaptability", "Communication", "Problem Solving"],
};

const SKILL_LEVELS = {
  Python: 85, Java: 80, JavaScript: 82, C: 70, R: 65,
  "React.js": 80, "Responsive Web Design": 78, Bootstrap: 75,
  SQL: 75, Git: 80, GitHub: 80,
  DSA: 72, DBMS: 70, OOPs: 78, "Operating Systems": 68, "Computer Networking": 65,
  Adaptability: 90, Communication: 88, "Problem Solving": 85,
};

const PROJECTS = [
  {
    title: "AI PDF Chatbot",
    subtitle: "LLM-Based Document Q&A System",
    period: "Apr 2026 – Jul 2026",
    desc: "Built an AI-powered chatbot for interacting with PDF documents using LLM-based semantic search and document retrieval. Enabled accurate question answering through PDF text extraction and embeddings.",
    tags: ["LLM", "Python", "NLP", "Embeddings"],
    icon: "🤖",
    accent: "#7C6EF0",
    bg: "linear-gradient(135deg, #1a0533 0%, #2d1b69 100%)",
    liveUrl: "https://ai-pdf-chatbot-umber.vercel.app/",
    glowColor: "rgba(124,110,240,0.6)",
  },
  {
    title: "AI Proctoring System",
    subtitle: "Computer Vision Based Exam Monitor",
    period: "May 2026 – Jun 2026",
    desc: "Developed an AI-based online proctoring system using Computer Vision for face tracking and suspicious activity detection. Implemented real-time monitoring including multiple-face and phone detection.",
    tags: ["Computer Vision", "Python", "Real-time", "OpenCV"],
    icon: "👁️",
    accent: "#2DAF8B",
    bg: "linear-gradient(135deg, #012a1f 0%, #0d4a38 100%)",
    liveUrl: "https://ai-proctoring-system-zeta.vercel.app/",
    glowColor: "rgba(45,175,139,0.6)",
  },
  {
    title: "Personal Portfolio",
    subtitle: "Responsive Developer Portfolio",
    period: "Jun 2026",
    desc: "Developed a fully responsive personal portfolio website using React.js to showcase projects, skills, and certifications. Integrated modern 3D UI components and professional profile links.",
    tags: ["React.js", "JavaScript", "CSS", "3D"],
    icon: "🌐",
    accent: "#F07850",
    bg: "linear-gradient(135deg, #2a1200 0%, #4a2200 100%)",
    liveUrl: null,
    showLiveBadge: true,
    glowColor: "rgba(240,120,80,0.6)",
  },
];

const CERTS = [
  { name: "Java", issuer: "HackerRank", icon: "☕", color: "#E07B3C", url: "https://www.hackerrank.com/certificates/f9d6a4caf6ea" },
  { name: "Problem Solving (Intermediate)", issuer: "HackerRank", icon: "🧩", color: "#7C6EF0", url: "https://www.hackerrank.com/certificates/5fe703cc9d7f" },
  { name: "Responsive Web Design", issuer: "freeCodeCamp", icon: "📱", color: "#2DAF8B", url: "https://freecodecamp.org/certification/yogi_06/responsive-web-design" },
  { name: "JavaScript (Intermediate)", issuer: "HackerRank", icon: "⚡", color: "#D4A017", url: "https://www.hackerrank.com/certificates/4aa7bdf3c75f" },
  { name: "Database Management Essentials", issuer: "Coursera", icon: "🗄️", color: "#5B8DD9", url: "https://www.coursera.org/account/accomplishments/records/R2WOSYMON117" },
  { name: "SQL", issuer: "HackerRank", icon: "🔍", color: "#7C6EF0", url: "https://www.hackerrank.com/certificates/38d3ca944a8f" },
  { name: "Linux Fundamentals", issuer: "Online", icon: "🐧", color: "#2DAF8B", url: "https://www.coursera.org/account/accomplishments/records/R2P5TNUL4F27" },
  { name: "Python", issuer: "HackerRank", icon: "🐍", color: "#4A90C4", url: "https://www.hackerrank.com/certificates/0d45c1338227" },
  { name: "Rest API", issuer: "HackerRank", icon: "🔗", color: "#E07B3C", url: "https://www.hackerrank.com/certificates/a87d0dba8a11" },
];

const EDUCATION = [
  { degree: "B.Tech (CSE)", institution: "DIT University", period: "Aug 2023 – Present", location: "Dehradun, Uttarakhand", score: "CGPA: 7.75", icon: "🎓" },
  { degree: "Class XII", institution: "Samar Study Hall", period: "Mar 2022 – Mar 2023", location: "Kashipur, Uttarakhand", score: "85.4%", icon: "📚" },
  { degree: "Class X", institution: "Samar Study Hall", period: "Mar 2020 – Mar 2021", location: "Kashipur, Uttarakhand", score: "86.8%", icon: "📖" },
];

/* ─── 3D Particle Canvas ─── */
function ParticleCanvas() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = window.innerWidth;
    let H = window.innerHeight;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMouse = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMouse);

    // Create particles
    const count = 120;
    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      z: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.8 + 0.4,
      opacity: Math.random() * 0.5 + 0.15,
      hue: Math.floor(Math.random() * 60) + 220, // blue-purple range
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      particlesRef.current.forEach((p, i) => {
        // Mouse repulsion
        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          p.vx += (dx / dist) * 0.08;
          p.vy += (dy / dist) * 0.08;
        }

        p.x += p.vx * p.z;
        p.y += p.vy * p.z;
        p.vx *= 0.99;
        p.vy *= 0.99;

        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.z, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 75%, ${p.opacity})`;
        ctx.fill();

        // Draw connections
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const q = particlesRef.current[j];
          const dx2 = p.x - q.x;
          const dy2 = p.y - q.y;
          const d = Math.sqrt(dx2 * dx2 + dy2 * dy2);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `hsla(250, 70%, 70%, ${0.12 * (1 - d / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0, left: 0,
        width: "100%", height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}

/* ─── 3D Tilt Card ─── */
function TiltCard({ children, style = {}, glowColor = "rgba(124,110,240,0.5)" }) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState("");
  const [glow, setGlow] = useState(false);

  const onMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const rotY = (dx / (rect.width / 2)) * 15;
    const rotX = -(dy / (rect.height / 2)) * 12;
    setTransform(`perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(8px)`);
  }, []);

  const onLeave = useCallback(() => {
    setTransform("perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)");
    setGlow(false);
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseEnter={() => setGlow(true)}
      onMouseLeave={onLeave}
      style={{
        ...style,
        transform: transform || "perspective(900px) rotateX(0deg) rotateY(0deg)",
        transition: transform ? "none" : "transform 0.6s cubic-bezier(.4,0,.2,1)",
        boxShadow: glow
          ? `0 20px 60px ${glowColor}, 0 0 0 1px ${glowColor}40, inset 0 1px 0 rgba(255,255,255,0.1)`
          : "0 8px 32px rgba(0,0,0,0.4)",
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}

/* ─── Hooks ─── */
function useInView(threshold = 0.15) {
  const [visible, setVisible] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function FadeSection({ children, delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(36px) scale(0.97)",
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s cubic-bezier(.4,0,.2,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* ─── Animated Skill Bar ─── */
function SkillBar({ name, delay = 0 }) {
  const [ref, visible] = useInView(0.1);
  const level = SKILL_LEVELS[name] || 70;
  return (
      <div ref={ref} style={{ marginBottom: 14 }}>
      <div style={{ fontSize: "var(--fs-small)", marginBottom: 6, color: "#a0a8c0" }}>
        <span>{name}</span>
      </div>

      <div style={{ height: 5, background: "rgba(255,255,255,0.06)", borderRadius: 99, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: visible ? `${level}%` : "0%",
            background: "linear-gradient(90deg, #7C6EF0, #2DAF8B)",
            borderRadius: 99,
            transition: `width 1.2s cubic-bezier(.4,0,.2,1) ${delay + 0.1}s`,
            boxShadow: "0 0 10px rgba(124,110,240,0.6)",
          }}
        />
      </div>
    </div>
  );
}

/* ─── Section Heading ─── */
function SectionHeading({ children, sub }) {
  return (
    <FadeSection>
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <p style={{ fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: "#7C6EF0", marginBottom: 12, fontWeight: 600 }}>
          ✦ Portfolio ✦
        </p>
        <h2
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "var(--fs-h2)",
            fontWeight: 400,
            color: "#fff",
            marginBottom: 14,
            lineHeight: 1.15,
            textShadow: "0 0 40px rgba(124,110,240,0.3)",
          }}
        >

          {children}
        </h2>
        {sub && (
          <p style={{ color: "#8890a8", fontSize: "var(--fs-body)", maxWidth: 480, margin: "0 auto" }}>{sub}</p>
        )}

        <div
          style={{
            width: 60,
            height: 2,
            background: "linear-gradient(90deg,#7C6EF0,#2DAF8B)",
            borderRadius: 4,
            margin: "20px auto 0",
            boxShadow: "0 0 12px rgba(124,110,240,0.6)",
          }}
        />
      </div>
    </FadeSection>
  );
}

/* ─── Floating 3D Orbs (decorative) ─── */
function FloatingOrb({ size, color, style }) {
  return (
    <div
      style={{
        position: "absolute",
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(circle at 30% 30%, ${color}80, ${color}10)`,
        filter: "blur(40px)",
        animation: "floatOrb 8s ease-in-out infinite",
        pointerEvents: "none",
        ...style,
      }}
    />
  );
}

/* ─── Main Component ─── */
export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [activeSkillCat, setActiveSkillCat] = useState("Languages");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers = NAV.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o && o.disconnect());
  }, []);

  const scrollTo = (id) => {
    setActive(id);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  /* Inject global styles */
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Outfit:wght@300;400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body {
        font-family: 'Space Grotesk', 'Outfit', sans-serif;
        background: #050812;
        color: #d0d8f0;
        -webkit-font-smoothing: antialiased;
        overflow-x: hidden;

        /* Responsive typography scale (fixes "looks small" on different aspect ratios) */
        --fs-h1: clamp(44px, 5.2vw, 76px);
        --fs-h2: clamp(26px, 3.4vw, 42px);
        --fs-body: clamp(13px, 1.25vw, 16px);
        --fs-small: clamp(11px, 1vw, 13px);
        --fs-tiny: clamp(10px, 0.9vw, 12px);
      }


      ::-webkit-scrollbar { width: 4px; }
      ::-webkit-scrollbar-track { background: #0a0f1e; }
      ::-webkit-scrollbar-thumb { background: linear-gradient(#7C6EF0, #2DAF8B); border-radius: 10px; }
      a { text-decoration: none; }

      @keyframes floatOrb {
        0%, 100% { transform: translateY(0px) scale(1); }
        50% { transform: translateY(-30px) scale(1.05); }
      }

      @keyframes float3d {
        0%, 100% { transform: perspective(600px) rotateX(0deg) rotateY(0deg) translateZ(0px); }
        33% { transform: perspective(600px) rotateX(3deg) rotateY(-4deg) translateZ(10px); }
        66% { transform: perspective(600px) rotateX(-2deg) rotateY(5deg) translateZ(6px); }
      }

      @keyframes shimmer {
        0% { background-position: -200% center; }
        100% { background-position: 200% center; }
      }

      @keyframes pulseGlow {
        0%, 100% { box-shadow: 0 0 20px rgba(124,110,240,0.4); }
        50% { box-shadow: 0 0 40px rgba(124,110,240,0.8), 0 0 60px rgba(45,175,139,0.3); }
      }

      @keyframes spinSlow {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }

      @keyframes typewriter {
        from { width: 0; }
        to { width: 100%; }
      }

      @keyframes blink {
        50% { border-color: transparent; }
      }

      @keyframes slideUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .nav-btn {
        background: none; border: none; cursor: pointer;
        font-family: 'Space Grotesk', sans-serif; font-size: 13px; font-weight: 500;
        color: #8890a8; padding: 8px 16px; border-radius: 20px;
        transition: color 0.25s, background 0.25s;
        letter-spacing: 0.3px;
      }
      .nav-btn:hover { color: #fff; background: rgba(124,110,240,0.15); }
      .nav-btn.active { color: #7C6EF0; background: rgba(124,110,240,0.12); }

      .resume-btn {
        display: inline-flex; align-items: center; gap: 7px;
        padding: 9px 22px; border-radius: 24px; font-size: 13px; font-weight: 600;
        background: linear-gradient(135deg, #7C6EF0, #5a4fd6);
        color: #fff; border: none; cursor: pointer;
        font-family: 'Space Grotesk', sans-serif;
        transition: all 0.3s cubic-bezier(.4,0,.2,1);
        box-shadow: 0 4px 20px rgba(124,110,240,0.4);
        letter-spacing: 0.3px;
      }
      .resume-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 32px rgba(124,110,240,0.6);
        background: linear-gradient(135deg, #9080ff, #7C6EF0);
      }
      .resume-btn:active { transform: translateY(0); }

      .social-btn {
        display: inline-flex; align-items: center; gap: 8px;
        padding: 10px 22px; border-radius: 24px; font-size: 13px; font-weight: 600;
        transition: all 0.28s cubic-bezier(.4,0,.2,1);
        letter-spacing: 0.3px;
      }
      .social-btn:hover { transform: translateY(-3px); }

      .skill-tab {
        padding: 8px 20px; border-radius: 24px;
        border: 1px solid rgba(124,110,240,0.25);
        cursor: pointer; font-size: 12px; font-weight: 500; transition: all 0.25s;
        background: rgba(255,255,255,0.03); color: #8890a8;
        font-family: 'Space Grotesk', sans-serif; letter-spacing: 0.3px;
      }
      .skill-tab:hover { border-color: #7C6EF0; color: #7C6EF0; background: rgba(124,110,240,0.08); }
      .skill-tab.active { background: rgba(124,110,240,0.2); color: #a09af8; border-color: rgba(124,110,240,0.5); }

      .skill-pill {
        padding: 7px 16px; border-radius: 20px; font-size: 12px; font-weight: 500;
        background: rgba(124,110,240,0.1); color: #a09af8;
        border: 1px solid rgba(124,110,240,0.2);
        transition: all 0.25s; cursor: default;
      }
      .skill-pill:hover {
        background: rgba(124,110,240,0.25); color: #fff;
        border-color: rgba(124,110,240,0.5);
        transform: translateY(-2px) scale(1.05);
        box-shadow: 0 4px 16px rgba(124,110,240,0.3);
      }

      .cert-card {
        display: flex; align-items: center; gap: 14px;
        background: rgba(255,255,255,0.03);
        border: 1px solid rgba(255,255,255,0.06);
        border-radius: 16px; padding: 18px 20px;
        transition: all 0.3s cubic-bezier(.4,0,.2,1);
        backdrop-filter: blur(10px);
      }
      .cert-card:hover {
        border-color: rgba(124,110,240,0.4);
        transform: translateY(-4px) scale(1.01);
        background: rgba(124,110,240,0.08);
        box-shadow: 0 10px 30px rgba(124,110,240,0.15);
      }

      .contact-link {
        display: flex; align-items: center; gap: 14px;
        background: rgba(255,255,255,0.03);
        border: 1px solid rgba(255,255,255,0.06);
        border-radius: 16px; padding: 18px 22px;
        transition: all 0.3s cubic-bezier(.4,0,.2,1);
        backdrop-filter: blur(10px);
      }
      .contact-link:hover {
        border-color: rgba(124,110,240,0.4);
        transform: translateY(-4px);
        background: rgba(124,110,240,0.08);
        box-shadow: 0 10px 30px rgba(124,110,240,0.2);
      }

      .edu-card {
        background: rgba(255,255,255,0.03);
        border: 1px solid rgba(255,255,255,0.06);
        border-radius: 20px; padding: 28px;
        transition: all 0.3s cubic-bezier(.4,0,.2,1);
        backdrop-filter: blur(10px);
      }
      .edu-card:hover {
        border-color: rgba(124,110,240,0.35);
        transform: translateY(-6px);
        box-shadow: 0 16px 40px rgba(124,110,240,0.15);
        background: rgba(124,110,240,0.06);
      }

      .live-btn {
        display: inline-flex; align-items: center; gap: 6px;
        padding: 9px 18px; border-radius: 20px; font-size: 12px; font-weight: 600;
        background: rgba(255,255,255,0.08); color: #fff;
        border: 1px solid rgba(255,255,255,0.15);
        transition: all 0.25s; cursor: pointer; font-family: 'Space Grotesk', sans-serif;
        text-decoration: none; letter-spacing: 0.3px;
      }
      .live-btn:hover {
        background: rgba(255,255,255,0.15);
        border-color: rgba(255,255,255,0.3);
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(255,255,255,0.1);
      }

      .glass-panel {
        background: rgba(255,255,255,0.03);
        border: 1px solid rgba(255,255,255,0.08);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
      }

      @media (max-width: 900px) {
        .hero-grid { grid-template-columns: 1fr !important; }
        .hero-grid .profile-card { display: none !important; }
        .skills-grid { grid-template-columns: 1fr !important; }
        .edu-grid { grid-template-columns: 1fr !important; }
        .projects-grid { grid-template-columns: 1fr !important; }
        .certs-grid { grid-template-columns: 1fr 1fr !important; }
        .contact-grid { grid-template-columns: 1fr !important; }
        .nav-links { display: none !important; }
        nav { padding: 13px 20px !important; }
        .main-wrap { padding: 0 20px !important; }

        /* Typography now scales via clamp; only tweak the large headline a bit */
        h1 { font-size: var(--fs-h2) !important; }
        h2 { font-size: var(--fs-h2) !important; }
      }

      @media (max-width: 500px) {
        .certs-grid { grid-template-columns: 1fr !important; }
        h1 { font-size: var(--fs-h2) !important; }
      }

    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#050812", position: "relative" }}>
      {/* 3D Particle Canvas */}
      <ParticleCanvas />

      {/* Background gradient overlays */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(124,110,240,0.18) 0%, transparent 60%)",
      }} />
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 60% 40% at 80% 100%, rgba(45,175,139,0.1) 0%, transparent 60%)",
      }} />

      {/* ── NAVBAR ── */}
      <nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
          background: scrolled ? "rgba(5,8,18,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(24px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(124,110,240,0.15)" : "1px solid transparent",
          padding: "14px 48px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          transition: "all 0.4s cubic-bezier(.4,0,.2,1)",
        }}
      >
        <div style={{
          fontFamily: "'DM Serif Display', serif", fontSize: 22,
          background: "linear-gradient(135deg, #7C6EF0, #2DAF8B)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>
          Portfolio
        </div>

        <div className="nav-links" style={{ display: "flex", gap: 2, alignItems: "center" }}>
          {NAV.map((n) => (
            <button
              key={n}
              className={`nav-btn${active === n ? " active" : ""}`}
              onClick={() => scrollTo(n)}
            >
              {n}
            </button>
          ))}
          <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.1)", margin: "0 10px" }} />
          <a
            href="/resume.pdf"
            download="Yogendra_Singh_Resume.pdf"
            className="resume-btn"
            style={{ textDecoration: "none" }}
          >
            <span>↓</span> Resume
          </a>
        </div>
      </nav>

      <div className="main-wrap" style={{ maxWidth: 1100, margin: "0 auto", padding: "0 48px", position: "relative", zIndex: 1 }}>

        {/* ── ABOUT ── */}
        <section id="About" style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 90 }}>
          <div
            className="hero-grid"
            style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: 80, alignItems: "center", width: "100%" }}
          >
            {/* Left: text */}
            <FadeSection>
              <p style={{
                fontSize: 12, letterSpacing: 4, color: "#7C6EF0",
                textTransform: "uppercase", marginBottom: 16, fontWeight: 600,
                display: "flex", alignItems: "center", gap: 8,
              }}>
                <span style={{ width: 24, height: 1, background: "#7C6EF0", display: "inline-block" }} />
                Computer Science Student
              </p>
              <h1
                style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: "var(--fs-h1)", lineHeight: 1.03,
                  color: "#fff", marginBottom: 8, fontWeight: 400,
                }}
              >

                Yogendra<br />
                <span style={{
                  fontStyle: "italic",
                  background: "linear-gradient(135deg, #7C6EF0 30%, #2DAF8B 100%)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>Singh</span>
              </h1>

              <div style={{ color: "#8890a8", lineHeight: 1.85, fontSize: "var(--fs-body)", maxWidth: 520, marginBottom: 40, marginTop: 16, display: "flex", flexDirection: "column", gap: 14 }}>

                <p>I am Yogendra Singh, currently pursuing a B.Tech in Computer Science Engineering from DIT University, Dehradun. During my academic journey, I developed a strong interest in coding, problem-solving, and innovative technologies, which motivated me to continuously expand my technical skills.</p>
                <p>I have learned frontend development technologies, Data Structures and Algorithms using Java, Machine Learning, and Deep Learning. I also have a solid understanding of core computer science subjects including Operating Systems, Computer Networks, DBMS, and Computer Organization & Architecture.</p>
                <p>Along with this, I am continuously exploring System Design, AI models, and modern software development practices used in real-world projects. My technical skill set includes languages such as Python, Java, and R.</p>
                <p>I am always eager to learn new skills, adapt to emerging technologies, and contribute effectively through dedication, teamwork, and continuous improvement.</p>
              </div>

              {/* Social links */}
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 40 }}>
                {[
                  { label: "GitHub", href: "https://github.com/Yogendra-2005", bg: "rgba(255,255,255,0.08)", color: "#fff", border: "rgba(255,255,255,0.12)" },
                  { label: "LinkedIn", href: "https://www.linkedin.com/in/yogendra-singh-9b1a82303", bg: "rgba(24,90,188,0.15)", color: "#5B9CF6", border: "rgba(91,156,246,0.25)" },
                  { label: "LeetCode", href: "https://leetcode.com/u/Yogendra_06/", bg: "rgba(224,123,60,0.12)", color: "#E0973C", border: "rgba(224,123,60,0.25)" },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="social-btn"
                    style={{ background: l.bg, color: l.color, border: `1px solid ${l.border}` }}
                  >
                    {l.label} →
                  </a>
                ))}

                {/* Resume button in hero */}
                <a
                  href="/resume.pdf"
                  download="Yogendra_Singh_Resume.pdf"
                  className="resume-btn"
                  style={{ textDecoration: "none" }}
                >
                  <span style={{ fontSize: 14 }}>↓</span> Download Resume
                </a>
              </div>

              {/* Stats */}
              <div style={{ display: "flex", gap: 40 }}>
                {[{ n: "3+", l: "Projects" }, { n: "7.75", l: "CGPA" }, { n: "9+", l: "Certifications" }].map((s) => (
                  <div key={s.l} style={{ textAlign: "center" }}>
                    <div style={{
                      fontFamily: "'DM Serif Display',serif", fontSize: 38, lineHeight: 1,
                      background: "linear-gradient(135deg, #7C6EF0, #2DAF8B)",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}>{s.n}</div>
                    <div style={{ fontSize: 11, color: "#5a6280", marginTop: 4, fontWeight: 500, letterSpacing: 1, textTransform: "uppercase" }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </FadeSection>

            {/* Right: 3D profile card */}
            <FadeSection delay={0.2}>
              <div className="profile-card" style={{ position: "relative" }}>
                <FloatingOrb size={200} color="#7C6EF0" style={{ top: -40, right: -40, opacity: 0.5 }} />
                <FloatingOrb size={120} color="#2DAF8B" style={{ bottom: -30, left: -30, opacity: 0.4, animationDelay: "3s" }} />

                <TiltCard
                  glowColor="rgba(124,110,240,0.6)"
                  style={{
                    position: "relative", zIndex: 1,
                    borderRadius: 28, padding: 32,
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(124,110,240,0.25)",
                    backdropFilter: "blur(24px)",
                  }}
                >
                  {/* Gradient accent line */}
                  <div style={{
                    position: "absolute", top: 0, left: 32, right: 32, height: 2,
                    background: "linear-gradient(90deg, transparent, #7C6EF0, #2DAF8B, transparent)",
                    borderRadius: "0 0 4px 4px",
                  }} />

                  <div style={{ textAlign: "center", marginBottom: 28 }}>
                    <div
                      style={{
                        width: 96, height: 96, borderRadius: "50%",
                        background: "linear-gradient(135deg, rgba(124,110,240,0.3), rgba(45,175,139,0.3))",
                        margin: "0 auto 16px", display: "flex",
                        alignItems: "center", justifyContent: "center",
                        fontSize: 48, border: "2px solid rgba(124,110,240,0.3)",
                        animation: "pulseGlow 3s ease-in-out infinite",
                      }}
                    >
                      👨‍💻
                    </div>
                    <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 21, color: "#fff" }}>Yogendra Singh</div>
                    <div style={{ fontSize: 13, color: "#5a6280", marginTop: 4 }}>Dehradun, India</div>
                    <div
                      style={{
                        display: "inline-flex", alignItems: "center", gap: 6,
                        background: "rgba(45,175,139,0.12)", color: "#2DAF8B",
                        borderRadius: 20, padding: "5px 14px",
                        fontSize: 12, fontWeight: 600, marginTop: 12,
                        border: "1px solid rgba(45,175,139,0.25)",
                      }}
                    >
                      <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#2DAF8B", display: "inline-block", boxShadow: "0 0 8px #2DAF8B" }} />
                      Open to Opportunities
                    </div>
                  </div>

                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 20 }}>
                    {[
                      { label: "University", val: "DIT University" },
                      { label: "Degree", val: "B.Tech CSE" },
                      { label: "Location", val: "Dehradun, India" },
                      { label: "Email", val: "singhyogendar669@gmail.com", small: true },
                    ].map((r) => (
                      <div
                        key={r.label}
                        style={{
                          display: "flex", justifyContent: "space-between", alignItems: "center",
                          padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.04)", fontSize: 13,
                        }}
                      >
                        <span style={{ color: "#5a6280" }}>{r.label}</span>
                        <span style={{ color: "#c0c8e0", fontWeight: 500, fontSize: r.small ? 11 : 13 }}>{r.val}</span>
                      </div>
                    ))}
                  </div>
                </TiltCard>
              </div>
            </FadeSection>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="Skills" style={{ padding: "100px 0" }}>
          <SectionHeading sub="A collection of technologies and tools I work with">
            Skills & Expertise
          </SectionHeading>

          <FadeSection delay={0.1}>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginBottom: 48 }}>
              {Object.keys(SKILLS).map((cat) => (
                <button
                  key={cat}
                  className={`skill-tab${activeSkillCat === cat ? " active" : ""}`}
                  onClick={() => setActiveSkillCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <TiltCard
              glowColor="rgba(124,110,240,0.3)"
              style={{
                borderRadius: 24,
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(124,110,240,0.15)",
                padding: "40px 48px",
                backdropFilter: "blur(20px)",
              }}
            >
              <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }}>
                <div>
                  <p style={{ fontSize: "var(--fs-tiny)", color: "#5a6280", marginBottom: 20, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>Skills</p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {SKILLS[activeSkillCat].map((s) => (
                      <span key={s} className="skill-pill">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p style={{ fontSize: "var(--fs-tiny)", color: "#5a6280", marginBottom: 20, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>Proficiency</p>

                  {SKILLS[activeSkillCat].map((s, i) => (
                    <SkillBar key={s} name={s} delay={i * 0.06} />
                  ))}
                </div>
              </div>
            </TiltCard>
          </FadeSection>

          {/* Education */}
          <div style={{ marginTop: 80 }}>
            <FadeSection>
              <p style={{ fontSize: 11, color: "#5a6280", fontWeight: 600, marginBottom: 28, textTransform: "uppercase", letterSpacing: 3 }}>
                Education
              </p>
            </FadeSection>
            <div className="edu-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
              {EDUCATION.map((e, i) => (
                <FadeSection key={e.degree} delay={i * 0.12}>
                  <div className="edu-card">
                    <div style={{ fontSize: 32, marginBottom: 16 }}>{e.icon}</div>
                    <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 17, color: "#fff", marginBottom: 4 }}>{e.degree}</div>
                    <div style={{ color: "#7C6EF0", fontSize: 13, marginBottom: 8, fontWeight: 500 }}>{e.institution}</div>
                    <div style={{ color: "#5a6280", fontSize: 12, marginBottom: 3 }}>{e.period}</div>
                    <div style={{ color: "#5a6280", fontSize: 12, marginBottom: 18 }}>{e.location}</div>
                    <span style={{
                      background: "rgba(45,175,139,0.12)", color: "#2DAF8B",
                      fontSize: 13, fontWeight: 600, padding: "5px 14px", borderRadius: 20,
                      border: "1px solid rgba(45,175,139,0.25)",
                    }}>
                      {e.score}
                    </span>
                  </div>
                </FadeSection>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section id="Projects" style={{ padding: "100px 0" }}>
          <SectionHeading sub="Things I've built recently">Featured Projects</SectionHeading>
          <div className="projects-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
            {PROJECTS.map((p, i) => (
              <FadeSection key={i} delay={i * 0.14}>
                <TiltCard
                  glowColor={p.glowColor}
                  style={{
                    borderRadius: 24, overflow: "hidden", height: "100%",
                    border: `1px solid ${p.accent}30`,
                    background: "rgba(5,8,18,0.8)",
                    backdropFilter: "blur(20px)",
                  }}
                >
                  {/* Project header */}
                  <div style={{
                    background: p.bg,
                    padding: "32px 28px 24px",
                    position: "relative", overflow: "hidden",
                  }}>
                    {/* Glow blob */}
                    <div style={{
                      position: "absolute", top: -30, right: -30, width: 120, height: 120,
                      borderRadius: "50%", background: `${p.accent}30`, filter: "blur(30px)",
                    }} />
                    <div style={{ fontSize: 44, marginBottom: 14, position: "relative" }}>{p.icon}</div>
                    <div style={{ fontFamily: "'DM Serif Display',serif", fontSize: 19, color: "#fff", marginBottom: 4, position: "relative" }}>{p.title}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", position: "relative" }}>{p.subtitle}</div>
                  </div>

                  {/* Project body */}
                  <div style={{ padding: "22px 28px 28px" }}>
                    <div
                      style={{
                        fontSize: 11, color: p.accent, fontWeight: 600, marginBottom: 14,
                        background: `${p.accent}15`, display: "inline-block",
                        padding: "4px 12px", borderRadius: 20,
                        border: `1px solid ${p.accent}30`,
                      }}
                    >
                      {p.period}
                    </div>
                    <p style={{ color: "#8890a8", fontSize: 13, lineHeight: 1.8, marginBottom: 20 }}>{p.desc}</p>

                    {/* Tags */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 22 }}>
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          style={{
                            fontSize: 11, padding: "4px 12px", borderRadius: 20,
                            background: `${p.accent}10`, color: p.accent,
                            border: `1px solid ${p.accent}25`, fontWeight: 500,
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Live link */}
                    {p.liveUrl ? (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="live-btn"
                        style={{
                          background: `${p.accent}20`,
                          border: `1px solid ${p.accent}40`,
                          color: p.accent,
                        }}
                      >
                        <span>🚀</span> Live Demo →
                      </a>
                    ) : p.showLiveBadge ? (
                      <span
                        style={{
                          display: "inline-flex", alignItems: "center", gap: 8,
                          padding: "7px 16px", borderRadius: 20, fontSize: 12, fontWeight: 600,
                          background: "rgba(45,175,139,0.12)",
                          border: "1px solid rgba(45,175,139,0.3)",
                          color: "#2DAF8B",
                        }}
                      >
                        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#2DAF8B", display: "inline-block", boxShadow: "0 0 8px #2DAF8B" }} />
                        Live
                      </span>
                    ) : (
                      <span
                        className="live-btn"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          color: "#5a6280",
                          cursor: "default",
                        }}
                      >
                        <span>🔒</span> In Progress
                      </span>
                    )}
                  </div>
                </TiltCard>
              </FadeSection>
            ))}
          </div>
        </section>

        {/* ── CERTIFICATIONS ── */}
        <section id="Certifications" style={{ padding: "100px 0" }}>
          <SectionHeading sub="Verified skills and completed courses">Certifications</SectionHeading>
          <div className="certs-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
            {CERTS.map((c, i) => (
              <FadeSection key={i} delay={(i % 3) * 0.08}>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: "block" }}
                >
                  <div className="cert-card">
                    <div
                      style={{
                        width: 46, height: 46, borderRadius: 14,
                        background: `${c.color}15`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 24, flexShrink: 0,
                        border: `1px solid ${c.color}25`,
                      }}
                    >
                      {c.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: "#d0d8f0", marginBottom: 3 }}>{c.name}</div>
                      <div style={{ fontSize: 12, color: "#5a6280" }}>{c.issuer}</div>
                    </div>
                    <div style={{ marginLeft: "auto", color: "#5a6280", fontSize: 16 }}>↗</div>
                  </div>
                </a>
              </FadeSection>
            ))}
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="Contact" style={{ padding: "100px 0 100px", textAlign: "center" }}>
          <SectionHeading sub="Open to internships and collaborations — let's connect!">
            Get In Touch
          </SectionHeading>
          <FadeSection delay={0.1}>
            <div
              className="contact-grid"
              style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16, maxWidth: 560, margin: "0 auto 56px" }}
            >
              {[
                { icon: "✉️", label: "Email", val: "singhyogendar669@gmail.com", href: "mailto:singhyogendar669@gmail.com" },
                { icon: "📞", label: "Phone", val: "+91 8791882541", href: "tel:+918791882541" },
                { icon: "⚙️", label: "GitHub", val: "Yogendra-2005", href: "https://github.com/Yogendra-2005" },
                { icon: "💼", label: "LinkedIn", val: "yogendra-singh", href: "https://www.linkedin.com/in/yogendra-singh-9b1a82303" },
              ].map((c) => (
                <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className="contact-link">
                  <span style={{ fontSize: 22 }}>{c.icon}</span>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: 11, color: "#5a6280", marginBottom: 3 }}>{c.label}</div>
                    <div style={{ fontSize: 13, color: "#c0c8e0", fontWeight: 500 }}>{c.val}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Resume CTA */}
            <div style={{ marginBottom: 48 }}>
              <a
                href="/resume.pdf"
                download="Yogendra_Singh_Resume.pdf"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 10,
                  padding: "14px 36px", borderRadius: 32, fontSize: 15, fontWeight: 600,
                  background: "linear-gradient(135deg, #7C6EF0, #5a4fd6)",
                  color: "#fff", border: "none", cursor: "pointer",
                  textDecoration: "none",
                  boxShadow: "0 8px 32px rgba(124,110,240,0.5), 0 0 60px rgba(124,110,240,0.15)",
                  transition: "all 0.3s",
                  fontFamily: "'Space Grotesk', sans-serif",
                  letterSpacing: "0.3px",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 12px 48px rgba(124,110,240,0.7), 0 0 80px rgba(124,110,240,0.2)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 32px rgba(124,110,240,0.5), 0 0 60px rgba(124,110,240,0.15)";
                }}
              >
                <span style={{ fontSize: 18 }}>↓</span>
                Download Resume
              </a>
              <p style={{ color: "#5a6280", fontSize: 13, marginTop: 12 }}>PDF · Always up to date</p>
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 28, color: "#3a4060", fontSize: 13 }}>
              Built with React.js · 3D Portfolio · Dehradun, India 🇮🇳
            </div>
          </FadeSection>
        </section>

      </div>
    </div>
  );
}
