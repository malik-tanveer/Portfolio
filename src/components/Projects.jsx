import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Github,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  FolderKanban,
  Sparkles,
  Tag,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: "smartbiz",
    title: "SmartBiz OS",
    desc: "A business management platform designed to help businesses manage their daily operations through a centralized digital workspace.",
    tags: ["React", "TypeScript", "Firebase", "Business Management"],
    category: "Full-Stack",
    img: "./smartbiz-project.png",
    github: "https://github.com/malik-tanveer/SmartBiz_OS",
    live: "https://smartbiz-os-92c8b.web.app/",
    featured: true,
  },
  {
    id: "shark",
    title: "Sofotonic Shark PK",
    desc: "An AI-powered startup evaluation platform that analyzes business pitches, provides investor-style feedback, and helps founders identify areas for improvement.",
    tags: ["Python", "AI", "Gemini API", "Streamlit"],
    category: "AI & Machine Learning",
    img: "./sharksofo-project.png",
    github: "https://github.com/malik-tanveer/Shark-Sofotonic",
    live: "https://shark-sofotonic.streamlit.app/",
    featured: true,
  },
  {
    id: "ragflow",
    title: "Sofotonic RAGFlow",
    desc: "A PDF question-answering application using Retrieval-Augmented Generation (RAG) to retrieve relevant document content and generate context-based answers with source references.",
    tags: [
      "Python",
      "LangChain",
      "ChromaDB",
      "Hugging Face",
      "Gemini",
      "Streamlit",
    ],
    category: "AI & Machine Learning",
    img: "./ragflow-project.png",
    github: "https://github.com/malik-tanveer/RAG-SMIT-Assigment",
    live: "https://rag-sofo.streamlit.app/",
    featured: true,
  },
  {
    id: "sofo",
    title: "Sofotonic",
    desc:
      "A modern digital studio website featuring services, software products, project inquiries, and a secure admin CMS for managing website content.",
    tags: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "Firestore",
      "Framer Motion",
    ],
    category: "Full-Stack",
    img: "./sofotonic-project.png",
    github: "https://github.com/malik-tanveer/sofotonic",
    live: "https://sofotonic.vercel.app/",
    featured: true,
  },
  {
    id: 7,
    title: "Fruit & Vegetable Classification",
    desc: "A deep learning image classification application trained with a CNN model to recognize 36 fruit and vegetable categories, using TensorFlow and Keras.",
    tags: ["Python", "TensorFlow", "Keras", "CNN", "Streamlit"],
    category: "AI & Machine Learning",
    img: "/cnn-project.png",
    github: "https://github.com/malik-tanveer/Fruit_Veg_Model_development",
    live: "https://fruit-veg.streamlit.app/",
  },
  {
    id: 1,
    title: "Expense Tracker",
    category: "Full-Stack",
    desc: "A personal expense management application for tracking transactions, managing budgets, and visualizing spending through interactive charts.",
    tags: ["React", "TypeScript", "Firebase", "Chart.js"],
    img: "/expense-project.png",
    github: "https://github.com/malik-tanveer/Expense-tracker-app",
    live: "https://expense-tracker-b28ca.web.app/",
  },
  {
    id: 2,
    title: "Freelance Manager",
    category: "Full-Stack",
    desc: "A freelance project management dashboard for organizing client information, managing projects, and tracking payments in one place.",
    tags: ["React", "TypeScript", "Firebase", "Firestore"],
    img: "/freelance-project.png",
    github: "https://github.com/malik-tanveer/Freelance_Project_Manager/",
    live: "https://freelance-project-manage-c1.web.app/",
  },
  {
    id: 5,
    title: "CryptoView",
    category: "Frontend",
    desc: "A cryptocurrency dashboard that displays coin prices and market information using the CoinGecko API in a responsive interface.",
    tags: ["React", "JavaScript", "Tailwind CSS", "CoinGecko API"],
    img: "/crypto-project.png",
    github: "https://github.com/malik-tanveer/CryptoView",
    live: "https://crypto-8a576.web.app/",
  },
  {
    id: 11,
    title: "Weather App",
    category: "Frontend",
    desc: "A responsive weather application that lets users search for weather information and switch between light and dark themes.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    img: "/weather-app.png",
    github: "https://github.com/malik-tanveer/weather-app",
    live: "https://weather-app-aykays.vercel.app/",
  },
  {
    id: 3,
    title: "MT Quran",
    category: "Frontend",
    desc: "A Quran web application that allows users to explore Surahs, browse Paras, and view daily prayer times through API integration.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Quran API"],
    img: "/mt-quran.png",
    github: "https://github.com/malik-tanveer/Web-Ramdan",
    live: "https://web-ramdan.vercel.app/",
  },
  {
    id: 4,
    title: "Movie App",
    category: "Frontend",
    desc: "A movie discovery application that allows users to explore and search movies and TV dramas using the TMDB API.",
    tags: ["React", "TypeScript", "Tailwind CSS", "TMDB API"],
    img: "/movie-project.png",
    github: "https://github.com/malik-tanveer/Movie",
    live: "https://movie-six-sand.vercel.app/",
  },
  {
    id: 6,
    title: "Apartment Website",
    category: "Frontend",
    desc: "A modern apartment showcase website featuring property information, floor plans, amenities, and booking-related interface sections.",
    tags: ["React", "Tailwind CSS", "AOS", "EmailJS"],
    img: "/apartment-project.png",
    github: "https://github.com/malik-tanveer/Apartment-Website",
    live: "https://apartment-65b14.web.app/",
  },
];

const PRIORITY = [
  "SmartBiz OS",
  "Sofotonic Shark PK",
  "Sofotonic RAGFlow",
  // "Fruit & Vegetable Classification",
  "sofo",
  "Expense Tracker",
  "Freelance Manager",
  "CryptoView",
  // "Weather App",
  // "MT Quran",
];
PROJECTS.sort((a, b) => {
  const aIndex = PRIORITY.indexOf(a.title);
  const bIndex = PRIORITY.indexOf(b.title);
  return (
    (aIndex < 0 ? PRIORITY.length : aIndex) -
    (bIndex < 0 ? PRIORITY.length : bIndex)
  );
});

const INITIAL = 6;

function Card({ p, i }) {
  const ref = useRef(null);
  const imgR = useRef(null);
  const [hov, setHov] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { x: i % 2 === 0 ? -50 : 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      },
    );
  }, [i]);

  const enter = () => {
    setHov(true);
    gsap.to(imgR.current, { scale: 1.06, duration: 0.45, ease: "power2.out" });
    gsap.to(ref.current, { y: -4, duration: 0.25 });
  };
  const leave = () => {
    setHov(false);
    gsap.to(imgR.current, { scale: 1, duration: 0.35 });
    gsap.to(ref.current, { y: 0, duration: 0.25 });
  };

  const hasImg = p.img && p.img !== "#";

  return (
    <div
      ref={ref}
      className="project-card rounded-2xl border border-[#001f5c]/10 bg-white overflow-hidden transition-all duration-200 hover:border-[#001f5c]/25 hover:shadow-xl"
      style={{ opacity: 0 }}
      onMouseEnter={enter}
      onMouseLeave={leave}
    >
      {/* Image area */}
      <div
        className="project-cover relative w-full overflow-hidden bg-[#001f5c]/4"
        style={{ aspectRatio: "16/10" }}
      >
        {hasImg ? (
          <img
            ref={imgR}
            src={p.img}
            alt={p.title}
            className="w-full h-full object-cover block"
            loading="eager"
          />
        ) : (
          <div
            ref={imgR}
            className="w-full h-full flex items-center justify-center"
          >
            <div className="project-placeholder flex flex-col items-center gap-3 text-[#001f5c]/55">
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/75 shadow-sm">
                <FolderKanban size={30} strokeWidth={1.5} />
              </span>
              <span className="text-sm font-semibold tracking-wide">
                {p.title}
              </span>
            </div>
          </div>
        )}

        {/* Overlay */}
        {p.featured && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold text-[#0a0f2c]">
            <Sparkles size={12} /> Featured
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="project-details p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="text-base font-bold text-[#0a0f2c] tracking-tight">
            {p.title}
          </h3>
          <span className="shrink-0 rounded-full bg-[#001f5c]/5 px-2.5 py-1 text-[10px] text-[#001f5c]">
            {p.category}
          </span>
        </div>
        <p className="mb-4 min-h-12 text-sm leading-6 text-[#475467]">
          {p.desc}
        </p>
        <div
          className="project-tags mb-4 flex flex-wrap gap-2"
          aria-label="Technologies used"
        >
          {p.tags.map((tag) => (
            <span
              key={tag}
              className="project-tag inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-medium"
            >
              <Tag size={11} />
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-[#001f5c]/10 pt-3">
          <span className="inline-flex items-center gap-1 text-xs text-[#667085]">
            <FolderKanban size={14} /> Project
          </span>
          <div className="flex gap-1.5">
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: hov ? "#001f5c" : "rgba(0,31,92,0.06)",
                  color: hov ? "#fff" : "#001f5c",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <Github size={13} />
              </a>
            )}
            {p.live && p.live !== "#" && (
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: hov ? "#001f5c" : "rgba(0,31,92,0.06)",
                  color: hov ? "#fff" : "#001f5c",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink size={13} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const secRef = useRef(null);
  const pillRef = useRef(null);
  const titleRef = useRef(null);
  const btnRef = useRef(null);
  const [showAll, setShowAll] = useState(false);

  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);
  const visible =
    showAll || filter !== "All" ? filtered : filtered.slice(0, INITIAL);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        pillRef.current,
        { y: -16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: pillRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        },
      );
      gsap.fromTo(
        titleRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        },
      );
    }, secRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [showAll]);

  const toggle = () => {
    if (showAll) {
      setShowAll(false);
      setTimeout(
        () =>
          secRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          }),
        100,
      );
    } else {
      setShowAll(true);
      gsap.fromTo(
        btnRef.current,
        { scale: 0.92 },
        { scale: 1, duration: 0.4, ease: "back.out(2)" },
      );
    }
  };

  return (
    <section ref={secRef} className="w-full px-5 py-4 max-w-[1100px] mx-auto">
      {/* Heading */}
      <div className="mb-10">
        <div
          ref={pillRef}
          className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full border border-[#001f5c]/13 bg-[#001f5c]/3 font-mono"
          style={{ opacity: 0 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#001f5c] animate-pulse" />
          <span className="text-[10.5px] text-[#001f5c]/55 tracking-[0.2em] uppercase">
            my work
          </span>
        </div>
        <h2
          ref={titleRef}
          className="text-[#0a0f2c] font-black leading-none"
          style={{
            fontFamily: "'Syne',sans-serif",
            fontSize: "clamp(1.9rem,4vw,2.8rem)",
            letterSpacing: "-.025em",
            opacity: 0,
          }}
        >
          Projects
        </h2>
      </div>

      {/* Grid */}
      <div
        className="mb-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter projects"
      >
        {[
          "All",
          "Frontend",
          "Full-Stack",
          "AI & Machine Learning",
          // "Data Science",
        ].map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => {
              setFilter(category);
              setShowAll(true);
            }}
            className={`rounded-full border px-4 py-2 text-sm transition ${filter === category ? "bg-[#0a0f2c] text-white" : "bg-white text-[#0a0f2c]"}`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-5 max-md:grid-cols-1 max-lg:grid-cols-2">
        {visible.map((p, i) => (
          <Card key={p.id} p={p} i={i} />
        ))}
      </div>

      {/* Show more btn */}
      <div className="flex justify-center mt-10">
        <button
          ref={btnRef}
          onClick={toggle}
          className="group flex items-center gap-2 px-8 py-3 rounded-2xl border-2 border-[#001f5c]/15 bg-white text-[#001f5c] text-[13px] font-semibold transition-all duration-300 hover:bg-[#001f5c] hover:text-white hover:border-[#001f5c] hover:shadow-2xl hover:-translate-y-1 active:scale-95"
        >
          {showAll ? (
            <>
              <ChevronUp
                size={15}
                className="transition-transform group-hover:-translate-y-0.5"
              />{" "}
              Show Less
            </>
          ) : (
            <>
              <span>Show {PROJECTS.length - INITIAL} More</span>
              <ChevronDown
                size={15}
                className="transition-transform group-hover:translate-y-0.5"
              />
            </>
          )}
        </button>
      </div>
    </section>
  );
}
