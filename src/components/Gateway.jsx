import { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import * as THREE from "three";
import { Moon, Sun } from "lucide-react";

const RESUME_URL = "/CV.pdf";

function useTyping(text, delay = 1.2) {
  const [out, setOut] = useState("");
  useEffect(() => {
    let i = 0;
    const t = setTimeout(() => {
      const iv = setInterval(() => {
        setOut(text.slice(0, ++i));
        if (i >= text.length) clearInterval(iv);
      }, 52);
      return () => clearInterval(iv);
    }, delay * 1000);
    return () => clearTimeout(t);
  }, [text, delay]);
  return out;
}

function ThreeScene({ theme }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(theme === "dark" ? 0x070a12 : 0xfafafa);

    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 9;

    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    const grid = new THREE.Group();
    grid.position.z = -4;
    const HALF = 20, STEP = 2.2;

    for (let v = -HALF; v <= HALF; v += STEP) {
      const accent = Math.round(v / STEP) % 4 === 0;
      const op = accent ? 0.18 : 0.09;

      // horizontal
      grid.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-HALF, v, 0), new THREE.Vector3(HALF, v, 0)]),
        new THREE.LineBasicMaterial({ color: theme === "dark" ? 0x93b4ff : 0x001f5c, transparent: true, opacity: theme === "dark" ? op * 1.35 : op })
      ));
      // vertical
      grid.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(v, -HALF, 0), new THREE.Vector3(v, HALF, 0)]),
        new THREE.LineBasicMaterial({ color: theme === "dark" ? 0x93b4ff : 0x001f5c, transparent: true, opacity: theme === "dark" ? op * 1.35 : op })
      ));
    }
    scene.add(grid);

    const mkBlob = (color, op, x, y, z, r = 5.5) => {
      const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false });
      const mesh = new THREE.Mesh(new THREE.CircleGeometry(r, 48), m);
      mesh.position.set(x, y, z);
      scene.add(mesh);
      return mesh;
    };

    const lBlob = mkBlob(0x3b82f6, 0.07, -11, 1, -2);
    const rBlob = mkBlob(0x001f5c, 0.09, 11, -1, -2);
    const lInner = mkBlob(0x60a5fa, 0.10, -11, 1, -1.5, 2.2);
    const rInner = mkBlob(0x001f5c, 0.13, 11, -1, -1.5, 2.2);

    const COUNT = 120;
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const COLORS = theme === "dark" ? [
      [147 / 255, 180 / 255, 255 / 255],
      [96 / 255, 165 / 255, 250 / 255],
      [0.72, 0.76, 0.86],
    ] : [
      [0, 31 / 255, 92 / 255],
      [59 / 255, 130 / 255, 246 / 255],
      [0.08, 0.08, 0.12],
    ];
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 36;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
      const c = COLORS[Math.floor(Math.random() * 3)];
      col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.06, vertexColors: true, transparent: true, opacity: 0.5 }));
    scene.add(pts);

    let mx = 0, my = 0;
    const onMouse = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    let raf;
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();

      pts.rotation.z = t * 0.012;
      pts.position.x = Math.sin(t * 0.15) * 0.3;
      grid.rotation.z = Math.sin(t * 0.2) * 0.004;

      lBlob.material.opacity = lInner.material.opacity = 0.07 + Math.sin(t * 0.8) * 0.025;
      rBlob.material.opacity = rInner.material.opacity = 0.09 + Math.sin(t * 0.65) * 0.028;
      lBlob.position.y = lInner.position.y = 1 + Math.sin(t * 0.5) * 0.8;
      rBlob.position.y = rInner.position.y = -1 + Math.cos(t * 0.45) * 0.8;

      camera.position.x += (mx * 0.35 - camera.position.x) * 0.045;
      camera.position.y += (-my * 0.22 - camera.position.y) * 0.045;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      renderer.dispose();
    };
  }, [theme]);

  return <canvas ref={ref} className="fixed inset-0 w-full h-full" style={{ zIndex: 0 }} />;
}

function TiltCard({ children, className, onClick, href }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
    const dy = (e.clientY - r.top - r.height / 2) / (r.height / 2);
    gsap.to(ref.current, { rotateY: dx * 12, rotateX: -dy * 12, scale: 1.03, duration: 0.28, ease: "power2.out", transformPerspective: 900 });
  };

  const onLeave = () => gsap.to(ref.current, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.5, ease: "power3.out" });

  const props = { ref, onMouseMove: onMove, onMouseLeave: onLeave, className, style: { transformStyle: "preserve-3d" } };
  return href
    ? <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
    : <button onClick={onClick} {...props}>{children}</button>;
}

export default function Gateway() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme")
        || localStorage.getItem("gateway-theme")
        || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
      localStorage.setItem("gateway-theme", theme);
    } catch { /* Theme still works for this visit. */ }
  }, [theme]);

  const wrapRef = useRef(null);
  const tagRef = useRef(null);
  const nameRef = useRef(null);
  const aboutRef = useRef(null);
  const roleRef = useRef(null);
  const cardsRef = useRef(null);
  const typedRole = useTyping("Full Stack MERN Developer & AI/ML Learner", 1.1);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(wrapRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 })
      .fromTo(tagRef.current, { y: -18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.4)
      .fromTo(aboutRef.current, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.68)
      .fromTo(nameRef.current, { y: 36, opacity: 0, skewY: 2 }, { y: 0, opacity: 1, skewY: 0, duration: 0.9 }, 0.52)
      .fromTo(roleRef.current, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.72)
      .fromTo(cardsRef.current, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.9);
  }, []);

  const goPortfolio = () => gsap.to(wrapRef.current, {
    opacity: 0, y: -30, duration: 0.5, ease: "power3.in",
    onComplete: () => navigate("/portfolio"),
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@800;900&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        .f-syne { font-family:'Syne',sans-serif; }
        .f-dm   { font-family:'DM Sans',sans-serif; }
        .f-mono { font-family:'JetBrains Mono',monospace; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .card-p:hover { border-color:#001f5c; box-shadow:0 10px 40px rgba(0,31,92,0.12),0 0 0 1px #001f5c; }
        .card-r { border:1.5px solid rgba(255,255,255,0.09); background:rgba(10,15,44,0.90); backdrop-filter:blur(12px); transition:border-color .2s,box-shadow .2s; cursor:pointer; text-decoration:none; }
        .card-r:hover { border-color:rgba(255,255,255,0.3); box-shadow:0 10px 40px rgba(0,0,0,0.3); }
        .gateway-root { --ink:#0a0f2c; --muted:rgba(10,15,44,.62); --accent:#001f5c; --glass:rgba(255,255,255,.72); --card:#fff; --line:rgba(15,23,42,.13); color:var(--ink); overflow-y:auto; }
        .gateway-root[data-theme="dark"] { --ink:#eef4ff; --muted:rgba(238,244,255,.68); --accent:#93b4ff; --glass:rgba(7,10,18,.78); --card:#111827; --line:rgba(191,219,254,.18); }
        .gateway-root, .gateway-root .gateway-about, .gateway-root .gateway-card p,
        .gateway-root .gateway-card .gateway-label, .gateway-root .gateway-card .gateway-cta,
        .gateway-root .gateway-next { font-family:'DM Sans',sans-serif !important; }
        .gateway-root .gateway-name, .gateway-root .gateway-card h3 { font-family:'Syne',sans-serif !important; }
        .gateway-root .gateway-tag, .gateway-root .gateway-role, .gateway-root .gateway-footer { font-family:'JetBrains Mono',monospace !important; }
        .gateway-tag { background:var(--glass) !important; border-color:var(--line) !important; }
        .gateway-tag span:last-child { color:var(--accent) !important; }
        .gateway-name { color:var(--ink) !important; font-size:clamp(3.35rem,8.5vw,5.25rem); line-height:.92; letter-spacing:-.032em; }
        .gateway-about { color:var(--muted) !important; font-size:clamp(.88rem,1.8vw,1rem); }
        .gateway-role { color:var(--accent) !important; min-height:1.35rem; white-space:nowrap; font-size:clamp(.68rem,1.8vw,.86rem); }
        .gateway-card { background:var(--card) !important; border-color:var(--line) !important; width:min(420px,100%); margin-inline:auto; }
        .gateway-card h3 { color:var(--ink) !important; }
        .gateway-card p { color:var(--muted) !important; }
        .gateway-card .gateway-divider { border-color:var(--line) !important; }
        .gateway-card .gateway-label { color:var(--accent) !important; background:color-mix(in srgb,var(--accent) 12%,transparent) !important; }
        .gateway-card .gateway-cta { color:var(--accent) !important; font-size:13px; line-height:1.2; font-weight:600; }
        .gateway-card .gateway-next { color:var(--muted) !important; font-size:13px; line-height:1.2; font-weight:500; white-space:nowrap; }
        .gateway-card .gateway-icon { background:var(--accent) !important; }
        .gateway-card .gateway-arrow { color:var(--accent) !important; }
        [data-theme="dark"] .gateway-card .gateway-arrow-shell { background:#263247 !important; }
        [data-theme="light"] .gateway-card .gateway-arrow-shell { background:#eef2f7 !important; }
        [data-theme="dark"] .gateway-tag-dot { background:#93b4ff !important; }
        [data-theme="light"] .gateway-tag-dot { background:#001f5c !important; }
        .gateway-footer { color:var(--muted) !important; }
        .theme-toggle { background:var(--glass); color:var(--accent); border:1px solid var(--line); backdrop-filter:blur(12px); }
        @media(max-width:560px) {
          .cards { flex-direction:column !important; }
          .gateway-root { padding:2.25rem 1rem 1.5rem !important; }
          .gateway-name { font-size:clamp(2.85rem,15vw,3.8rem); }
          .gateway-role { white-space:normal; min-height:2.4rem; }
          .gateway-card { padding:1.25rem !important; }
        }
      `}</style>

      {/* Three.js fixed bg */}
      <ThreeScene theme={theme} />

      <div className="fixed top-0 left-0 right-0 h-[3px] bg-[#001f5c]" style={{ zIndex: 10 }} />

      <button
        type="button"
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="theme-toggle fixed top-5 right-5 z-20 w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
      >
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <div
        ref={wrapRef}
        data-theme={theme}
        className="gateway-root f-dm relative flex flex-col items-center justify-center min-h-[100svh] w-full px-5 py-12"
        style={{ zIndex: 5, opacity: 0 }}
      >
        <div className="flex flex-col items-center text-center w-full max-w-[600px]">

          {/* Tag */}
          <div ref={tagRef} className="gateway-tag f-mono inline-flex items-center gap-2 mb-5 px-3.5 py-1.5 rounded-full"
            style={{ opacity: 0, backdropFilter: "blur(8px)" }}>
            <span className="gateway-tag-dot w-1.5 h-1.5 rounded-full animate-pulse" />
            <span className="text-[11px] text-[#001f5c]/65 tracking-[0.22em] uppercase">portfolio {new Date().getFullYear()}</span>
          </div>

          {/* Name */}
          <h1 ref={nameRef} className="gateway-name f-syne font-black mb-3 select-none"
            style={{ opacity: 0 }}>
            Tanveer
          </h1>
          <p ref={aboutRef} className="gateway-about f-dm leading-relaxed mb-5 max-w-md">
          I'm a Full-Stack Developer passionate about building modern web applications and exploring AI & Machine Learning. I work with React, Next.js, Node.js, and Python, while expanding my knowledge of Data Science to develop practical, user-focused digital solutions.

          </p>

          {/* Typing role */}
          <p ref={roleRef} className="gateway-role f-mono mb-8 cursor"
            style={{ letterSpacing: "0.06em", opacity: 0 }}>
            {typedRole}
          </p>

       
          <div ref={cardsRef} className="cards w-full" style={{ opacity: 0, perspective: "1100px" }}>

            {/* Portfolio */}
            <TiltCard
              onClick={goPortfolio}
              className="gateway-card relative overflow-hidden rounded-2xl border p-6 text-left cursor-pointer transition-all duration-500 group hover:-translate-y-2"
            >
              {/* Top Right Arrow */}
              <div className="gateway-arrow-shell absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-[#001f5c] group-hover:rotate-45">
                <span className="gateway-arrow group-hover:text-white text-lg">
                  ↗
                </span>
              </div>

              {/* Icon */}
              <div className="gateway-icon w-8 h-8 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
              </div>

             
              <span className="gateway-label inline-block rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.15em] uppercase mb-3">
                Explore
              </span>

              {/* Title */}
              <h3 className="f-syne text-xl font-bold text-[#0a0f2c] mb-2">
                Portfolio
              </h3>

              {/* Description */}
              <p className="f-dm text-sm leading-6 text-[#0a0f2c]/65">
                Explore my full-stack projects, AI & machine learning applications, technical skills, and professional experience.
              </p>

              {/* Bottom CTA */}
              <div className="gateway-divider mt-4 pt-3 flex items-center justify-between border-t">
                <span className="gateway-cta text-sm font-semibold">
                  View Portfolio
                </span>

                <span className="gateway-next transition-transform duration-300 group-hover:translate-x-2">
                  → Click Here
                </span>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#001f5c]/5 to-transparent pointer-events-none" />
            </TiltCard>
          </div>

        </div>

        {/* Footer */}
        <p className="gateway-footer f-mono text-[9.5px] tracking-widest mt-8 mb-1">tanveer.dev © {new Date().getFullYear()}</p>      </div>
    </>
  );
}