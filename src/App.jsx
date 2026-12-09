import React, { useEffect, useRef, useState } from "react";
import {
  motion as MOTION,
  AnimatePresence,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  Globe,
  Bot,
  Zap,
  Server,
  Share2,
  Disc,
  Cpu,
  Terminal,
  Eye,
  Activity,
  Power,
  Flame,
  X,
  Monitor,
  HardDrive,
  Laptop,
  ChevronDown,
} from "lucide-react";

const DISCORD_ID = "900965149496737874";
const AMBER = "#f5a623";

const SpecsModal = ({ isOpen, onClose, activeColor, reduceMotion }) => {
  const specs = [
    { label: "PROCESSOR", value: "Intel i9 13th Gen", icon: <Cpu size={14} /> },
    { label: "GRAPHICS", value: "RTX 4060Ti", icon: <Activity size={14} /> },
    { label: "MEMORY", value: "32GB DDR4 RAM", icon: <Zap size={14} /> },
    { label: "DISPLAY", value: "240Hz Screen", icon: <Monitor size={14} /> },
    { label: "CHASSIS", value: "ROG Strix G18 (Latest)", icon: <HardDrive size={14} /> },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <MOTION.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[30000] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <MOTION.section
            role="dialog" aria-modal="true" aria-labelledby="specs-title"
            initial={reduceMotion ? false : { scale: 0.96, y: 12 }}
            animate={{ scale: 1, y: 0 }} exit={{ scale: 0.97, opacity: 0 }}
            className="w-full max-w-[450px] overflow-hidden rounded-3xl border border-amber-400/20 bg-[#0a0a0c] shadow-[0_0_60px_rgba(245,166,35,.12)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/5 p-6">
              <h2 id="specs-title" className="text-xs font-black uppercase tracking-[0.3em] text-white/70">System Specifications</h2>
              <button type="button" onClick={onClose} aria-label="Close specifications" className="rounded-lg p-2 text-white/60 hover:text-white"><X size={18} /></button>
            </div>
            <div className="relative flex items-center justify-center bg-gradient-to-b from-amber-300/[0.05] to-transparent py-10">
              <Laptop size={76} style={{ color: activeColor }} strokeWidth={1} />
              {!reduceMotion && <MOTION.div aria-hidden="true" className="absolute h-px w-24" style={{ backgroundColor: activeColor, boxShadow: `0 0 12px ${activeColor}` }} initial={{ y: -28, opacity: 0 }} animate={{ y: 28, opacity: [0, 0.7, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} />}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{ background: `radial-gradient(circle, ${activeColor} 0%, transparent 70%)` }} />
            </div>
            <div className="space-y-5 p-8">
              {specs.map((spec) => <div key={spec.label} className="group flex items-center gap-4"><div style={{ color: activeColor }} className="opacity-70 group-hover:opacity-100">{spec.icon}</div><div><p className="mb-0.5 text-[9px] font-black uppercase tracking-widest text-white/40">{spec.label}</p><p className="text-sm font-bold text-white/90">{spec.value}</p></div></div>)}
            </div>
            <div className="bg-white/[0.02] p-4 text-center"><p className="font-mono text-[8px] uppercase tracking-widest text-white/30">Hardware ID: ROG-STRIX-G18-V2026</p></div>
          </MOTION.section>
        </MOTION.div>
      )}
    </AnimatePresence>
  );
};

const CommandPalette = ({ isOpen, onClose, reduceMotion }) => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState(["> MAINFRAME_READY", '> TYPE "HELP" FOR COMMANDS']);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const submit = (event) => {
    if (event.key !== "Enter") return;
    const command = input.toLowerCase().trim();
    const responses = {
      help: "AVAIL: WHOAMI, SKILLS, PROJECTS, CONTACT, DISCORD, CLEAR, EXIT",
      whoami: "ZORQ // FULL-STACK ARCHITECT // INDIA",
      skills: "SYSTEMS: DISCORD AUTOMATION, ROBLOX MECHANICS, SERVER ARCHITECTURE, WEB INFRASTRUCTURE",
      projects: "PROJECT INDEX: DISCORD AUTOMATION, ROBLOX MECHANICS, SERVER ARCHITECTURE, CROSS-PLATFORM SYNC, WEB INFRASTRUCTURE",
      contact: "CONTACT CHANNEL: OPEN THE DISCORD PROFILE LINK ON THIS PAGE",
    };
    if (command === "clear") { setHistory(["> CACHE_CLEARED"]); setInput(""); return; }
    if (command === "exit") { onClose(); setInput(""); return; }
    if (command === "discord") window.open(`https://discord.com/users/${DISCORD_ID}`, "_blank", "noopener,noreferrer");
    if (command === "projects" || command === "skills") document.getElementById(command)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    setHistory((previous) => [...previous.slice(-4), `> ${command.toUpperCase() || "_"}`, responses[command] || (command === "discord" ? "OPENING DISCORD PROFILE..." : `ERR: ${command.toUpperCase()}_NOT_FOUND`)]);
    setInput("");
  };

  return <AnimatePresence>{isOpen && <MOTION.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[20000] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm" onClick={onClose}>
    <MOTION.section role="dialog" aria-modal="true" aria-label="Mainframe command prompt" initial={reduceMotion ? false : { scale: 0.96, y: 10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.98, opacity: 0 }} className="w-full max-w-[440px] rounded-xl border border-amber-400/30 bg-[#080807] p-1 shadow-[0_0_60px_rgba(0,0,0,.8)]" onClick={(event) => event.stopPropagation()}>
      <div className="relative overflow-hidden rounded-lg border border-white/10 bg-[#0c0b08] p-5">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(245,166,35,.16) 3px)" }} />
        <div className="relative mb-4 flex items-center justify-between border-b border-amber-500/20 pb-3"><div className="flex items-center gap-2 text-amber-400"><Activity size={13} /><span className="font-mono text-[10px] tracking-widest">ZORQ_TERMINAL // READY</span></div><button onClick={onClose} aria-label="Close command prompt" className="rounded p-1 text-white/40 hover:text-white"><X size={16} /></button></div>
        <div aria-live="polite" className="relative mb-4 flex h-28 flex-col justify-end overflow-hidden font-mono text-[10px] leading-relaxed text-amber-200/75">{history.map((line, index) => <div key={`${index}-${line}`}>{line}</div>)}</div>
        <label className="relative flex items-center gap-2 border border-amber-500/20 bg-black/60 p-3"><span className="font-mono text-amber-400">~</span><input ref={inputRef} aria-label="Enter a command" autoComplete="off" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={submit} className="w-full bg-transparent font-mono text-xs text-amber-100 outline-none placeholder:text-white/25" placeholder="type help" /></label>
      </div>
    </MOTION.section>
  </MOTION.div>}</AnimatePresence>;
};

const EntryScreen = ({ onEnter, cursorX, cursorY, showCustomCursor, reduceMotion }) => (
  <MOTION.main initial={reduceMotion ? false : { opacity: 1 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }} transition={{ duration: reduceMotion ? 0.15 : 0.5 }} className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center overflow-hidden bg-[#050505] px-5 text-center ${showCustomCursor ? "cursor-none" : ""}`}>
    <div aria-hidden="true" className="absolute inset-0 opacity-30" style={{ background: `radial-gradient(circle at 50% 48%, ${AMBER}1c, transparent 52%)` }} />
    <div aria-hidden="true" className="grain-overlay pointer-events-none absolute inset-0" />
    {showCustomCursor && <MOTION.div aria-hidden="true" className="custom-cursor" style={{ x: cursorX, y: cursorY }} />}
    <MOTION.div initial={reduceMotion ? false : { y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reduceMotion ? 0 : 0.55 }} className="relative z-10">
      <div className="mb-6 flex items-center justify-center gap-3 text-amber-400"><span className="h-px w-12 bg-gradient-to-r from-transparent to-amber-300/50"/><Eye size={17}/><span className="h-px w-12 bg-gradient-to-l from-transparent to-amber-300/50"/></div>
      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.45em] text-amber-400/60">ZORQ.PAGE // SECURE ACCESS</p>
      <h1 className="mb-3 text-4xl font-black italic tracking-tight text-white sm:text-6xl md:text-7xl">WELCOME, <span className="text-amber-400">VISITOR.</span></h1>
      <p className="mb-10 font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">Establishing secure handshake <span className="motion-safe:animate-pulse">_</span></p>
      <MOTION.button type="button" onClick={onEnter} whileHover={reduceMotion ? undefined : { scale: 1.025 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }} className="group relative rounded-full border border-amber-400/25 bg-amber-300/[0.06] px-9 py-4 text-[11px] font-black uppercase tracking-[0.28em] text-amber-100 shadow-[0_0_40px_rgba(245,166,35,.12)] transition-colors hover:bg-amber-300/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300">Access Mainframe <ChevronDown className="ml-2 inline-block" size={13}/></MOTION.button>
    </MOTION.div>
    <div className="absolute bottom-8 left-5 flex items-center gap-3 font-mono text-[8px] uppercase tracking-widest text-amber-200/45 sm:left-10"><Cpu size={13}/><span>Session stabilized // ZQ-01</span></div>
  </MOTION.main>
);

const MainPage = ({ lanyard, time, cursorX, cursorY, bgTextX, bgTextY, status, showCustomCursor, reduceMotion }) => {
  const isPlaying = !!lanyard.spotify || lanyard.listening_to_spotify;
  const customStatus = lanyard.activities?.find((activity) => activity.type === 4)?.state;
  const [isLevelHovered, setIsLevelHovered] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);
  const [expandedProject, setExpandedProject] = useState(null);
  const [logs, setLogs] = useState([]);
  const [isLowPower, setIsLowPower] = useState(false);
  const [isOverclocked, setIsOverclocked] = useState(false);
  const [isVisible, setIsVisible] = useState(!document.hidden);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [achievement, setAchievement] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onVisibility = () => setIsVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!isPaletteOpen && !isSpecsOpen) return undefined;
    const previouslyFocused = document.activeElement;
    const frame = window.requestAnimationFrame(() => {
      document.querySelector('[role="dialog"] input, [role="dialog"] button')?.focus();
    });
    const trapTab = (event) => {
      if (event.key !== "Tab") return;
      const dialog = document.querySelector('[role="dialog"]');
      const focusable = dialog?.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href]');
      if (!focusable?.length) return;
      const first = focusable[0]; const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", trapTab);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", trapTab);
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) previouslyFocused.focus();
    };
  }, [isPaletteOpen, isSpecsOpen]);

  useEffect(() => {
    if (!isPlaying || !lanyard.spotify?.timestamps || !isVisible || isLowPower) return undefined;
    const update = () => {
      const { start, end } = lanyard.spotify.timestamps;
      setProgress(Math.min(Math.max(((Date.now() - start) / (end - start)) * 100, 0), 100));
    };
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, lanyard.spotify, isVisible, isLowPower]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "`" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
        event.preventDefault();
        setIsPaletteOpen((previous) => !previous);
      }
      if (event.key === "Escape") { setIsPaletteOpen(false); setIsSpecsOpen(false); }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const sequence = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    let position = 0;
    const onSequence = (event) => {
      if (["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
      position = event.key.toLowerCase() === sequence[position].toLowerCase() ? position + 1 : 0;
      if (position === sequence.length) {
        position = 0;
        setAchievement(true);
        window.setTimeout(() => setAchievement(false), 3600);
      }
    };
    window.addEventListener("keydown", onSequence);
    return () => window.removeEventListener("keydown", onSequence);
  }, []);

  useEffect(() => {
    if (isLowPower || !isVisible) return undefined;
    const phrases = isOverclocked ? ["OVERCLOCK_ACTIVE", "VOLTAGE_NOMINAL", "FAN_CURVE_UPDATED"] : ["Kernel stabilized", "Memory heap optimized", "Handshake active", "Encrypted link maintained"];
    const timer = window.setInterval(() => setLogs((previous) => [...previous.slice(-5), { id: Date.now(), text: `SYSTEM: ${phrases[Math.floor(Math.random() * phrases.length)]}` }]), isOverclocked ? 4500 : 9000);
    return () => window.clearInterval(timer);
  }, [isOverclocked, isLowPower, isVisible]);

  const calculateLevel = () => {
    const birthDate = new Date(2008, 5, 20); const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    if (today.getMonth() < birthDate.getMonth() || (today.getMonth() === birthDate.getMonth() && today.getDate() < birthDate.getDate())) age--;
    return age;
  };
  const getDaysUntilBirthday = () => {
    const today = new Date(); let nextBirthday = new Date(today.getFullYear(), 5, 20);
    if (today > nextBirthday) nextBirthday.setFullYear(today.getFullYear() + 1);
    return Math.ceil((nextBirthday - today) / 86400000);
  };
  const yearProgress = () => {
    const now = new Date(); const start = new Date(now.getFullYear(), 0, 1); const end = new Date(now.getFullYear() + 1, 0, 1);
    return ((now - start) / (end - start)) * 100;
  };
  const projects = [
    { name: "Discord Automation", desc: "Advanced bot architectures.", icon: <Bot size={18}/> },
    { name: "Roblox Mechanics", desc: "Optimized movement physics.", icon: <Zap size={18}/> },
    { name: "Server Architecture", desc: "Environment deployment.", icon: <Server size={18}/> },
    { name: "Cross-Platform Sync", desc: "Discord relay bridges.", icon: <Share2 size={18}/> },
    { name: "Web Infrastructure", desc: "High-availability hosting.", icon: <Globe size={18}/> },
  ];
  const panelMotion = (index = 0) => reduceMotion ? { initial: false } : { initial: { opacity: 0, y: 12 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 }, transition: { duration: 0.35, delay: index * 0.055 } };
  const accent = isOverclocked ? "#ff8a24" : AMBER;
  const playTick = () => {
    if (!soundEnabled) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator(); const gain = context.createGain();
    oscillator.type = "sine"; oscillator.frequency.value = 720;
    gain.gain.setValueAtTime(0.025, context.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.045);
    oscillator.connect(gain); gain.connect(context.destination); oscillator.start(); oscillator.stop(context.currentTime + 0.05);
    oscillator.onended = () => context.close();
  };

  return <MOTION.main initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} className={`relative min-h-screen overflow-hidden bg-[#080807] pb-52 text-white selection:bg-amber-400/25 ${showCustomCursor ? "cursor-none" : ""}`}>
    <CommandPalette isOpen={isPaletteOpen} onClose={() => setIsPaletteOpen(false)} reduceMotion={reduceMotion}/>
    <AnimatePresence>{achievement && <MOTION.div role="status" initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="fixed left-1/2 top-20 z-[40000] -translate-x-1/2 rounded-xl border border-amber-300/30 bg-[#17120a] px-5 py-3 text-center shadow-[0_0_32px_rgba(245,166,35,.12)]"><p className="font-mono text-[9px] uppercase tracking-[0.2em] text-amber-300">Achievement unlocked</p><p className="mt-1 text-xs font-bold text-white/85">FOUND THE MAINFRAME</p></MOTION.div>}</AnimatePresence>
    <SpecsModal isOpen={isSpecsOpen} onClose={() => setIsSpecsOpen(false)} activeColor={accent} reduceMotion={reduceMotion || isLowPower || !isVisible}/>
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 opacity-[0.12]" style={{ backgroundImage: "linear-gradient(rgba(245,166,35,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(245,166,35,.06) 1px, transparent 1px)", backgroundSize: "72px 72px", maskImage: "linear-gradient(to bottom, black, transparent 90%)" }}/>
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(245,166,35,.08),transparent_60%)]"/>
    {!isLowPower && showCustomCursor && !reduceMotion && <MOTION.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-0 h-72 w-72 rounded-full opacity-[0.11] blur-[80px]" style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-50%", backgroundColor: accent }} />}
    <MOTION.div aria-hidden="true" style={reduceMotion ? undefined : { x: bgTextX, y: bgTextY, translateX: "-50%", translateY: "-50%" }} className="pointer-events-none fixed left-1/2 top-1/2 z-0 hidden -translate-x-1/2 -translate-y-1/2 select-none sm:block"><span className="font-black leading-none text-white/[0.018]" style={{ fontSize: "clamp(14rem, 26vw, 32rem)" }}>ZORQ</span></MOTION.div>
    {showCustomCursor && <MOTION.div aria-hidden="true" className="custom-cursor" style={{ x: cursorX, y: cursorY, backgroundColor: accent }} />}

    <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-7 sm:px-8"><a href="#top" className="font-mono text-sm font-black tracking-[0.22em] text-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300">ZORQ<span className="text-white/40">.PAGE</span></a><span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/40"><span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: status === "online" ? "#4ade80" : status === "idle" ? "#fbbf24" : status === "dnd" ? "#f87171" : "#64748b" }}/>{status} // INDIA</span></header>

    <div id="top" className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-stretch gap-5 px-5 pb-10 sm:px-8 lg:grid-cols-12 lg:gap-6">
      <MOTION.section {...panelMotion(0)} aria-label="Profile" className="surface-card relative flex flex-col items-center rounded-3xl p-7 sm:p-8 lg:col-span-4">
        <div className="relative mb-5"><img src={`https://cdn.discordapp.com/avatars/${lanyard.discord_user.id}/${lanyard.discord_user.avatar}.png?size=256`} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = `https://cdn.discordapp.com/embed/avatars/${Number(lanyard.discord_user.discriminator || 0) % 5}.png`; }} className="h-28 w-28 rounded-full border-2 border-amber-400/50 object-cover shadow-[0_0_32px_rgba(245,166,35,.15)] sm:h-32 sm:w-32" alt="Zorq's Discord avatar"/>
          <span className="absolute bottom-1 right-1 h-5 w-5 rounded-full border-[3px] border-[#11100d]" style={{ backgroundColor: status === "online" ? "#4ade80" : status === "idle" ? "#fbbf24" : status === "dnd" ? "#f87171" : "#64748b" }} title={`Discord ${status}`} />
          {customStatus && <span className="absolute -right-2 top-2 max-w-40 truncate rounded-full border border-white/10 bg-[#201b12] px-3 py-1.5 text-[10px] text-white/80">{customStatus}</span>}
        </div>
        <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-amber-400/65">Identity verified</p><h1 className="mt-2 text-3xl font-black uppercase tracking-tight">Zorq</h1><p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-200/65">Full-Stack Architect</p>
        <div className="mt-7 w-full rounded-2xl border border-white/[0.07] bg-black/25 p-5">
          <div className="mb-3 flex items-end justify-between"><div><p className="text-[9px] font-black uppercase tracking-widest text-white/55">{isLevelHovered ? "Days until birthday" : "Current level"}</p>{isLevelHovered && <p className="mt-1 text-[10px] text-white/45">{getDaysUntilBirthday()} days</p>}</div><p className="text-2xl font-black text-white">{calculateLevel()}</p></div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><MOTION.div initial={{ scaleX: 0 }} animate={{ scaleX: yearProgress() / 100 }} transition={{ duration: reduceMotion ? 0 : 0.8, ease: "easeOut" }} style={{ backgroundColor: accent, transformOrigin: "left", boxShadow: `0 0 12px ${accent}66` }} className="h-full w-full"/></div>
          <div className="mt-2 flex justify-between font-mono text-[8px] uppercase tracking-wider text-white/40"><span>{yearProgress().toFixed(1)}% EXP</span><button type="button" onMouseEnter={() => setIsLevelHovered(true)} onMouseLeave={() => setIsLevelHovered(false)} onFocus={() => setIsLevelHovered(true)} onBlur={() => setIsLevelHovered(false)} className="rounded focus-visible:outline focus-visible:outline-1 focus-visible:outline-amber-300">Next: LVL {calculateLevel() + 1}</button></div>
        </div>
        <button type="button" onClick={() => setIsSpecsOpen(true)} className="control-button mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3.5 text-[10px] font-black uppercase tracking-[0.18em] text-black hover:bg-amber-300"><Monitor size={14}/> View Specifications</button>
        <div className="mt-5 flex w-full justify-center gap-3"><a aria-label="Open Discord profile" target="_blank" rel="noreferrer" href={`https://discord.com/users/${DISCORD_ID}`} onClick={playTick} className="rounded-lg border border-white/10 px-3 py-2 font-mono text-[9px] uppercase tracking-widest text-white/55 hover:border-amber-400/40 hover:text-amber-200">Discord ↗</a></div>
      </MOTION.section>

      <div className="relative z-10 flex flex-col gap-5 lg:col-span-8">
        <section id="projects" aria-label="Projects" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {projects.map((project, index) => <MOTION.button {...panelMotion(index + 1)} type="button" id={index === 0 ? "skills" : undefined} key={project.name} aria-expanded={expandedProject === project.name} onClick={() => { playTick(); setExpandedProject((current) => current === project.name ? null : project.name); }} className="surface-card group rounded-2xl p-5 text-left transition-colors hover:border-amber-400/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300">
            <div className="mb-4 flex items-center justify-between"><span className="text-amber-400">{project.icon}</span><ChevronDown size={14} className={`text-white/30 transition-transform ${expandedProject === project.name ? "rotate-180" : ""}`}/></div><h2 className="text-sm font-bold text-white/90">{project.name}</h2><p className="mt-1 text-[10px] leading-relaxed text-white/45">{project.desc}</p><AnimatePresence initial={false}>{expandedProject === project.name && <MOTION.p initial={reduceMotion ? false : { opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 border-t border-amber-400/15 pt-3 text-[10px] leading-relaxed text-amber-100/65">PROJECT NOTES // DETAILS NOT YET PUBLISHED</MOTION.p>}</AnimatePresence>
          </MOTION.button>)}
          <MOTION.section {...panelMotion(6)} aria-label="Spotify activity" className="surface-card flex min-h-32 items-center gap-4 rounded-2xl p-5">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-amber-300/25 bg-black/30">{isPlaying && lanyard.spotify?.album_art_url ? <MOTION.img animate={isVisible && !isLowPower && !reduceMotion ? { rotate: 360 } : { rotate: 0 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} src={lanyard.spotify.album_art_url} className="h-full w-full rounded-full object-cover" alt="Currently playing album artwork"/> : <Disc className="m-4 text-white/35" size={22}/>}</div>
          <div className="min-w-0 flex-1"><p className="mb-1 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300"><span className={`h-1.5 w-1.5 rounded-full ${isPlaying ? "bg-green-400" : "bg-white/20"}`}/>{isPlaying ? "Spotify // Live" : "Spotify // Offline"}</p><h2 className="truncate text-xs font-semibold text-white/85">{isPlaying && lanyard.spotify ? lanyard.spotify.song : "Awaiting signal..."}</h2>{isPlaying && lanyard.spotify && <p className="mt-0.5 truncate text-[10px] text-white/40">{lanyard.spotify.artist}</p>}<div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10"><MOTION.div animate={{ scaleX: progress / 100 }} transition={{ duration: reduceMotion ? 0 : 0.5 }} style={{ transformOrigin: "left" }} className="h-full w-full bg-amber-400"/></div></div>
          </MOTION.section>
        </section>
        <section aria-label="System status" className="grid grid-cols-3 gap-3">{[{ label: "Signal", value: isOverclocked ? "REDACTED" : status }, { label: "Location", value: isOverclocked ? "VOID" : "INDIA" }, { label: "Ping", value: isOverclocked ? "0.000MS" : "0.002MS" }].map((item) => <div key={item.label} className="surface-card rounded-xl p-3 text-center"><p className="mb-1 font-mono text-[8px] uppercase tracking-widest text-white/40">{item.label}</p><p className="text-[10px] font-bold uppercase text-amber-300">{item.value}</p></div>)}</section>
        <section aria-label="Mainframe log" className="surface-card min-h-24 rounded-2xl p-4"><div className="mb-3 flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-amber-300/70"><Terminal size={12}/> Mainframe live log {(!isVisible || isLowPower) && <span className="text-white/35">// PAUSED</span>}</div><div aria-live="polite" className="space-y-1 font-mono text-[9px] uppercase tracking-wider text-white/40">{logs.slice(-3).map((log) => <p key={log.id}><span className="mr-2 text-amber-400">&gt;&gt;</span>{log.text}</p>)}{logs.length === 0 && <p>Signal stable // awaiting next event</p>}</div></section>
      </div>
    </div>

    <footer className="fixed inset-x-0 bottom-0 z-[100] border-t border-amber-400/10 bg-[#080807]/90 px-4 py-3 backdrop-blur-xl sm:px-8"><div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
      <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start"><button type="button" aria-pressed={isOverclocked} onClick={() => { playTick(); setIsOverclocked((value) => !value); }} className={`control-button flex items-center gap-2 rounded-full border px-3 py-2 font-mono text-[8px] uppercase tracking-wider sm:text-[9px] ${isOverclocked ? "border-amber-400/50 bg-amber-400 text-black" : "border-white/10 bg-white/[0.03] text-white/55 hover:border-amber-400/30 hover:text-amber-200"}`}><Flame size={13}/>{isOverclocked ? "Core Overclocked" : "System Idle"}</button><button type="button" aria-pressed={isLowPower} onClick={() => { playTick(); setIsLowPower((value) => !value); }} className={`control-button flex items-center gap-2 rounded-full border px-3 py-2 font-mono text-[8px] uppercase tracking-wider sm:text-[9px] ${isLowPower ? "border-amber-400/40 bg-amber-400/10 text-amber-200" : "border-white/10 bg-white/[0.03] text-white/55 hover:border-amber-400/30 hover:text-amber-200"}`}><Power size={13}/>{isLowPower ? "Low Power On" : "Low Power Mode"}</button><button type="button" aria-pressed={soundEnabled} onClick={() => setSoundEnabled((value) => !value)} className="control-button rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[8px] uppercase tracking-wider text-white/55 hover:border-amber-400/30 hover:text-amber-200 sm:text-[9px]">Sound {soundEnabled ? "On" : "Off"}</button><button type="button" onClick={() => setIsPaletteOpen(true)} className="control-button flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[8px] uppercase tracking-wider text-white/55 hover:border-amber-400/30 hover:text-amber-200 sm:text-[9px]"><Terminal size={13}/><span>Prompt</span><kbd className="rounded border border-white/15 px-1.5 py-0.5">`</kbd></button></div>
      <time className="font-mono text-lg font-bold tracking-[0.2em] text-amber-200 sm:text-xl" aria-label={`Local time ${time}`}>{time}</time>
    </div></footer>
  </MOTION.main>;
};

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [lanyard, setLanyard] = useState(null);
  const [fetchError, setFetchError] = useState(false);
  const [isRetrying, setIsRetrying] = useState(false);
  const [time, setTime] = useState(() => new Date().toLocaleTimeString());
  const reduceMotion = useReducedMotion();
  const finePointer = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const showCustomCursor = finePointer && !reduceMotion;
  const cursorX = useSpring(0, { stiffness: 600, damping: 32 });
  const cursorY = useSpring(0, { stiffness: 600, damping: 32 });
  const bgTextX = useTransform(cursorX, [0, 2000], [10, -10]);
  const bgTextY = useTransform(cursorY, [0, 1000], [10, -10]);

  useEffect(() => {
    let active = true;
    let inFlight = false;
    const fetchData = async () => {
      if (inFlight || document.hidden) return;
      inFlight = true;
      try {
        const response = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`);
        if (!response.ok) throw new Error("Presence request failed");
        const json = await response.json();
        if (!json.success || !json.data?.discord_user) throw new Error("Presence unavailable");
        if (active) { setLanyard(json.data); setFetchError(false); }
      } catch {
        if (active) setFetchError(true);
      } finally { inFlight = false; }
    };
    const updateTime = () => { if (active && !document.hidden) setTime(new Date().toLocaleTimeString()); };
    fetchData();
    const presenceTimer = window.setInterval(fetchData, 15000);
    const clockTimer = window.setInterval(updateTime, 1000);
    const onVisibility = () => { if (!document.hidden) { fetchData(); updateTime(); } };
    document.addEventListener("visibilitychange", onVisibility);
    const handlePointer = (event) => { cursorX.set(event.clientX); cursorY.set(event.clientY); };
    if (finePointer) window.addEventListener("pointermove", handlePointer, { passive: true });
    return () => { active = false; window.clearInterval(presenceTimer); window.clearInterval(clockTimer); document.removeEventListener("visibilitychange", onVisibility); window.removeEventListener("pointermove", handlePointer); };
  }, [cursorX, cursorY, finePointer]);

  const status = lanyard?.discord_status || "offline";
  if (!lanyard) return <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#080807] px-5 text-center text-white" aria-live="polite"><div className="mb-2 h-8 w-8 rounded-full border-2 border-amber-300/20 border-t-amber-300 motion-safe:animate-spin" aria-hidden="true"/><p className="font-mono text-[11px] uppercase tracking-[0.24em] text-amber-200">{fetchError ? "Signal unavailable" : "Establishing secure handshake"}</p><p className="max-w-sm text-xs text-white/45">{fetchError ? "The live presence service did not respond. Try reconnecting to the mainframe." : "Connecting to live presence..."}</p>{fetchError && <button type="button" disabled={isRetrying} onClick={async () => { setIsRetrying(true); try { const response = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`); const json = await response.json(); if (!response.ok || !json.success || !json.data?.discord_user) throw new Error("Presence unavailable"); setLanyard(json.data); setFetchError(false); } catch { setFetchError(true); } finally { setIsRetrying(false); } }} className="control-button mt-2 rounded-full border border-amber-400/30 px-5 py-2 font-mono text-[10px] uppercase tracking-widest text-amber-200 hover:bg-amber-400/10 disabled:opacity-50">{isRetrying ? "Reconnecting..." : "Retry connection"}</button>}</main>;
  return <AnimatePresence mode="wait">{hasEntered ? <MainPage key="dashboard" lanyard={lanyard} time={time} cursorX={cursorX} cursorY={cursorY} bgTextX={bgTextX} bgTextY={bgTextY} status={status} showCustomCursor={showCustomCursor} reduceMotion={reduceMotion}/> : <EntryScreen key="entry" onEnter={() => setHasEntered(true)} cursorX={cursorX} cursorY={cursorY} showCustomCursor={showCustomCursor} reduceMotion={reduceMotion}/>}</AnimatePresence>;
}
