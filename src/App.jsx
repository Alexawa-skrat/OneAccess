import { useState, useEffect, useRef, useCallback } from "react"
import {
  Eye, Volume2, Mic, Type, Focus, Layout, ZoomIn, Activity, Globe, Monitor,
  MessageSquare, X, ChevronRight, ChevronLeft, BookOpen, Search, Filter, Bell,
  BarChart2, Users, Settings, Brain, Cpu, Zap, ArrowRight, Check,
  Headphones, Home, TrendingUp, FileText, Clock, Database, Send, Bot,
  Shield, Sliders, Library, HelpCircle, ExternalLink, Menu, Info,
  BookMarked, User, Calendar, RefreshCw, ChevronDown, Star, Layers,
  Minus, Plus, Maximize2, Accessibility, ToggleLeft, ToggleRight,
  Wifi, Wind, AlignLeft, GraduationCap, Building2, PieChart, Sparkles,
  BarChart, LineChart, CheckCircle, AlertCircle, Circle, SlidersHorizontal,
  Play, Pause, Square, Wand2, MicOff, CaptionsOff, Captions
} from "lucide-react"
import {
  BarChart as RBarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart as RLineChart, Line, PieChart as RPieChart, Pie, Cell, CartesianGrid, Legend
} from "recharts"

// ─── Theme ───────────────────────────────────────────────────────────
const C = {
  primary: "#4a7c67",
  primaryDark: "#2d5c48",
  primaryLight: "#e8f3ee",
  primaryMid: "#6fa88e",
  accent: "#3d8b6e",
  bg: "#f8faf9",
  bgAlt: "#f0f6f2",
  bgDeep: "#e8f2ec",
  white: "#ffffff",
  text: "#1a2e26",
  textSec: "#5a7a6e",
  textMut: "#8aa89c",
  border: "#d4e8dd",
  borderMid: "#b8d8c8",
  card: "rgba(255,255,255,0.92)",
  shadow: "0 4px 24px rgba(74,124,103,0.10)",
  shadowSm: "0 2px 12px rgba(74,124,103,0.08)",
  shadowLg: "0 8px 40px rgba(74,124,103,0.15)",
  sage: "#8fae9e",
  mint: "#e0f0e8",
  glass: "rgba(255,255,255,0.85)",
}

const CHART_COLORS = ["#4a7c67","#6fa88e","#a8d5c0","#2d5c48","#c5e8d8"]

// ─── Data ─────────────────────────────────────────────────────────────
const BOOKS = [
  { id:1, title:"Artificial Intelligence: A Modern Approach", author:"Russell, S. & Norvig, P.", year:2020, callNo:"Q335 R8 2020", status:"Available", type:"Book", subject:"Computer Science" },
  { id:2, title:"Universal Design for Learning in the Classroom", author:"Hall, T. E., Meyer, A.", year:2019, callNo:"LC4024 U55 2019", status:"Checked Out", type:"Book", subject:"Education" },
  { id:3, title:"Inclusive Education: International Policy", author:"Armstrong, D.", year:2021, callNo:"LC4065 A76 2021", status:"Available", type:"Journal", subject:"Special Education" },
  { id:4, title:"Human-Computer Interaction Handbook", author:"Jacko, J. A.", year:2022, callNo:"QA76.9 H85 2022", status:"Available", type:"Reference", subject:"HCI" },
  { id:5, title:"Web Accessibility: Web Standards", author:"Thatcher, J. et al.", year:2018, callNo:"TK5105.888 T52 2018", status:"On Reserve", type:"Book", subject:"Web Dev" },
  { id:6, title:"Learning Disabilities Sourcebook", author:"Williams, N.", year:2023, callNo:"RC394.L37 W55 2023", status:"Available", type:"Book", subject:"Psychology" },
]

const ANALYTICS_DATA = {
  monthly: [
    { month:"Jan", users:142, sessions:384, ai:89 },
    { month:"Feb", users:168, sessions:441, ai:112 },
    { month:"Mar", users:195, sessions:512, ai:148 },
    { month:"Apr", users:221, sessions:578, ai:176 },
    { month:"May", users:248, sessions:634, ai:201 },
    { month:"Jun", users:289, sessions:741, ai:234 },
  ],
  features: [
    { name:"Large Text", usage:342, pct:68 },
    { name:"High Contrast", usage:289, pct:57 },
    { name:"AI Assistant", usage:267, pct:53 },
    { name:"Focus Mode", usage:198, pct:39 },
    { name:"Voice Nav", usage:156, pct:31 },
    { name:"Dyslexia Font", usage:134, pct:27 },
    { name:"TTS", usage:112, pct:22 },
    { name:"Captions", usage:98, pct:19 },
  ],
  modes: [
    { name:"Visually Impaired", value:34 },
    { name:"Neurodivergent", value:28 },
    { name:"Elderly Users", value:22 },
    { name:"Deaf Users", value:16 },
  ],
  satisfaction: [
    { label:"Very Satisfied", value:62 },
    { label:"Satisfied", value:24 },
    { label:"Neutral", value:9 },
    { label:"Unsatisfied", value:5 },
  ]
}

// ─── AI Response Engine ───────────────────────────────────────────────
const getAIResponse = async (msg) => {
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: `You are OneAccess AI, an intelligent library reference assistant embedded in a university library OPAC system called eLib. You help users find books, navigate the catalog, provide citation assistance, answer research questions, and explain accessibility features. You are warm, professional, and inclusive. Keep responses concise (2-4 sentences max) and helpful. When recommending books, suggest titles from these subjects if relevant: Artificial Intelligence, Accessibility, Inclusive Education, HCI, Web Development. Always be encouraging and supportive.`,
        messages: [{ role: "user", content: msg }]
      })
    })
    const data = await res.json()
    return data.content?.[0]?.text || "I'm here to help! Could you rephrase your question?"
  } catch {
    const lower = msg.toLowerCase()
    if (lower.includes("citation") || lower.includes("cite") || lower.includes("apa") || lower.includes("mla"))
      return "For APA 7th edition, cite books as: Author, A. A. (Year). Title of work: Capital letter also for subtitle. Publisher. I can help format any source you need."
    if (lower.includes("book") || lower.includes("find") || lower.includes("search") || lower.includes("recommend"))
      return "To search the catalog, use the OPAC search bar above. Try searching by title, author, or subject keyword. I can also recommend specific titles — just tell me your research topic!"
    if (lower.includes("accessibility") || lower.includes("feature") || lower.includes("mode"))
      return "OneAccess offers 10+ accessibility features including large text, high contrast, dyslexia-friendly fonts, and voice navigation. Use the green panel on the left to customize your experience."
    if (lower.includes("opac") || lower.includes("catalog") || lower.includes("library") || lower.includes("how"))
      return "The OPAC allows you to search our full catalog by keyword, title, author, or call number. Use Advanced Search for more specific filters. I'm happy to walk you through any feature!"
    if (lower.includes("hello") || lower.includes("hi") || lower.includes("help"))
      return "Hello! I'm OneAccess AI, your intelligent library assistant. I can help you find resources, cite sources, navigate the catalog, or explain any library service. What do you need today?"
    return "That's a great question! I can help with book searches, citations, research guidance, and library navigation. Could you tell me more about what you're looking for?"
  }
}

// ─── TTS Engine Hook ──────────────────────────────────────────────────
const useTTS = () => {
  const [speaking, setSpeaking] = useState(false)
  const [paused, setPaused] = useState(false)
  const [currentText, setCurrentText] = useState("")
  const utteranceRef = useRef(null)

  const speak = useCallback((text) => {
    if (!window.speechSynthesis) return
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.rate = 0.95
    utter.pitch = 1.0
    utter.volume = 1
    const voices = window.speechSynthesis.getVoices()
    const preferred = voices.find(v => v.lang === "en-US" && v.name.includes("Google")) || voices.find(v => v.lang.startsWith("en")) || voices[0]
    if (preferred) utter.voice = preferred
    utter.onstart = () => { setSpeaking(true); setPaused(false); setCurrentText(text) }
    utter.onend = () => { setSpeaking(false); setPaused(false); setCurrentText("") }
    utter.onerror = () => { setSpeaking(false); setPaused(false); setCurrentText("") }
    utteranceRef.current = utter
    window.speechSynthesis.speak(utter)
  }, [])

  const pause = useCallback(() => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.pause()
      setPaused(true)
    }
  }, [])

  const resume = useCallback(() => {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume()
      setPaused(false)
    }
  }, [])

  const stop = useCallback(() => {
    window.speechSynthesis.cancel()
    setSpeaking(false)
    setPaused(false)
    setCurrentText("")
  }, [])

  return { speak, pause, resume, stop, speaking, paused, currentText }
}

// ─── Voice Recognition Hook ───────────────────────────────────────────
const useVoiceNav = (onCommand) => {
  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [supported, setSupported] = useState(false)
  const recogRef = useRef(null)

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    setSupported(!!SR)
    if (!SR) return
    const recog = new SR()
    recog.continuous = true
    recog.interimResults = true
    recog.lang = "en-US"
    recog.onresult = (e) => {
      let interim = "", final = ""
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript
        if (e.results[i].isFinal) final += t
        else interim += t
      }
      setTranscript(interim || final)
      if (final) {
        onCommand(final.toLowerCase().trim())
        setTranscript("")
      }
    }
    recog.onerror = () => setListening(false)
    recog.onend = () => setListening(false)
    recogRef.current = recog
  }, [onCommand])

  const startListening = useCallback(() => {
    if (!recogRef.current) return
    try { recogRef.current.start(); setListening(true); setTranscript("") } catch {}
  }, [])

  const stopListening = useCallback(() => {
    if (!recogRef.current) return
    recogRef.current.stop(); setListening(false); setTranscript("")
  }, [])

  return { listening, transcript, supported, startListening, stopListening }
}

// ─── AI Personalization Hook ──────────────────────────────────────────
const useAIPersonalization = (a11y) => {
  const [notifications, setNotifications] = useState([])
  const fontIncreaseCount = useRef(0)
  const focusModeCount = useRef(0)
  const notifIdRef = useRef(0)

  const addNotif = (msg) => {
    const id = ++notifIdRef.current
    setNotifications(p => [...p, { id, msg }])
    setTimeout(() => setNotifications(p => p.filter(n => n.id !== id)), 5000)
  }

  useEffect(() => {
    if (a11y.largeText) {
      fontIncreaseCount.current++
      if (fontIncreaseCount.current === 2) {
        addNotif("🤖 AI detected preference for larger text — profile saved automatically")
      }
    }
  }, [a11y.largeText])

  useEffect(() => {
    if (a11y.focusMode) {
      focusModeCount.current++
      if (focusModeCount.current === 1) {
        setTimeout(() => addNotif("💡 AI suggestion: You may benefit from Neurodivergent Mode"), 1500)
      }
    }
  }, [a11y.focusMode])

  useEffect(() => {
    if (a11y.tts) addNotif("🔊 Text-to-Speech enabled — hover books to hear titles aloud")
  }, [a11y.tts])

  useEffect(() => {
    if (a11y.voiceNav) addNotif("🎙 Voice Navigation active — say 'search artificial intelligence' to try")
  }, [a11y.voiceNav])

  useEffect(() => {
    try {
      const prefs = JSON.stringify(a11y)
      localStorage.setItem("oneaccess_prefs", prefs)
    } catch {}
  }, [a11y])

  return { notifications }
}

// ─── Global Styles ────────────────────────────────────────────────────
const GlobalStyles = ({ highContrast }) => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Lora:wght@400;500;600&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'DM Sans', sans-serif; background: ${C.bg}; color: ${C.text}; }
    ::-webkit-scrollbar { width: 5px; height: 5px; }
    ::-webkit-scrollbar-track { background: ${C.bgAlt}; }
    ::-webkit-scrollbar-thumb { background: ${C.borderMid}; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: ${C.sage}; }
    @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
    @keyframes slideIn { from{opacity:0;transform:translateX(-12px)} to{opacity:1;transform:translateX(0)} }
    @keyframes slideInRight { from{opacity:0;transform:translateX(12px)} to{opacity:1;transform:translateX(0)} }
    @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
    @keyframes pulseBig { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.2);opacity:0.7} }
    @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
    @keyframes shimmer { 0%{opacity:0.4} 50%{opacity:0.8} 100%{opacity:0.4} }
    @keyframes spin { to{transform:rotate(360deg)} }
    @keyframes waveBar { 0%,100%{transform:scaleY(0.3)} 50%{transform:scaleY(1)} }
    @keyframes modeTransition { 0%{transform:scale(1)} 30%{transform:scale(1.02)} 100%{transform:scale(1)} }
    @keyframes captionWord { from{opacity:0;transform:translateY(4px)} to{opacity:1;transform:translateY(0)} }
    @keyframes notifIn { from{opacity:0;transform:translateX(100%)} to{opacity:1;transform:translateX(0)} }
    @keyframes notifOut { from{opacity:1;transform:translateX(0)} to{opacity:0;transform:translateX(100%)} }
    @keyframes ripple { 0%{transform:scale(0);opacity:1} 100%{transform:scale(4);opacity:0} }
    @keyframes breathe { 0%,100%{box-shadow:0 0 0 0 rgba(74,124,103,0.4)} 50%{box-shadow:0 0 0 12px rgba(74,124,103,0)} }
    .fade-in { animation: fadeIn 0.4s ease both; }
    .slide-in { animation: slideIn 0.3s ease both; }
    .slide-in-right { animation: slideInRight 0.3s ease both; }
    .slide-up { animation: slideUp 0.4s ease both; }
    .float { animation: float 4s ease-in-out infinite; }
    .pulse { animation: pulse 2s ease-in-out infinite; }
    .pulse-big { animation: pulseBig 1.5s ease-in-out infinite; }
    .spin { animation: spin 1s linear infinite; }
    .breathe { animation: breathe 2s ease-in-out infinite; }
    .transition-all { transition: all 0.3s ease; }
    .mode-transition { animation: modeTransition 0.6s ease; }
    .btn-primary {
      background: ${C.primary}; color: white; border: none; padding: 10px 20px;
      border-radius: 10px; cursor: pointer; font-family: inherit; font-size: 14px;
      font-weight: 500; transition: all 0.2s ease; display: inline-flex; align-items: center; gap: 8px;
    }
    .btn-primary:hover { background: ${C.primaryDark}; transform: translateY(-1px); box-shadow: ${C.shadowSm}; }
    .btn-ghost {
      background: transparent; color: ${C.primary}; border: 1.5px solid ${C.border};
      padding: 9px 18px; border-radius: 10px; cursor: pointer; font-family: inherit;
      font-size: 14px; font-weight: 500; transition: all 0.2s ease; display: inline-flex; align-items: center; gap: 8px;
    }
    .btn-ghost:hover { background: ${C.primaryLight}; border-color: ${C.primaryMid}; }
    .card {
      background: ${C.white}; border-radius: 16px; border: 1px solid ${C.border};
      box-shadow: ${C.shadowSm}; padding: 20px; transition: all 0.25s ease;
    }
    .card:hover { box-shadow: ${C.shadow}; }
    .glass {
      background: ${C.glass}; backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.6); border-radius: 16px;
    }
    .toggle-btn {
      width: 44px; height: 24px; border-radius: 12px; border: none; cursor: pointer;
      transition: all 0.3s ease; position: relative; flex-shrink: 0;
    }
    .toggle-thumb {
      width: 18px; height: 18px; border-radius: 9px; background: white;
      position: absolute; top: 3px; transition: left 0.3s ease;
      box-shadow: 0 1px 4px rgba(0,0,0,0.2);
    }
    .opac-bg { background: #f5f5f0; font-family: 'Times New Roman', serif; }
    .opac-header { background: #1a3a5c; color: white; padding: 8px 16px; }
    .opac-nav { background: #2a5080; display: flex; gap: 0; }
    .opac-nav-item { color: #cde; padding: 6px 14px; font-size: 13px; cursor: pointer; border-right: 1px solid #3a6090; }
    .opac-nav-item:hover { background: #3a6090; }
    .tag { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 500; }
    input[type=text], input[type=search], textarea, select {
      font-family: inherit; border: 1.5px solid ${C.border}; border-radius: 10px;
      padding: 10px 14px; font-size: 14px; color: ${C.text}; background: white;
      transition: border-color 0.2s; outline: none; width: 100%;
    }
    input:focus, textarea:focus, select:focus { border-color: ${C.primary}; box-shadow: 0 0 0 3px ${C.primaryLight}; }
    .tts-hover:hover { outline: 2px solid ${C.primary}; outline-offset: 2px; cursor: pointer; border-radius: 6px; }
    .wave-bar { display: inline-block; width: 3px; height: 16px; background: currentColor; border-radius: 2px; margin: 0 1px; transform-origin: bottom; }
    .focus-ring { outline: 3px solid ${C.primary} !important; outline-offset: 3px !important; }
    ${highContrast ? `
      .card { background: #fff !important; border: 2px solid #000 !important; }
      button { border: 2px solid #000 !important; }
    ` : ""}
  `}</style>
)

// ─── Toggle Component ─────────────────────────────────────────────────
const Toggle = ({ on, onChange, label, icon: Icon, desc }) => (
  <button
    onClick={() => onChange(!on)}
    style={{
      display:"flex", alignItems:"center", gap:12, padding:"12px 14px",
      background: on ? C.primaryLight : "transparent",
      border: `1.5px solid ${on ? C.primaryMid : C.border}`,
      borderRadius:12, cursor:"pointer", width:"100%", transition:"all 0.2s",
      textAlign:"left"
    }}
    aria-pressed={on} aria-label={label}
  >
    <div style={{
      width:36, height:36, borderRadius:10, background: on ? C.primary : C.bgAlt,
      display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0,
      transition:"all 0.2s"
    }}>
      <Icon size={18} color={on ? "white" : C.textSec} strokeWidth={1.8} />
    </div>
    <div style={{flex:1, minWidth:0}}>
      <div style={{fontSize:13, fontWeight:500, color: on ? C.primaryDark : C.text}}>{label}</div>
      {desc && <div style={{fontSize:11, color:C.textMut, marginTop:2}}>{desc}</div>}
    </div>
    <div className="toggle-btn" style={{background: on ? C.primary : C.border}}>
      <div className="toggle-thumb" style={{left: on ? 23 : 3}} />
    </div>
  </button>
)

// ─── Speaking Indicator ───────────────────────────────────────────────
const SpeakingIndicator = ({ speaking, paused, text, onPause, onResume, onStop }) => {
  if (!speaking && !paused) return null
  return (
    <div className="slide-up" style={{
      position:"fixed", bottom:90, right:20, zIndex:1000,
      background: C.primaryDark, color:"white", borderRadius:16,
      padding:"12px 16px", display:"flex", alignItems:"center", gap:12,
      boxShadow:"0 8px 32px rgba(45,92,72,0.35)", maxWidth:320, minWidth:220
    }}>
      <div style={{display:"flex", alignItems:"center", gap:3, flexShrink:0}}>
        {paused
          ? <Pause size={16} color="#4ade80" strokeWidth={2} />
          : [1,2,3,4].map(i => (
            <div key={i} className="wave-bar" style={{
              color:"#4ade80",
              animation: `waveBar ${0.6 + i*0.1}s ease-in-out infinite`,
              animationDelay: `${i*0.1}s`
            }} />
          ))
        }
      </div>
      <div style={{flex:1, minWidth:0}}>
        <div style={{fontSize:11, color:"rgba(255,255,255,0.6)", marginBottom:2}}>{paused ? "Paused" : "Speaking…"}</div>
        <div style={{fontSize:12, color:"white", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", maxWidth:160}}>{text}</div>
      </div>
      <div style={{display:"flex", gap:6, flexShrink:0}}>
        <button onClick={paused ? onResume : onPause}
          style={{background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", borderRadius:8, padding:"5px 7px", color:"white"}}>
          {paused ? <Play size={13} strokeWidth={2} /> : <Pause size={13} strokeWidth={2} />}
        </button>
        <button onClick={onStop}
          style={{background:"rgba(255,255,255,0.15)", border:"none", cursor:"pointer", borderRadius:8, padding:"5px 7px", color:"white"}}>
          <Square size={13} strokeWidth={2} />
        </button>
      </div>
    </div>
  )
}

// ─── Live Captions Panel ──────────────────────────────────────────────
const CaptionsPanel = ({ text, voiceTranscript }) => {
  const [displayedWords, setDisplayedWords] = useState([])
  const [wordKey, setWordKey] = useState(0)
  const prevTextRef = useRef("")

  useEffect(() => {
    if (!text || text === prevTextRef.current) return
    prevTextRef.current = text
    const words = text.split(" ").filter(Boolean)
    setDisplayedWords([])
    setWordKey(k => k + 1)
    words.forEach((word, i) => {
      setTimeout(() => {
        setDisplayedWords(p => [...p, word])
      }, i * 80)
    })
  }, [text])

  const displayText = voiceTranscript || (displayedWords.length > 0 ? displayedWords.join(" ") : "")

  return (
    <div className="fade-in" style={{
      position:"fixed", bottom:20, left:"50%", transform:"translateX(-50%)",
      zIndex:999, background:"rgba(10,20,15,0.92)", backdropFilter:"blur(16px)",
      borderRadius:16, padding:"14px 22px", maxWidth:600, minWidth:300, width:"90%",
      boxShadow:"0 8px 32px rgba(0,0,0,0.4)", border:"1px solid rgba(74,124,103,0.4)"
    }}>
      <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:8}}>
        <div className="pulse" style={{width:7, height:7, background:"#4ade80", borderRadius:"50%"}} />
        <span style={{fontSize:10, color:"rgba(255,255,255,0.5)", textTransform:"uppercase", letterSpacing:"0.08em", fontWeight:600}}>
          {voiceTranscript ? "Voice Input" : "Live Captions"}
        </span>
      </div>
      <div style={{fontSize:16, color:"white", lineHeight:1.5, minHeight:24}}>
        {voiceTranscript
          ? voiceTranscript
          : displayedWords.map((w, i) => (
            <span key={`${wordKey}-${i}`} style={{
              animation:`captionWord 0.2s ease both`,
              animationDelay:`${i * 0.08}s`,
              display:"inline-block", marginRight:"0.3em"
            }}>{w}</span>
          ))
        }
        {!displayText && <span style={{color:"rgba(255,255,255,0.3)"}}>Captions will appear here...</span>}
      </div>
    </div>
  )
}

// ─── Microphone Visual Feedback ───────────────────────────────────────
const MicFeedback = ({ listening, transcript }) => {
  if (!listening) return null
  return (
    <div className="fade-in" style={{
      position:"fixed", top:80, left:"50%", transform:"translateX(-50%)",
      zIndex:1000, background:"rgba(10,20,15,0.92)", backdropFilter:"blur(16px)",
      borderRadius:20, padding:"16px 24px", display:"flex", alignItems:"center", gap:16,
      boxShadow:"0 8px 32px rgba(0,0,0,0.4)", border:"1px solid rgba(74,124,103,0.5)"
    }}>
      <div style={{position:"relative", width:44, height:44}}>
        <div style={{
          width:44, height:44, borderRadius:"50%", background:"#ef4444",
          display:"flex", alignItems:"center", justifyContent:"center",
          animation:"breathe 2s ease-in-out infinite"
        }}>
          <Mic size={20} color="white" strokeWidth={2} />
        </div>
      </div>
      <div>
        <div style={{fontSize:13, color:"white", fontWeight:600}}>Listening…</div>
        <div style={{fontSize:12, color:"rgba(255,255,255,0.6)", maxWidth:260, marginTop:3, minHeight:18}}>
          {transcript || <span style={{animation:"pulse 1.5s infinite"}}>Say a command like "search artificial intelligence"</span>}
        </div>
      </div>
      <div style={{display:"flex", alignItems:"flex-end", gap:2, height:24}}>
        {[1,2,3,4,5].map(i => (
          <div key={i} style={{
            width:3, background:"#4ade80", borderRadius:2,
            animation:`waveBar ${0.4+i*0.08}s ease-in-out infinite`,
            animationDelay:`${i*0.07}s`,
            height: 8 + i * 4
          }} />
        ))}
      </div>
    </div>
  )
}

// ─── AI Notification Toast ─────────────────────────────────────────────
const AINotifications = ({ notifications }) => (
  <div style={{position:"fixed", top:70, right:16, zIndex:1001, display:"flex", flexDirection:"column", gap:8, pointerEvents:"none"}}>
    {notifications.map(n => (
      <div key={n.id} className="slide-in-right" style={{
        background:"white", borderRadius:12, padding:"10px 14px", maxWidth:320,
        boxShadow:"0 4px 20px rgba(74,124,103,0.2)", border:`1px solid ${C.primaryMid}`,
        display:"flex", alignItems:"center", gap:10, fontSize:13, color:C.primaryDark, fontWeight:500
      }}>
        <Sparkles size={15} color={C.primary} strokeWidth={2} style={{flexShrink:0}} />
        {n.msg}
      </div>
    ))}
  </div>
)

// ─── Guided Demo Runner ───────────────────────────────────────────────
const GuidedDemo = ({ onClose, setA11y, setActiveMode, setPage, setChatOpen, tts, setDemoCaption }) => {
  const [step, setStep] = useState(0)
  const steps = [
    { label:"Activating Visually Impaired Mode", desc:"Enabling high contrast, large text, and focus outlines…" },
    { label:"Text-to-Speech On", desc:"The system will now read content aloud as you interact…" },
    { label:"Reading Book Aloud", desc:"Hovering a book title triggers the TTS engine…" },
    { label:"Enabling Live Captions", desc:"Caption panel now appears at the bottom of the screen…" },
    { label:"Opening AI Assistant", desc:"OneAccess AI is ready to answer your questions…" },
    { label:"Demo Voice Command", desc:'Simulating: "search artificial intelligence"…' },
    { label:"Demo Complete!", desc:"All accessibility features demonstrated successfully." },
  ]

  useEffect(() => {
    const runStep = async () => {
      if (step === 0) {
        setActiveMode("vi")
        setA11y(p => ({...p, largeText:true, highContrast:true}))
        setDemoCaption("Visually Impaired Mode activated — high contrast and large text enabled")
      } else if (step === 1) {
        setA11y(p => ({...p, tts:true}))
        setDemoCaption("Text-to-Speech is now active — hover any book to hear it read aloud")
      } else if (step === 2) {
        tts.speak("Artificial Intelligence: A Modern Approach, by Russell and Norvig. Published 2020. Status: Available.")
        setDemoCaption("Reading book title aloud: Artificial Intelligence: A Modern Approach")
      } else if (step === 3) {
        setA11y(p => ({...p, captions:true}))
        setDemoCaption("Live captions panel is now visible at the bottom of the screen")
      } else if (step === 4) {
        setChatOpen(true)
        setDemoCaption("OneAccess AI assistant opened — ask any library question")
      } else if (step === 5) {
        setPage("library")
        setDemoCaption('Voice command simulated: "search artificial intelligence" — navigating to library')
      } else if (step === 6) {
        setDemoCaption("Guided demo complete — all features demonstrated!")
        setTimeout(onClose, 3000)
      }
    }
    runStep()
  }, [step])

  useEffect(() => {
    if (step < steps.length - 1) {
      const t = setTimeout(() => setStep(s => s + 1), 2200)
      return () => clearTimeout(t)
    }
  }, [step])

  return (
    <div style={{
      position:"fixed", inset:0, zIndex:2000, background:"rgba(0,0,0,0.6)",
      backdropFilter:"blur(8px)", display:"flex", alignItems:"center", justifyContent:"center"
    }}>
      <div className="fade-in" style={{
        background:"white", borderRadius:24, padding:"32px 36px", maxWidth:460, width:"90%",
        boxShadow:"0 24px 80px rgba(0,0,0,0.3)", textAlign:"center"
      }}>
        <div style={{width:64, height:64, borderRadius:20, background:C.primaryLight, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px"}}>
          <Wand2 size={30} color={C.primary} strokeWidth={1.8} className="float" />
        </div>
        <div style={{fontSize:12, color:C.textMut, marginBottom:8, textTransform:"uppercase", letterSpacing:"0.08em"}}>Guided Accessibility Demo</div>
        <h2 style={{fontSize:20, fontWeight:700, color:C.primaryDark, marginBottom:8, fontFamily:"'Lora',serif"}}>{steps[step].label}</h2>
        <p style={{fontSize:14, color:C.textSec, marginBottom:24, lineHeight:1.6}}>{steps[step].desc}</p>

        <div style={{display:"flex", gap:6, justifyContent:"center", marginBottom:24}}>
          {steps.map((_, i) => (
            <div key={i} style={{
              height:4, width: i === step ? 24 : 8, borderRadius:2,
              background: i <= step ? C.primary : C.border, transition:"all 0.3s ease"
            }} />
          ))}
        </div>

        <div style={{fontSize:13, color:C.textMut}}>Step {step + 1} of {steps.length} • Auto-advancing…</div>

        <button onClick={onClose} style={{
          marginTop:20, background:"none", border:`1px solid ${C.border}`, borderRadius:10,
          padding:"8px 16px", cursor:"pointer", fontSize:13, color:C.textSec, fontFamily:"inherit"
        }}>Skip Demo</button>
      </div>
    </div>
  )
}

// ─── Accessibility Sidebar ────────────────────────────────────────────
const AccessibilitySidebar = ({ open, onClose, a11y, setA11y, activeMode, setActiveMode }) => {
  const toggle = (key) => setA11y(p => ({...p, [key]: !p[key]}))
  const modes = [
    { id:"vi", label:"Visually Impaired", icon:Eye, color:"#4a7c67" },
    { id:"deaf", label:"Deaf & Hard of Hearing", icon:Headphones, color:"#5b8ea6" },
    { id:"nd", label:"Neurodivergent", icon:Brain, color:"#7a6ea8" },
    { id:"elderly", label:"Elderly Users", icon:Users, color:"#a67c52" },
  ]

  const handleModeActivate = (modeId) => {
    const newMode = activeMode === modeId ? null : modeId
    setActiveMode(newMode)
    if (newMode === "vi") setA11y(p => ({...p, largeText:true, highContrast:true, screenReader:true}))
    else if (newMode === "deaf") setA11y(p => ({...p, captions:true}))
    else if (newMode === "nd") setA11y(p => ({...p, focusMode:true, simplified:true, reduceMotion:true}))
    else if (newMode === "elderly") setA11y(p => ({...p, largeText:true, simplified:true}))
    else if (!newMode) setA11y(p => ({...p, largeText:false, highContrast:false, screenReader:false, captions:false, focusMode:false, simplified:false}))
  }

  return (
    <div style={{
      width: open ? 300 : 0, minWidth: open ? 300 : 0,
      transition:"all 0.35s cubic-bezier(0.4,0,0.2,1)",
      overflow:"hidden", background: C.white, borderRight:`1px solid ${C.border}`,
      flexShrink:0, display:"flex", flexDirection:"column", zIndex:50
    }}>
      <div style={{width:300, height:"100%", overflowY:"auto", padding:"0 0 20px"}}>
        <div style={{
          padding:"16px 20px", borderBottom:`1px solid ${C.border}`, display:"flex",
          alignItems:"center", justifyContent:"space-between", background: C.primaryLight,
          position:"sticky", top:0, zIndex:5
        }}>
          <div style={{display:"flex", alignItems:"center", gap:10}}>
            <div style={{width:34, height:34, borderRadius:10, background:C.primary, display:"flex", alignItems:"center", justifyContent:"center"}}>
              <Accessibility size={18} color="white" strokeWidth={1.8} />
            </div>
            <div>
              <div style={{fontSize:14, fontWeight:600, color:C.primaryDark}}>Accessibility</div>
              <div style={{fontSize:11, color:C.textSec}}>Customize your experience</div>
            </div>
          </div>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",padding:6,borderRadius:8,color:C.textSec}}>
            <X size={18} strokeWidth={1.8} />
          </button>
        </div>

        <div style={{padding:"16px 16px 8px"}}>
          <div style={{fontSize:11, fontWeight:600, color:C.textMut, letterSpacing:"0.06em", textTransform:"uppercase", marginBottom:10}}>Adaptive User Modes</div>
          <div style={{display:"flex", flexDirection:"column", gap:6}}>
            {modes.map(m => (
              <button key={m.id} onClick={() => handleModeActivate(m.id)}
                style={{
                  display:"flex", alignItems:"center", gap:10, padding:"10px 12px",
                  background: activeMode===m.id ? m.color : "transparent",
                  border:`1.5px solid ${activeMode===m.id ? m.color : C.border}`,
                  borderRadius:10, cursor:"pointer", transition:"all 0.25s", textAlign:"left"
                }}>
                <m.icon size={16} color={activeMode===m.id ? "white" : m.color} strokeWidth={1.8} />
                <span style={{fontSize:13, fontWeight:500, color: activeMode===m.id ? "white" : C.text}}>{m.label}</span>
                {activeMode===m.id && <CheckCircle size={14} color="white" strokeWidth={2} style={{marginLeft:"auto"}} />}
              </button>
            ))}
          </div>
          {activeMode && (
            <div className="fade-in" style={{
              marginTop:10, padding:"10px 12px", background:C.mint, borderRadius:10,
              border:`1px solid ${C.primaryLight}`, fontSize:12, color:C.primaryDark
            }}>
              <div style={{display:"flex", alignItems:"center", gap:6, marginBottom:4}}>
                <Sparkles size={13} strokeWidth={2} />
                <span style={{fontWeight:600}}>Mode Active — Settings Applied</span>
              </div>
              {activeMode==="vi" && "Large text, high contrast, and screen reader mode enabled."}
              {activeMode==="deaf" && "Caption panels and visual alert indicators are now enabled."}
              {activeMode==="nd" && "Simplified layout with focus mode and reduced motion."}
              {activeMode==="elderly" && "Enlarged text, bigger buttons, and simplified navigation."}
            </div>
          )}
        </div>

        <div style={{padding:"0 16px 8px"}}>
          <div style={{fontSize:11, fontWeight:600, color:C.textMut, letterSpacing:"0.06em", textTransform:"uppercase", marginBottom:10}}>Display Settings</div>
          <div style={{display:"flex", flexDirection:"column", gap:6}}>
            <Toggle on={a11y.largeText} onChange={()=>toggle("largeText")} label="Large Text" icon={ZoomIn} desc="Increase font size throughout" />
            <Toggle on={a11y.highContrast} onChange={()=>toggle("highContrast")} label="High Contrast" icon={Eye} desc="Stronger color contrast" />
            <Toggle on={a11y.dyslexia} onChange={()=>toggle("dyslexia")} label="Dyslexia-Friendly Font" icon={Type} desc="Easier to read typography" />
            <Toggle on={a11y.focusMode} onChange={()=>toggle("focusMode")} label="Focus Mode" icon={Focus} desc="Reduce visual distractions" />
            <Toggle on={a11y.simplified} onChange={()=>toggle("simplified")} label="Simplified Interface" icon={Layout} desc="Minimal, clean layout" />
            <Toggle on={a11y.reduceMotion} onChange={()=>toggle("reduceMotion")} label="Reduce Motion" icon={Wind} desc="Minimize animations" />
          </div>
        </div>

        <div style={{padding:"0 16px 8px"}}>
          <div style={{fontSize:11, fontWeight:600, color:C.textMut, letterSpacing:"0.06em", textTransform:"uppercase", marginBottom:10}}>Assistive Features</div>
          <div style={{display:"flex", flexDirection:"column", gap:6}}>
            <Toggle on={a11y.tts} onChange={()=>toggle("tts")} label="Text-to-Speech" icon={Volume2} desc="Hover books to hear titles" />
            <Toggle on={a11y.voiceNav} onChange={()=>toggle("voiceNav")} label="Voice Navigation" icon={Mic} desc="Navigate with voice commands" />
            <Toggle on={a11y.captions} onChange={()=>toggle("captions")} label="Live Captions" icon={Captions} desc="Animated word-by-word captions" />
            <Toggle on={a11y.screenReader} onChange={()=>toggle("screenReader")} label="Screen Reader Mode" icon={Monitor} desc="Optimize for screen readers" />
          </div>
        </div>

        {a11y.tts && (
          <div className="fade-in" style={{margin:"0 16px 8px", padding:"12px 14px", background:"#e8f5ff", border:"1px solid #b3d9f5", borderRadius:12}}>
            <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:4}}>
              <div className="pulse" style={{width:8, height:8, background:"#3b82f6", borderRadius:"50%"}} />
              <span style={{fontSize:12, fontWeight:600, color:"#1e40af"}}>TTS Active</span>
            </div>
            <div style={{fontSize:11, color:"#3b60a0"}}>Hover any book card to hear the title read aloud automatically.</div>
          </div>
        )}

        {a11y.voiceNav && (
          <div className="fade-in" style={{margin:"0 16px 8px", padding:"12px 14px", background:"#fef3c7", border:"1px solid #fcd34d", borderRadius:12}}>
            <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:6}}>
              <div className="pulse" style={{width:8, height:8, background:"#d97706", borderRadius:"50%"}} />
              <span style={{fontSize:12, fontWeight:600, color:"#92400e"}}>Voice Commands</span>
            </div>
            {['"search [topic]"','"open analytics"','"enable high contrast"','"go to home"','"open AI assistant"'].map(cmd => (
              <div key={cmd} style={{fontSize:11, color:"#78350f", padding:"2px 0"}}>{cmd}</div>
            ))}
          </div>
        )}

        <div style={{margin:"12px 16px 0", padding:"12px 14px", background:C.bgAlt, borderRadius:12, border:`1px solid ${C.border}`}}>
          <div style={{display:"flex", alignItems:"center", gap:6, marginBottom:6}}>
            <Sparkles size={13} color={C.primary} strokeWidth={2} />
            <span style={{fontSize:12, fontWeight:600, color:C.primaryDark}}>AI Personalization</span>
          </div>
          <div style={{fontSize:11, color:C.textSec, lineHeight:1.5}}>
            {a11y.largeText || activeMode==="vi" || activeMode==="elderly"
              ? "AI detected preference for larger text. Settings saved to your profile."
              : a11y.focusMode || activeMode==="nd"
              ? "AI detected preference for simplified layouts. Adapting interface automatically."
              : "OneAccess AI is learning your accessibility preferences to provide better recommendations."}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── AI Chat ──────────────────────────────────────────────────────────
const AIChat = ({ open, onToggle, a11y, tts, setCaptionText }) => {
  const [msgs, setMsgs] = useState([
    { role:"ai", text:"Hello! I'm OneAccess AI, your intelligent library assistant. I can help you find resources, cite sources, and navigate the catalog. What can I help you with today?" }
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({behavior:"smooth"}) }, [msgs])

  const send = useCallback(async (customMsg) => {
    const userMsg = (customMsg || input).trim()
    if (!userMsg || loading) return
    setInput("")
    setMsgs(p => [...p, {role:"user", text:userMsg}])
    setLoading(true)
    const reply = await getAIResponse(userMsg)
    setLoading(false)
    setMsgs(p => [...p, {role:"ai", text:reply}])
    if (a11y.tts) tts.speak(reply)
    if (a11y.captions) setCaptionText(reply)
  }, [input, loading, a11y.tts, a11y.captions, tts, setCaptionText])

  const SUGGESTIONS = ["Find books on AI & accessibility","How do I cite an online journal?","Explain OPAC search filters","What databases are available?"]

  return (
    <div style={{
      width: open ? 340 : 0, minWidth: open ? 340 : 0,
      transition:"all 0.35s cubic-bezier(0.4,0,0.2,1)",
      overflow:"hidden", background:C.white, borderLeft:`1px solid ${C.border}`, flexShrink:0,
      display:"flex", flexDirection:"column", zIndex:50
    }}>
      <div style={{width:340, height:"100%", display:"flex", flexDirection:"column"}}>
        <div style={{padding:"14px 16px", background:C.primaryDark, display:"flex", alignItems:"center", justifyContent:"space-between"}}>
          <div style={{display:"flex", alignItems:"center", gap:10}}>
            <div style={{width:34, height:34, borderRadius:10, background:"rgba(255,255,255,0.15)", display:"flex", alignItems:"center", justifyContent:"center"}}>
              <Bot size={18} color="white" strokeWidth={1.8} />
            </div>
            <div>
              <div style={{fontSize:14, fontWeight:600, color:"white"}}>OneAccess AI</div>
              <div style={{display:"flex", alignItems:"center", gap:5}}>
                <div style={{width:6, height:6, background:"#4ade80", borderRadius:"50%"}} />
                <span style={{fontSize:11, color:"rgba(255,255,255,0.7)"}}>Online • Library Assistant</span>
              </div>
            </div>
          </div>
          <button onClick={onToggle} style={{background:"rgba(255,255,255,0.1)",border:"none",cursor:"pointer",padding:8,borderRadius:8,color:"white"}}>
            <X size={16} strokeWidth={2} />
          </button>
        </div>

        {a11y.tts && (
          <div style={{padding:"8px 12px", background:"#e8f5ff", borderBottom:"1px solid #b3d9f5", fontSize:11, color:"#1e40af", display:"flex", alignItems:"center", gap:6}}>
            <Volume2 size={12} strokeWidth={2} />
            AI replies will be spoken aloud automatically
          </div>
        )}

        <div style={{flex:1, overflowY:"auto", padding:14, display:"flex", flexDirection:"column", gap:10}}>
          {msgs.map((m, i) => (
            <div key={i} className="fade-in" style={{display:"flex", gap:8, flexDirection: m.role==="user" ? "row-reverse" : "row"}}>
              {m.role==="ai" && (
                <div style={{width:28, height:28, borderRadius:8, background:C.primaryLight, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0}}>
                  <Bot size={14} color={C.primary} strokeWidth={2} />
                </div>
              )}
              <div style={{
                maxWidth:"80%", padding:"9px 13px", borderRadius: m.role==="user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
                background: m.role==="user" ? C.primary : C.bgAlt,
                color: m.role==="user" ? "white" : C.text, fontSize:13, lineHeight:1.55
              }}>
                {m.text}
                {m.role==="ai" && a11y.tts && (
                  <button onClick={() => tts.speak(m.text)} style={{
                    display:"inline-flex", alignItems:"center", gap:4, marginLeft:8,
                    background:"none", border:"none", cursor:"pointer", color:C.primary, fontSize:11, padding:0
                  }}>
                    <Volume2 size={11} strokeWidth={2} /> Read
                  </button>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{display:"flex", gap:8}}>
              <div style={{width:28, height:28, borderRadius:8, background:C.primaryLight, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0}}>
                <Bot size={14} color={C.primary} strokeWidth={2} />
              </div>
              <div style={{padding:"12px 14px", background:C.bgAlt, borderRadius:"14px 14px 14px 4px"}}>
                <div style={{display:"flex", gap:4, alignItems:"center"}}>
                  {[0,1,2].map(i => (
                    <div key={i} className="pulse" style={{width:6, height:6, background:C.sage, borderRadius:"50%", animationDelay:`${i*0.2}s`}} />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {msgs.length <= 1 && (
          <div style={{padding:"0 12px 8px"}}>
            <div style={{fontSize:11, color:C.textMut, marginBottom:6, paddingLeft:4}}>Suggested questions</div>
            <div style={{display:"flex", flexDirection:"column", gap:4}}>
              {SUGGESTIONS.map((s,i) => (
                <button key={i} onClick={()=>send(s)}
                  style={{background:C.bgAlt, border:`1px solid ${C.border}`, borderRadius:8, padding:"7px 11px", cursor:"pointer", fontSize:12, color:C.textSec, textAlign:"left", transition:"all 0.15s"}}
                  onMouseEnter={e=>e.currentTarget.style.background=C.primaryLight}
                  onMouseLeave={e=>e.currentTarget.style.background=C.bgAlt}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <div style={{padding:12, borderTop:`1px solid ${C.border}`, display:"flex", gap:8, alignItems:"flex-end"}}>
          <textarea value={input} onChange={e=>setInput(e.target.value)}
            onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}}}
            placeholder="Ask anything about the library..."
            style={{flex:1, resize:"none", height:40, fontSize:13, padding:"10px 12px", borderRadius:10, border:`1.5px solid ${C.border}`, fontFamily:"inherit", outline:"none"}}
          />
          <button onClick={()=>send()} disabled={!input.trim()||loading}
            style={{
              width:40, height:40, borderRadius:10, background: input.trim() ? C.primary : C.border,
              border:"none", cursor: input.trim() ? "pointer" : "default", display:"flex",
              alignItems:"center", justifyContent:"center", transition:"all 0.2s", flexShrink:0
            }}>
            <Send size={16} color="white" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Navigation ───────────────────────────────────────────────────────
const Nav = ({ page, setPage, sidebarOpen, setSidebarOpen, chatOpen, setChatOpen, a11y, activeMode, voiceNav, tts, onStartDemo }) => {
  const navItems = [
    { id:"landing", label:"Home", icon:Home },
    { id:"library", label:"Library OPAC", icon:Library },
    { id:"analytics", label:"Analytics", icon:BarChart2 },
    { id:"experience", label:"Experience Center", icon:Sparkles },
  ]
  const largeUI = a11y.largeText || activeMode === "vi" || activeMode === "elderly"

  return (
    <header style={{
      background: a11y.highContrast ? "#000" : "rgba(255,255,255,0.95)",
      backdropFilter:"blur(16px)", borderBottom:`1px solid ${C.border}`,
      padding:"0 20px", display:"flex", alignItems:"center", gap:16,
      height: largeUI ? 68 : 58, position:"sticky", top:0, zIndex:100, flexShrink:0,
      transition:"all 0.4s ease"
    }}>
      <button onClick={()=>setSidebarOpen(!sidebarOpen)} style={{
        width: largeUI ? 42 : 36, height: largeUI ? 42 : 36, borderRadius:9,
        background: sidebarOpen ? C.primaryLight : "transparent",
        border:`1.5px solid ${sidebarOpen ? C.primaryMid : C.border}`, cursor:"pointer",
        display:"flex", alignItems:"center", justifyContent:"center"
      }} aria-label="Toggle Accessibility Panel">
        <Accessibility size={largeUI ? 22 : 18} color={sidebarOpen ? C.primary : a11y.highContrast ? "white" : C.textSec} strokeWidth={1.8} />
      </button>

      <div style={{display:"flex", alignItems:"center", gap:8}}>
        <div style={{width:30, height:30, borderRadius:8, background:C.primary, display:"flex", alignItems:"center", justifyContent:"center"}}>
          <BookOpen size={16} color="white" strokeWidth={2} />
        </div>
        <div>
          <div style={{fontSize:15, fontWeight:700, color: a11y.highContrast ? "white" : C.primaryDark, letterSpacing:"-0.01em"}}>OneAccess</div>
          <div style={{fontSize:10, color: a11y.highContrast ? "#aaa" : C.textMut, marginTop:-1}}>Inclusive Library Extension</div>
        </div>
      </div>

      <nav style={{display:"flex", gap:4, flex:1, justifyContent:"center"}}>
        {navItems.map(item => (
          <button key={item.id} onClick={()=>setPage(item.id)}
            style={{
              display:"flex", alignItems:"center", gap:7,
              padding: largeUI ? "9px 18px" : "7px 14px",
              background: page===item.id ? C.primaryLight : "transparent",
              border: `1.5px solid ${page===item.id ? C.primaryMid : "transparent"}`,
              borderRadius:10, cursor:"pointer", color: page===item.id ? C.primaryDark : a11y.highContrast ? "#aaa" : C.textSec,
              fontSize: largeUI ? 15 : 13, fontWeight: page===item.id ? 600 : 400, transition:"all 0.2s",
              fontFamily:"inherit"
            }}>
            <item.icon size={largeUI ? 17 : 15} strokeWidth={1.8} />
            {item.label}
          </button>
        ))}
      </nav>

      <div style={{display:"flex", alignItems:"center", gap:8}}>
        {/* Guided Demo Button */}
        <button onClick={onStartDemo} style={{
          display:"flex", alignItems:"center", gap:7, padding:"7px 14px",
          background:`linear-gradient(135deg, ${C.primaryDark}, ${C.primary})`,
          border:"none", borderRadius:10, cursor:"pointer", color:"white",
          fontSize:13, fontWeight:600, fontFamily:"inherit", transition:"all 0.2s"
        }}>
          <Wand2 size={14} strokeWidth={2} /> Guided Demo
        </button>

        {/* Voice Nav Button */}
        {a11y.voiceNav && (
          <button onClick={voiceNav.listening ? voiceNav.stopListening : voiceNav.startListening}
            className={voiceNav.listening ? "breathe" : ""}
            style={{
              width:36, height:36, borderRadius:9, border:"none", cursor:"pointer",
              background: voiceNav.listening ? "#ef4444" : C.bgAlt,
              display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.2s"
            }} title="Toggle Voice Navigation">
            {voiceNav.listening ? <MicOff size={16} color="white" strokeWidth={2} /> : <Mic size={16} color={C.textSec} strokeWidth={1.8} />}
          </button>
        )}

        {activeMode && (
          <div className="fade-in" style={{display:"flex", alignItems:"center", gap:6, padding:"5px 12px", background:C.primaryLight, borderRadius:20, border:`1px solid ${C.primaryMid}`}}>
            <div className="pulse" style={{width:6, height:6, background:C.primary, borderRadius:"50%"}} />
            <span style={{fontSize:11, fontWeight:600, color:C.primaryDark}}>
              {activeMode==="vi"?"VI":activeMode==="deaf"?"Deaf":activeMode==="nd"?"ND":"Elderly"} Mode
            </span>
          </div>
        )}

        <button onClick={()=>setChatOpen(!chatOpen)} style={{
          display:"flex", alignItems:"center", gap:8, padding:"7px 14px",
          background: chatOpen ? C.primary : "transparent",
          border:`1.5px solid ${chatOpen ? C.primary : C.border}`,
          borderRadius:10, cursor:"pointer", transition:"all 0.2s", fontFamily:"inherit",
          color: chatOpen ? "white" : a11y.highContrast ? "white" : C.text, fontSize:13, fontWeight:500
        }}>
          <Bot size={15} strokeWidth={1.8} />
          AI Assistant
        </button>
      </div>
    </header>
  )
}

// ─── Landing Page ─────────────────────────────────────────────────────
const LandingPage = ({ setPage, a11y, tts }) => {
  const features = [
    { icon:Eye, title:"Adaptive Display", desc:"Real-time interface transformation with high contrast, large text, and dyslexia-friendly typography." },
    { icon:Bot, title:"AI Reference Assistant", desc:"Intelligent AI that helps users find resources, generate citations, and navigate library systems." },
    { icon:Accessibility, title:"10+ Accessibility Modes", desc:"Specialized configurations for visually impaired, deaf, neurodivergent, and elderly users." },
    { icon:Brain, title:"Smart Personalization", desc:"Machine learning that remembers your preferences and adapts the interface automatically." },
    { icon:Mic, title:"Voice Navigation", desc:"Hands-free navigation with voice commands, text-to-speech, and audio guidance." },
    { icon:BarChart2, title:"Librarian Analytics", desc:"Detailed dashboards showing accessibility trends, AI usage, and engagement metrics." },
  ]
  const technologies = [
    { icon:Brain, title:"Artificial Intelligence", desc:"Natural language processing for intelligent reference assistance and resource discovery.", color:"#4a7c67" },
    { icon:Cpu, title:"Machine Learning", desc:"Adaptive algorithms that personalize the experience based on individual user patterns.", color:"#5b7ea6" },
    { icon:Mic, title:"Speech Recognition", desc:"Voice-to-text technology enabling hands-free interaction with library systems.", color:"#7a6ea8" },
    { icon:Monitor, title:"Adaptive Interfaces", desc:"Dynamic UI transformation that morphs to suit each user's specific accessibility needs.", color:"#a67c52" },
    { icon:Shield, title:"Assistive Technology", desc:"Seamless integration with screen readers, braille displays, and switch access devices.", color:"#6a8f5a" },
    { icon:Wifi, title:"Real-Time Adaptation", desc:"Instant interface changes that respond to user behavior without page reloads.", color:"#8f6a6a" },
  ]

  return (
    <div style={{overflowY:"auto", flex:1}}>
      <section style={{
        background:`linear-gradient(135deg, ${C.primaryDark} 0%, ${C.primary} 60%, ${C.primaryMid} 100%)`,
        padding:"72px 48px", textAlign:"center", position:"relative", overflow:"hidden"
      }}>
        <div style={{position:"absolute",top:0,left:0,right:0,bottom:0,backgroundImage:`radial-gradient(circle at 20% 50%, rgba(255,255,255,0.05) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.05) 0%, transparent 50%)`}} />
        <div className="fade-in" style={{position:"relative", maxWidth:680, margin:"0 auto"}}>
          <div style={{display:"inline-flex", alignItems:"center", gap:8, padding:"6px 16px", background:"rgba(255,255,255,0.15)", borderRadius:20, marginBottom:24, border:"1px solid rgba(255,255,255,0.25)"}}>
            <Sparkles size={13} color="white" strokeWidth={2} />
            <span style={{fontSize:12, color:"rgba(255,255,255,0.9)", fontWeight:500}}>AI-Powered Accessibility Extension</span>
          </div>
          <h1 style={{fontSize:a11y.largeText ? 52 : 44, fontWeight:700, color:"white", lineHeight:1.15, letterSpacing:"-0.02em", marginBottom:20, fontFamily:"'Lora', serif"}}>
            Enhancing Every Library<br />for Every User.
          </h1>
          <p style={{fontSize:a11y.largeText ? 20 : 17, color:"rgba(255,255,255,0.8)", lineHeight:1.7, marginBottom:36, fontWeight:300, maxWidth:520, margin:"0 auto 36px"}}>
            OneAccess is an adaptive AI-powered extension that transforms any traditional library OPAC into an inclusive, personalized, intelligent experience — without rebuilding the original system.
          </p>
          <div style={{display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap"}}>
            <button className="btn-primary" onClick={()=>setPage("library")}
              style={{background:"white", color:C.primaryDark, fontSize:15, padding:"13px 28px", borderRadius:12}}
              onMouseEnter={() => a11y.tts && tts.speak("View Live Demo — explore the library OPAC with OneAccess")}
            >
              <Library size={18} strokeWidth={2} /> View Live Demo
            </button>
            <button className="btn-ghost" onClick={()=>setPage("experience")}
              style={{color:"white", borderColor:"rgba(255,255,255,0.4)", fontSize:15, padding:"13px 28px", borderRadius:12}}>
              <Sparkles size={18} strokeWidth={2} /> Experience Center
            </button>
          </div>
        </div>

        <div className="fade-in" style={{maxWidth:700, margin:"48px auto 0", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:1, background:"rgba(255,255,255,0.1)", borderRadius:16, overflow:"hidden", border:"1px solid rgba(255,255,255,0.2)"}}>
          {[["500+","Libraries Supported"],["10+","Accessibility Modes"],["95%","User Satisfaction"],["AI","Powered Assistant"]].map(([v,l],i) => (
            <div key={i} style={{padding:"18px 12px", textAlign:"center", background: i>0 ? "rgba(0,0,0,0.05)" : "transparent"}}>
              <div style={{fontSize:22, fontWeight:700, color:"white"}}>{v}</div>
              <div style={{fontSize:11, color:"rgba(255,255,255,0.7)", marginTop:2}}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{padding:"20px 48px", background:C.mint, borderBottom:`1px solid ${C.border}`}}>
        <div style={{maxWidth:900, margin:"0 auto", display:"flex", alignItems:"center", gap:16, flexWrap:"wrap"}}>
          <div style={{display:"flex", alignItems:"center", gap:8, flexShrink:0}}>
            <Layers size={18} color={C.primary} strokeWidth={2} />
            <span style={{fontSize:13, fontWeight:600, color:C.primaryDark}}>Compatible with:</span>
          </div>
          {["Koha OPAC","eLib Systems","DSpace","EBSCO","ProQuest","Primo","WorldCat","Institutional Repositories"].map(s => (
            <div key={s} style={{padding:"4px 12px", background:"white", borderRadius:20, fontSize:12, color:C.textSec, border:`1px solid ${C.border}`}}>{s}</div>
          ))}
        </div>
      </section>

      <section style={{padding:"64px 48px", maxWidth:1100, margin:"0 auto"}}>
        <div style={{textAlign:"center", marginBottom:44}}>
          <h2 style={{fontSize:a11y.largeText ? 34 : 28, fontWeight:700, color:C.text, fontFamily:"'Lora', serif", letterSpacing:"-0.01em", marginBottom:10}}>
            Intelligent Accessibility at Every Layer
          </h2>
          <p style={{fontSize:15, color:C.textSec, maxWidth:500, margin:"0 auto", lineHeight:1.6}}>
            OneAccess operates as an intelligent overlay, enhancing existing library systems without replacing them.
          </p>
        </div>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:20}}>
          {features.map((f,i) => (
            <div key={i} className="card fade-in" style={{animationDelay:`${i*0.08}s`}}
              onMouseEnter={() => a11y.tts && tts.speak(`${f.title}. ${f.desc}`)}>
              <div style={{width:44, height:44, borderRadius:12, background:C.primaryLight, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:14}}>
                <f.icon size={22} color={C.primary} strokeWidth={1.8} />
              </div>
              <h3 style={{fontSize:15, fontWeight:600, color:C.text, marginBottom:7}}>{f.title}</h3>
              <p style={{fontSize:13, color:C.textSec, lineHeight:1.6}}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{padding:"64px 48px", background:C.bgAlt}}>
        <div style={{maxWidth:1100, margin:"0 auto"}}>
          <div style={{textAlign:"center", marginBottom:44}}>
            <h2 style={{fontSize:a11y.largeText ? 34 : 28, fontWeight:700, color:C.text, fontFamily:"'Lora', serif", letterSpacing:"-0.01em", marginBottom:10}}>Emerging Technologies</h2>
            <p style={{fontSize:15, color:C.textSec, maxWidth:480, margin:"0 auto"}}>The technologies powering OneAccess represent the future of inclusive digital library experiences.</p>
          </div>
          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:16}}>
            {technologies.map((t,i) => (
              <div key={i} className="card" style={{display:"flex", gap:14, alignItems:"flex-start"}}>
                <div style={{width:40, height:40, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, background:`${t.color}18`}}>
                  <t.icon size={20} color={t.color} strokeWidth={1.8} />
                </div>
                <div>
                  <h3 style={{fontSize:14, fontWeight:600, color:C.text, marginBottom:5}}>{t.title}</h3>
                  <p style={{fontSize:12, color:C.textSec, lineHeight:1.6}}>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{padding:"64px 48px", textAlign:"center", background:C.white}}>
        <h2 style={{fontSize:a11y.largeText ? 30 : 24, fontWeight:700, color:C.text, fontFamily:"'Lora', serif", marginBottom:12}}>Ready to Transform Your Library?</h2>
        <p style={{fontSize:15, color:C.textSec, marginBottom:28, maxWidth:400, margin:"0 auto 28px"}}>See OneAccess in action with a live simulation of a real library OPAC system.</p>
        <button className="btn-primary" onClick={()=>setPage("library")} style={{fontSize:15, padding:"13px 28px", borderRadius:12}}>
          <Library size={18} strokeWidth={2} /> Open Library Demo <ArrowRight size={16} strokeWidth={2} />
        </button>
      </section>
    </div>
  )
}

// ─── Library OPAC Page ────────────────────────────────────────────────
const LibraryPage = ({ a11y, activeMode, tts, setCaptionText }) => {
  const [query, setQuery] = useState("")
  const [searched, setSearched] = useState(false)
  const [results, setResults] = useState(BOOKS)
  const [selectedBook, setSelectedBook] = useState(null)
  const [filter, setFilter] = useState("All")
  const [showOverlay, setShowOverlay] = useState(true)
  const [speakingBookId, setSpeakingBookId] = useState(null)

  const doSearch = () => {
    setSearched(true)
    if (!query.trim()) { setResults(BOOKS); return }
    const q = query.toLowerCase()
    setResults(BOOKS.filter(b => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.subject.toLowerCase().includes(q)))
  }

  const handleBookHover = (book) => {
    if (!a11y.tts) return
    const text = `${book.title}, by ${book.author}. Published ${book.year}. Status: ${book.status}.`
    tts.speak(text)
    setSpeakingBookId(book.id)
    if (a11y.captions) setCaptionText(text)
    setTimeout(() => setSpeakingBookId(null), 4000)
  }

  const filtered = filter === "All" ? results : results.filter(b => b.type === filter)
  const largeUI = a11y.largeText || activeMode === "vi" || activeMode === "elderly"
  const simplifiedUI = a11y.simplified || activeMode === "nd"

  const modeStyle = {
    fontSize: largeUI ? 18 : 14,
    fontFamily: a11y.dyslexia ? '"Comic Sans MS", cursive' : "inherit",
    letterSpacing: a11y.dyslexia ? "0.04em" : "normal",
    lineHeight: a11y.dyslexia ? 1.9 : 1.5,
    filter: a11y.highContrast || activeMode==="vi" ? "contrast(1.35) saturate(1.1)" : "none",
    transition: a11y.reduceMotion ? "none" : "all 0.4s ease",
    background: activeMode==="nd" ? "#f8faf9" : simplifiedUI ? "#fbfcfc" : "white"
  }

  return (
    <div style={{flex:1, display:"flex", flexDirection:"column", overflowY:"auto"}}>
      {showOverlay && (
        <div className="fade-in" style={{
          background:`linear-gradient(90deg, ${C.primaryDark}, ${C.primary})`,
          padding:"8px 20px", display:"flex", alignItems:"center", gap:12
        }}>
          <div style={{width:24, height:24, borderRadius:6, background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center"}}>
            <Zap size={13} color="white" strokeWidth={2} />
          </div>
          <span style={{fontSize:12, color:"white", flex:1}}>
            <strong>OneAccess</strong> is enhancing this library portal with AI-powered accessibility features.
            {activeMode && <span style={{marginLeft:8, padding:"2px 8px", background:"rgba(255,255,255,0.2)", borderRadius:10}}>Active: {activeMode==="vi"?"Visually Impaired":activeMode==="deaf"?"Deaf":activeMode==="nd"?"Neurodivergent":"Elderly"} Mode</span>}
            {a11y.tts && <span style={{marginLeft:8, padding:"2px 8px", background:"rgba(255,255,255,0.2)", borderRadius:10}}>🔊 TTS On — hover books to hear</span>}
          </span>
          <button onClick={()=>setShowOverlay(false)} style={{background:"rgba(255,255,255,0.1)",border:"none",cursor:"pointer",borderRadius:6,padding:"4px 10px",color:"white",fontSize:12}}>Dismiss</button>
        </div>
      )}

      <div className="opac-bg" style={{flex:1}}>
        <div className="opac-header">
          <div style={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>
            <div>
              <div style={{fontSize:16, fontWeight:"bold"}}>eLib — University Electronic Library System</div>
              <div style={{fontSize:11, color:"#aabbcc"}}>OPAC • Online Public Access Catalog | University of Southeastern Philippines</div>
            </div>
            <div style={{fontSize:11, color:"#aabbcc", textAlign:"right"}}>
              <div>Welcome, Library User</div>
              <div>{new Date().toLocaleDateString("en-US",{weekday:"short",year:"numeric",month:"short",day:"numeric"})}</div>
            </div>
          </div>
        </div>

        <div className="opac-nav">
          {["Home","Search Catalog","My Account","Reserves","Databases","Help"].map(n => (
            <div key={n} className="opac-nav-item">{n}</div>
          ))}
        </div>

        <div className="mode-transition" style={modeStyle}>
          {/* Search Section */}
          <div style={{
            background: simplifiedUI ? "#f8faf9" : "linear-gradient(180deg, #f8faf9, white)",
            padding: largeUI ? "28px 32px" : "20px 24px", borderBottom:`1px solid ${C.border}`,
            outline: a11y.screenReader ? `3px solid ${C.primary}` : "none"
          }}>
            <div style={{maxWidth:800, margin:"0 auto"}}>
              <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:12}}>
                <Library size={largeUI ? 22 : 17} color={C.primary} strokeWidth={1.8} />
                <h2 style={{fontSize: largeUI ? 22 : 17, fontWeight:700, color:C.primaryDark, fontFamily:"'Lora',serif"}}>Search the Catalog</h2>
                {a11y.tts && (
                  <span style={{fontSize:11, color:C.textMut, marginLeft:4}}>🔊 Hover books to hear titles</span>
                )}
              </div>

              <div style={{display:"flex", gap:10}}>
                <div style={{flex:1, position:"relative"}}>
                  <Search size={17} color={C.textMut} strokeWidth={1.8} style={{position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", pointerEvents:"none"}} />
                  <input type="search" value={query} onChange={e=>setQuery(e.target.value)}
                    onKeyDown={e=>e.key==="Enter"&&doSearch()}
                    placeholder="Search by title, author, subject, or keyword..."
                    aria-label="Search library catalog"
                    style={{paddingLeft:40, fontSize: largeUI ? 17 : 14, height: largeUI ? 52 : 44, borderRadius:12}}
                  />
                </div>
                <button className="btn-primary" onClick={doSearch}
                  style={{padding: largeUI ? "12px 24px" : "0 20px", fontSize: largeUI ? 16 : 14, borderRadius:12, height: largeUI ? 52 : 44, whiteSpace:"nowrap"}}>
                  <Search size={16} strokeWidth={2} /> Search
                </button>
              </div>

              {!simplifiedUI && (
                <div style={{display:"flex", gap:8, marginTop:10, flexWrap:"wrap"}}>
                  {["All","Book","Journal","Reference"].map(f => (
                    <button key={f} onClick={()=>setFilter(f)}
                      style={{
                        padding: largeUI ? "7px 18px" : "5px 14px", borderRadius:20,
                        border:`1.5px solid ${filter===f ? C.primary : C.border}`,
                        background: filter===f ? C.primaryLight : "white", cursor:"pointer",
                        fontSize: largeUI ? 14 : 12, color: filter===f ? C.primaryDark : C.textSec,
                        fontFamily:"inherit", fontWeight: filter===f ? 600 : 400
                      }}>
                      {f}
                    </button>
                  ))}
                  <div style={{marginLeft:"auto", fontSize:12, color:C.textMut, display:"flex", alignItems:"center", gap:4}}>
                    <Zap size={12} color={C.primary} strokeWidth={2} />
                    Enhanced by OneAccess AI
                  </div>
                </div>
              )}
            </div>
          </div>

          <div style={{padding: largeUI ? "24px 32px" : "20px 24px", maxWidth:1000, margin:"0 auto"}}>
            {activeMode==="deaf" && (
              <div className="fade-in" style={{padding:"12px 16px", background:"#e8f0f8", border:"1px solid #b3cce8", borderRadius:12, marginBottom:16, fontSize: largeUI ? 15 : 13, color:"#1e3a5f"}}>
                <div style={{display:"flex", alignItems:"center", gap:8, fontWeight:600, marginBottom:4}}>
                  <Headphones size={16} strokeWidth={2} /> Caption Mode Active
                </div>
                All audio content is displayed as text. Visual alerts are enabled. Sign language support indicators shown.
              </div>
            )}

            <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14}}>
              <div style={{fontSize: largeUI ? 16 : 14, color:C.textSec}}>
                Showing <strong style={{color:C.text}}>{filtered.length}</strong> results {searched && query && `for "${query}"`}
              </div>
              {!simplifiedUI && (
                <div style={{display:"flex", gap:8}}>
                  <button className="btn-ghost" style={{padding: largeUI ? "8px 16px" : "6px 12px", fontSize: largeUI ? 13 : 12, borderRadius:8}}>
                    <Filter size={13} strokeWidth={2} /> Filter
                  </button>
                  <button className="btn-ghost" style={{padding: largeUI ? "8px 16px" : "6px 12px", fontSize: largeUI ? 13 : 12, borderRadius:8}}>
                    <Sliders size={13} strokeWidth={2} /> Sort
                  </button>
                </div>
              )}
            </div>

            <div style={{display:"flex", flexDirection:"column", gap: largeUI ? 14 : 10}}>
              {filtered.map((book,i) => (
                <div key={book.id} className={`card fade-in ${a11y.tts ? "tts-hover" : ""}`}
                  style={{
                    cursor:"pointer", animationDelay:`${i*0.05}s`,
                    padding: largeUI ? 22 : 16,
                    border: speakingBookId === book.id ? `2px solid ${C.primary}` : `1px solid ${C.border}`,
                    background: speakingBookId === book.id ? C.primaryLight : "white",
                    transition: a11y.reduceMotion ? "none" : "all 0.25s ease",
                    outline: a11y.screenReader ? `2px solid ${C.primary}` : "none",
                    outlineOffset: 2
                  }}
                  onClick={()=>setSelectedBook(selectedBook?.id===book.id ? null : book)}
                  onMouseEnter={() => handleBookHover(book)}
                  tabIndex={0}
                  aria-label={`${book.title} by ${book.author}, ${book.status}`}
                >
                  <div style={{display:"flex", gap:14, alignItems:"flex-start"}}>
                    <div style={{
                      width: largeUI ? 50 : 40, height: largeUI ? 68 : 54, borderRadius:8, flexShrink:0,
                      background: speakingBookId === book.id
                        ? `linear-gradient(135deg, ${C.primaryDark}, ${C.primary})`
                        : `linear-gradient(135deg, ${C.primary}, ${C.primaryMid})`,
                      display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.3s"
                    }}>
                      {speakingBookId === book.id
                        ? <Volume2 size={largeUI ? 22 : 18} color="white" strokeWidth={1.8} className="pulse-big" />
                        : <BookOpen size={largeUI ? 22 : 18} color="white" strokeWidth={1.8} />
                      }
                    </div>
                    <div style={{flex:1, minWidth:0}}>
                      <div style={{display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:10}}>
                        <h3 style={{fontSize: largeUI ? 17 : 14, fontWeight:600, color:C.text, lineHeight:1.4}}>{book.title}</h3>
                        <div style={{display:"flex", gap:6, flexShrink:0}}>
                          <span className="tag" style={{
                            background: book.status==="Available" ? "#e8f5ee" : book.status==="Checked Out" ? "#fef3ee" : "#f0f0fa",
                            color: book.status==="Available" ? "#2d6a4f" : book.status==="Checked Out" ? "#9a4c28" : "#5a4a8a",
                            fontSize: largeUI ? 13 : 11
                          }}>{book.status}</span>
                          <span className="tag" style={{background:C.bgAlt, color:C.textSec, fontSize: largeUI ? 13 : 11}}>{book.type}</span>
                        </div>
                      </div>
                      <div style={{fontSize: largeUI ? 14 : 12, color:C.textSec, marginTop:3}}>{book.author} • {book.year}</div>
                      {!simplifiedUI && <div style={{fontSize: largeUI ? 12 : 11, color:C.textMut, marginTop:3}}>Call No.: {book.callNo} • Subject: {book.subject}</div>}
                      {a11y.tts && (
                        <div style={{fontSize:11, color:C.primary, marginTop:4, display:"flex", alignItems:"center", gap:4}}>
                          <Volume2 size={10} strokeWidth={2} /> Hover to hear title
                        </div>
                      )}
                    </div>
                  </div>

                  {selectedBook?.id===book.id && (
                    <div className="fade-in" style={{marginTop:14, paddingTop:14, borderTop:`1px solid ${C.border}`, display:"grid", gridTemplateColumns:"1fr 1fr", gap:10}}>
                      <div>
                        <div style={{fontSize:11, color:C.textMut, marginBottom:6, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.05em"}}>Details</div>
                        <div style={{fontSize: largeUI ? 14 : 12, color:C.textSec, lineHeight:1.8}}>
                          <div>Call Number: {book.callNo}</div>
                          <div>Publication Year: {book.year}</div>
                          <div>Subject Area: {book.subject}</div>
                          <div>Format: {book.type}</div>
                        </div>
                      </div>
                      <div>
                        <div style={{fontSize:11, color:C.textMut, marginBottom:6, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.05em"}}>Actions</div>
                        <div style={{display:"flex", flexDirection:"column", gap:6}}>
                          <button className="btn-primary" style={{fontSize: largeUI ? 14 : 12, padding: largeUI ? "9px 18px" : "7px 14px", borderRadius:8, justifyContent:"center"}}>
                            <BookMarked size={13} strokeWidth={2} /> Place Hold
                          </button>
                          <button className="btn-ghost" style={{fontSize: largeUI ? 14 : 12, padding: largeUI ? "8px 18px" : "6px 14px", borderRadius:8, justifyContent:"center"}}>
                            <FileText size={13} strokeWidth={2} /> Get Citation
                          </button>
                          {a11y.tts && (
                            <button onClick={e=>{e.stopPropagation(); tts.speak(`${book.title}, by ${book.author}. ${book.status}.`)}}
                              className="btn-ghost" style={{fontSize: largeUI ? 14 : 12, padding: largeUI ? "8px 18px" : "6px 14px", borderRadius:8, justifyContent:"center"}}>
                              <Volume2 size={13} strokeWidth={2} /> Read Aloud
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {!simplifiedUI && (
            <div style={{padding:"16px 24px", background:C.bgAlt, borderTop:`1px solid ${C.border}`}}>
              <div style={{maxWidth:1000, margin:"0 auto", display:"flex", gap:16, flexWrap:"wrap"}}>
                <div style={{display:"flex", alignItems:"center", gap:8, fontSize:12, color:C.textSec}}>
                  <Bell size={14} color={C.primary} strokeWidth={2} />
                  <strong>Library Hours:</strong> Mon-Fri 7am-9pm, Sat 8am-5pm
                </div>
                <div style={{display:"flex", alignItems:"center", gap:8, fontSize:12, color:C.textSec}}>
                  <Info size={14} color={C.primary} strokeWidth={2} />
                  <strong>New Arrivals:</strong> 42 new titles added this week
                </div>
                <div style={{display:"flex", alignItems:"center", gap:8, fontSize:12, color:C.textSec}}>
                  <Calendar size={14} color={C.primary} strokeWidth={2} />
                  <strong>Workshop:</strong> Research Methods Seminar — Fri, 2pm
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Analytics Dashboard ──────────────────────────────────────────────
const AnalyticsDashboard = ({ a11y }) => {
  const largeUI = a11y.largeText
  const RCOLORS = ["#4a7c67","#5b7ea6","#7a6ea8","#a67c52"]

  const StatCard = ({label, value, sub, icon:Icon, trend}) => (
    <div className="card" style={{textAlign:"center"}}>
      <div style={{width:40, height:40, borderRadius:10, background:C.primaryLight, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 12px"}}>
        <Icon size={20} color={C.primary} strokeWidth={1.8} />
      </div>
      <div style={{fontSize: largeUI ? 28 : 24, fontWeight:700, color:C.primaryDark}}>{value}</div>
      <div style={{fontSize: largeUI ? 14 : 12, color:C.textSec, marginTop:3}}>{label}</div>
      {trend && <div style={{fontSize:11, color:"#3d8b6e", marginTop:4, display:"flex", alignItems:"center", justifyContent:"center", gap:3}}>
        <TrendingUp size={11} strokeWidth={2} /> {trend}
      </div>}
      {sub && <div style={{fontSize:11, color:C.textMut, marginTop:4}}>{sub}</div>}
    </div>
  )

  return (
    <div style={{flex:1, overflowY:"auto", padding:"24px 28px"}}>
      <div style={{maxWidth:1100, margin:"0 auto"}}>
        <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:24}}>
          <div>
            <h1 style={{fontSize: largeUI ? 28 : 22, fontWeight:700, color:C.text, fontFamily:"'Lora',serif", letterSpacing:"-0.01em"}}>Librarian Analytics Dashboard</h1>
            <p style={{fontSize:14, color:C.textSec, marginTop:4}}>Accessibility usage statistics and AI interaction data</p>
          </div>
          <div style={{display:"flex", gap:10}}>
            <button className="btn-ghost" style={{fontSize:13, padding:"8px 16px"}}><Calendar size={15} strokeWidth={2} /> Last 6 months</button>
            <button className="btn-primary" style={{fontSize:13, padding:"8px 16px"}}><RefreshCw size={15} strokeWidth={2} /> Refresh</button>
          </div>
        </div>

        <div style={{display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:20}}>
          <StatCard label="Total Users" value="1,284" icon={Users} trend="+18% this month" />
          <StatCard label="AI Interactions" value="960" icon={Bot} trend="+34% this month" />
          <StatCard label="Accessibility Sessions" value="3,290" icon={Accessibility} trend="+22% this month" />
          <StatCard label="Satisfaction Score" value="94%" icon={Star} sub="Based on 428 ratings" />
        </div>

        <div style={{display:"grid", gridTemplateColumns:"2fr 1fr", gap:16, marginBottom:16}}>
          <div className="card">
            <h3 style={{fontSize:15, fontWeight:600, color:C.text, marginBottom:16, display:"flex", alignItems:"center", gap:8}}>
              <LineChart size={17} color={C.primary} strokeWidth={2} /> Monthly Usage Trends
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <RLineChart data={ANALYTICS_DATA.monthly}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                <XAxis dataKey="month" tick={{fontSize:12, fill:C.textSec}} axisLine={false} tickLine={false} />
                <YAxis tick={{fontSize:11, fill:C.textSec}} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{background:"white", border:`1px solid ${C.border}`, borderRadius:10, fontSize:12}} />
                <Legend wrapperStyle={{fontSize:12}} />
                <Line type="monotone" dataKey="users" name="Users" stroke={C.primary} strokeWidth={2.5} dot={{fill:C.primary,r:4}} activeDot={{r:6}} />
                <Line type="monotone" dataKey="sessions" name="Sessions" stroke={C.primaryMid} strokeWidth={2} dot={{fill:C.primaryMid,r:3}} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="ai" name="AI Interactions" stroke="#5b7ea6" strokeWidth={2} dot={{fill:"#5b7ea6",r:3}} />
              </RLineChart>
            </ResponsiveContainer>
          </div>
          <div className="card">
            <h3 style={{fontSize:15, fontWeight:600, color:C.text, marginBottom:16, display:"flex", alignItems:"center", gap:8}}>
              <PieChart size={17} color={C.primary} strokeWidth={2} /> Adaptive Modes
            </h3>
            <ResponsiveContainer width="100%" height={180}>
              <RPieChart>
                <Pie data={ANALYTICS_DATA.modes} cx="50%" cy="50%" innerRadius={48} outerRadius={80} dataKey="value" paddingAngle={4}>
                  {ANALYTICS_DATA.modes.map((_,i) => <Cell key={i} fill={RCOLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{background:"white", border:`1px solid ${C.border}`, borderRadius:10, fontSize:12}} formatter={(v)=>`${v}%`} />
              </RPieChart>
            </ResponsiveContainer>
            <div style={{display:"flex", flexDirection:"column", gap:5, marginTop:8}}>
              {ANALYTICS_DATA.modes.map((m,i) => (
                <div key={i} style={{display:"flex", alignItems:"center", justifyContent:"space-between", fontSize:11}}>
                  <div style={{display:"flex", alignItems:"center", gap:6}}>
                    <div style={{width:8, height:8, borderRadius:2, background:RCOLORS[i]}} />
                    <span style={{color:C.textSec}}>{m.name}</span>
                  </div>
                  <span style={{fontWeight:600, color:C.text}}>{m.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card" style={{marginBottom:16}}>
          <h3 style={{fontSize:15, fontWeight:600, color:C.text, marginBottom:16, display:"flex", alignItems:"center", gap:8}}>
            <BarChart size={17} color={C.primary} strokeWidth={2} /> Feature Usage Breakdown
          </h3>
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:20}}>
            <ResponsiveContainer width="100%" height={220}>
              <RBarChart data={ANALYTICS_DATA.features} layout="vertical" margin={{left:10}}>
                <XAxis type="number" tick={{fontSize:11, fill:C.textSec}} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{fontSize:11, fill:C.textSec}} axisLine={false} tickLine={false} width={90} />
                <Tooltip contentStyle={{background:"white", border:`1px solid ${C.border}`, borderRadius:10, fontSize:12}} />
                <Bar dataKey="usage" name="Uses" fill={C.primary} radius={[0,4,4,0]} />
              </RBarChart>
            </ResponsiveContainer>
            <div style={{display:"flex", flexDirection:"column", gap:8}}>
              {ANALYTICS_DATA.features.map((f,i) => (
                <div key={i}>
                  <div style={{display:"flex", justifyContent:"space-between", marginBottom:4}}>
                    <span style={{fontSize:12, color:C.text, fontWeight:500}}>{f.name}</span>
                    <span style={{fontSize:12, color:C.textSec}}>{f.usage} uses ({f.pct}%)</span>
                  </div>
                  <div style={{height:6, background:C.bgAlt, borderRadius:3, overflow:"hidden"}}>
                    <div style={{height:"100%", width:`${f.pct}%`, background:`linear-gradient(90deg, ${C.primary}, ${C.primaryMid})`, borderRadius:3, transition:"width 0.8s ease"}} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:16}}>
          <div className="card">
            <h3 style={{fontSize:15, fontWeight:600, color:C.text, marginBottom:14}}>Recent AI Interactions</h3>
            <div style={{display:"flex", flexDirection:"column", gap:10}}>
              {[
                {user:"Student — Research query about thesis methodology",time:"2m ago",resolved:true},
                {user:"Faculty — Citation formatting request (APA 7th)",time:"8m ago",resolved:true},
                {user:"Elderly patron — Help navigating catalog filters",time:"12m ago",resolved:true},
                {user:"Student — Book recommendation for thesis",time:"25m ago",resolved:true},
                {user:"PWD user — Accessibility feature inquiry",time:"1hr ago",resolved:true},
              ].map((item,i) => (
                <div key={i} style={{display:"flex", alignItems:"center", gap:10, padding:"8px 10px", background:C.bgAlt, borderRadius:10}}>
                  <div style={{width:7, height:7, borderRadius:"50%", background:item.resolved?"#4a7c67":"#e07a4a", flexShrink:0}} />
                  <div style={{flex:1, fontSize:12, color:C.text}}>{item.user}</div>
                  <div style={{fontSize:11, color:C.textMut, flexShrink:0}}>{item.time}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 style={{fontSize:15, fontWeight:600, color:C.text, marginBottom:14}}>Accessibility Trends</h3>
            <div style={{display:"flex", flexDirection:"column", gap:12}}>
              {[
                {label:"Users with disabilities served",value:"38%",trend:"+5%",icon:Accessibility},
                {label:"Average session accessibility score",value:"87/100",trend:"+12pts",icon:Star},
                {label:"AI chat resolution rate",value:"91%",trend:"+4%",icon:Bot},
                {label:"Avg. time to find resource",value:"2.3 min",trend:"-0.8 min",icon:Clock},
                {label:"Accessibility mode activations/day",value:"142",trend:"+23",icon:Activity},
              ].map((item,i) => (
                <div key={i} style={{display:"flex", alignItems:"center", gap:10}}>
                  <div style={{width:32, height:32, borderRadius:8, background:C.primaryLight, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0}}>
                    <item.icon size={15} color={C.primary} strokeWidth={2} />
                  </div>
                  <div style={{flex:1}}><div style={{fontSize:12, color:C.textSec}}>{item.label}</div></div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontSize:14, fontWeight:600, color:C.text}}>{item.value}</div>
                    <div style={{fontSize:11, color:"#3d8b6e"}}>{item.trend}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Experience Center ────────────────────────────────────────────────
const ExperienceCenter = ({ a11y, setA11y, activeMode, setActiveMode, tts }) => {
  const largeUI = a11y.largeText
  const activeCt = Object.values(a11y).filter(Boolean).length

  const DEMOS = [
    {
      id:"vi", title:"Visually Impaired Mode", icon:Eye, color:"#4a7c67",
      features:["High contrast colors","Large 120% text scaling","Keyboard navigation emphasis","Screen reader optimization","Focus outline on all elements"],
      desc:"Optimizes the interface for users with low vision or blindness.",
      applyFn: (s,a) => ({...a, largeText:true, highContrast:true, screenReader:true})
    },
    {
      id:"deaf", title:"Deaf & HoH Mode", icon:Headphones, color:"#5b8ea6",
      features:["Live caption display","Visual alert indicators","Transcript panels","Sign language support flags","No audio dependencies"],
      desc:"Ensures all content is accessible without audio.",
      applyFn: (s,a) => ({...a, captions:true})
    },
    {
      id:"nd", title:"Neurodivergent Mode", icon:Brain, color:"#7a6ea8",
      features:["Reduced visual clutter","Simplified navigation","Calm color palette","Focus mode enabled","Minimal animations"],
      desc:"Creates a calm, focused environment for ADHD, autism, and dyslexia.",
      applyFn: (s,a) => ({...a, focusMode:true, simplified:true, reduceMotion:true})
    },
    {
      id:"elderly", title:"Elderly User Mode", icon:Users, color:"#a67c52",
      features:["130% text scaling","Large touch targets","Simplified menus","Voice guidance","High readability fonts"],
      desc:"Maximizes ease of use with larger elements and simplified navigation.",
      applyFn: (s,a) => ({...a, largeText:true, simplified:true})
    },
  ]

  const handleActivateMode = (demo) => {
    const newMode = activeMode === demo.id ? null : demo.id
    setActiveMode(newMode)
    if (newMode) setA11y(p => demo.applyFn(newMode, p))
    else setA11y(p => ({...p, largeText:false, highContrast:false, screenReader:false, captions:false, focusMode:false, simplified:false, reduceMotion:false}))
    if (newMode && a11y.tts) tts.speak(`${demo.title} activated. ${demo.desc}`)
  }

  return (
    <div style={{flex:1, overflowY:"auto", padding:"24px 28px"}}>
      <div style={{maxWidth:1000, margin:"0 auto"}}>
        <div style={{marginBottom:24}}>
          <h1 style={{fontSize: largeUI ? 28 : 22, fontWeight:700, color:C.text, fontFamily:"'Lora',serif", letterSpacing:"-0.01em"}}>
            Accessibility Experience Center
          </h1>
          <p style={{fontSize:14, color:C.textSec, marginTop:4}}>Live preview of adaptive modes and AI personalization</p>
        </div>

        <div className="card" style={{marginBottom:20, background:activeCt > 0 ? C.primaryLight : C.white, borderColor: activeCt > 0 ? C.primaryMid : C.border}}>
          <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom: activeCt > 0 ? 14 : 0}}>
            <div style={{display:"flex", alignItems:"center", gap:10}}>
              <div style={{width:36, height:36, borderRadius:10, background: activeCt > 0 ? C.primary : C.bgAlt, display:"flex", alignItems:"center", justifyContent:"center"}}>
                <SlidersHorizontal size={18} color={ activeCt > 0 ? "white" : C.textSec} strokeWidth={1.8} />
              </div>
              <div>
                <div style={{fontSize:15, fontWeight:600, color:C.text}}>Current Accessibility Profile</div>
                <div style={{fontSize:12, color:C.textSec}}>{activeCt > 0 ? `${activeCt} feature${activeCt>1?"s":""} active` : "No features enabled — use the sidebar to customize"}</div>
              </div>
            </div>
            {activeCt > 0 && (
              <button onClick={()=>setA11y({largeText:false,highContrast:false,dyslexia:false,focusMode:false,simplified:false,reduceMotion:false,tts:false,voiceNav:false,captions:false,screenReader:false})}
                style={{background:"none", border:`1px solid ${C.borderMid}`, borderRadius:8, padding:"6px 12px", cursor:"pointer", fontSize:12, color:C.textSec, fontFamily:"inherit"}}>
                Reset All
              </button>
            )}
          </div>
          {activeCt > 0 && (
            <div style={{display:"flex", flexWrap:"wrap", gap:6}}>
              {Object.entries(a11y).filter(([_,v])=>v).map(([k]) => (
                <span key={k} className="tag" style={{background:C.primary, color:"white", fontSize:12}}>
                  {k==="largeText"?"Large Text":k==="highContrast"?"High Contrast":k==="dyslexia"?"Dyslexia Font":k==="focusMode"?"Focus Mode":k==="simplified"?"Simplified":k==="reduceMotion"?"Reduce Motion":k==="tts"?"TTS":k==="voiceNav"?"Voice Nav":k==="captions"?"Captions":"Screen Reader"}
                </span>
              ))}
              {activeMode && (
                <span className="tag" style={{background:C.primaryDark, color:"white", fontSize:12}}>
                  {activeMode==="vi"?"VI Mode":activeMode==="deaf"?"Deaf Mode":activeMode==="nd"?"ND Mode":"Elderly Mode"}
                </span>
              )}
            </div>
          )}
        </div>

        <div style={{display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16, marginBottom:20}}>
          {DEMOS.map(demo => (
            <div key={demo.id} className="card mode-transition" style={{
              borderColor: activeMode===demo.id ? demo.color : C.border,
              borderWidth: activeMode===demo.id ? 2 : 1,
              transition:"all 0.3s ease",
              background: activeMode===demo.id ? `${demo.color}08` : "white"
            }}>
              <div style={{display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:12}}>
                <div style={{display:"flex", alignItems:"center", gap:10}}>
                  <div style={{
                    width:40, height:40, borderRadius:10,
                    background: activeMode===demo.id ? demo.color : `${demo.color}15`,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    transition:"all 0.3s ease"
                  }}>
                    <demo.icon size={20} color={activeMode===demo.id ? "white" : demo.color} strokeWidth={1.8} />
                  </div>
                  <div>
                    <div style={{fontSize:14, fontWeight:600, color:C.text}}>{demo.title}</div>
                    <div style={{fontSize:11, color:C.textMut}}>{demo.desc}</div>
                  </div>
                </div>
                <button onClick={() => handleActivateMode(demo)}
                  style={{
                    padding:"6px 14px", borderRadius:8,
                    border:`1.5px solid ${activeMode===demo.id ? demo.color : C.border}`,
                    background: activeMode===demo.id ? demo.color : "transparent",
                    color: activeMode===demo.id ? "white" : C.textSec,
                    cursor:"pointer", fontSize:12, fontFamily:"inherit", fontWeight:500, whiteSpace:"nowrap", flexShrink:0,
                    transition:"all 0.25s"
                  }}>
                  {activeMode===demo.id ? "✓ Active" : "Activate"}
                </button>
              </div>
              <div style={{display:"flex", flexDirection:"column", gap:5}}>
                {demo.features.map((f,i) => (
                  <div key={i} style={{display:"flex", alignItems:"center", gap:7, fontSize:12, color: activeMode===demo.id ? C.primaryDark : C.textSec}}>
                    <CheckCircle size={13} color={ activeMode===demo.id ? demo.color : C.border} strokeWidth={2} />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Live Feature Preview */}
        <div className="card" style={{marginBottom:16}}>
          <h3 style={{fontSize:15, fontWeight:600, color:C.text, marginBottom:14, display:"flex", alignItems:"center", gap:8}}>
            <Eye size={17} color={C.primary} strokeWidth={2} /> Live Feature Preview
          </h3>
          <div style={{
            padding:"20px", borderRadius:12, border:`2px dashed ${C.border}`,
            background: a11y.focusMode || activeMode==="nd" ? "#f0f7f2" : C.bgAlt,
            fontSize: a11y.largeText || activeMode==="vi" || activeMode==="elderly" ? 20 : 14,
            fontFamily: a11y.dyslexia ? '"Comic Sans MS", cursive' : "inherit",
            letterSpacing: a11y.dyslexia ? "0.05em" : "normal",
            lineHeight: a11y.dyslexia ? 1.9 : 1.5,
            filter: a11y.highContrast || activeMode==="vi" ? "contrast(1.4)" : "none",
            transition:"all 0.4s ease",
            color: a11y.highContrast ? "#000" : C.text,
            outline: a11y.screenReader ? `3px solid ${C.primary}` : "none",
            outlineOffset: 2
          }}>
            <div style={{fontWeight:600, marginBottom:6}}>Sample Library Content Preview</div>
            <div style={{color:C.textSec}}>
              "The Role of AI in Modern Academic Libraries: A systematic review of adaptive technologies and inclusive design practices for enhanced information access."
            </div>
            <div style={{marginTop:8, fontSize:"0.85em", color:C.textMut}}>— Journal of Library & Information Science, Vol. 48, 2024</div>
          </div>
          <div style={{fontSize:12, color:C.textSec, display:"flex", alignItems:"center", gap:6, marginTop:10}}>
            <Info size={14} color={C.primary} strokeWidth={2} />
            The preview above updates in real time as you toggle accessibility features from the sidebar.
          </div>
        </div>

        {/* AI Personalization Status */}
        <div className="card" style={{background: C.primaryLight, border:`1px solid ${C.primaryMid}`}}>
          <div style={{display:"flex", alignItems:"center", gap:10, marginBottom:12}}>
            <div style={{width:36, height:36, borderRadius:10, background:C.primary, display:"flex", alignItems:"center", justifyContent:"center"}}>
              <Sparkles size={18} color="white" strokeWidth={1.8} />
            </div>
            <div>
              <div style={{fontSize:15, fontWeight:600, color:C.primaryDark}}>AI Smart Personalization</div>
              <div style={{fontSize:12, color:C.textSec}}>OneAccess AI is analyzing your interaction patterns</div>
            </div>
          </div>
          <div style={{display:"flex", flexDirection:"column", gap:8}}>
            {activeCt > 2 && (
              <div className="fade-in" style={{padding:"10px 12px", background:"white", borderRadius:10, display:"flex", alignItems:"center", gap:8}}>
                <CheckCircle size={15} color={C.primary} strokeWidth={2} />
                <span style={{fontSize:13, color:C.primaryDark}}>AI detected your preferred accessibility settings. Profile saved automatically.</span>
              </div>
            )}
            {activeMode==="vi" && (
              <div className="fade-in" style={{padding:"10px 12px", background:"white", borderRadius:10, display:"flex", alignItems:"center", gap:8}}>
                <CheckCircle size={15} color={C.primary} strokeWidth={2} />
                <span style={{fontSize:13, color:C.primaryDark}}>Visually Impaired mode detected. Suggesting screen reader optimization.</span>
              </div>
            )}
            {activeMode==="nd" && (
              <div className="fade-in" style={{padding:"10px 12px", background:"white", borderRadius:10, display:"flex", alignItems:"center", gap:8}}>
                <CheckCircle size={15} color={C.primary} strokeWidth={2} />
                <span style={{fontSize:13, color:C.primaryDark}}>Neurodivergent mode detected. Automatically simplifying navigation elements.</span>
              </div>
            )}
            <div style={{padding:"10px 12px", background:"white", borderRadius:10, display:"flex", alignItems:"center", gap:8}}>
              <div className="pulse" style={{width:8, height:8, background:C.primary, borderRadius:"50%", flexShrink:0}} />
              <span style={{fontSize:13, color:C.textSec}}>OneAccess AI is actively monitoring and learning from your session to improve future recommendations.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Main App ─────────────────────────────────────────────────────────
export default function OneAccess() {
  const [page, setPage] = useState("landing")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [activeMode, setActiveMode] = useState(null)
  const [captionText, setCaptionText] = useState("")
  const [voiceTranscript, setVoiceTranscript] = useState("")
  const [showDemo, setShowDemo] = useState(false)
  const [demoCaption, setDemoCaption] = useState("")
  const [a11y, setA11y] = useState(() => {
    try {
      const saved = localStorage.getItem("oneaccess_prefs")
      if (saved) return JSON.parse(saved)
    } catch {}
    return {
      largeText:false, highContrast:false, dyslexia:false, focusMode:false,
      simplified:false, reduceMotion:false, tts:false, voiceNav:false,
      captions:false, screenReader:false
    }
  })

  const tts = useTTS()
  const { notifications } = useAIPersonalization(a11y)

  const handleVoiceCommand = useCallback((cmd) => {
    setVoiceTranscript(cmd)
    if (a11y.captions) setCaptionText(`Voice command: ${cmd}`)
    setTimeout(() => setVoiceTranscript(""), 3000)

    if (cmd.includes("search ")) {
      setPage("library")
    } else if (cmd.includes("analytics") || cmd.includes("dashboard")) {
      setPage("analytics")
    } else if (cmd.includes("home")) {
      setPage("landing")
    } else if (cmd.includes("library") || cmd.includes("opac")) {
      setPage("library")
    } else if (cmd.includes("experience") || cmd.includes("center")) {
      setPage("experience")
    } else if (cmd.includes("high contrast")) {
      setA11y(p => ({...p, highContrast: true}))
    } else if (cmd.includes("large text") || cmd.includes("bigger text")) {
      setA11y(p => ({...p, largeText: true}))
    } else if (cmd.includes("open assistant") || cmd.includes("open ai") || cmd.includes("assistant")) {
      setChatOpen(true)
    } else if (cmd.includes("close assistant")) {
      setChatOpen(false)
    } else if (cmd.includes("accessibility") || cmd.includes("settings")) {
      setSidebarOpen(true)
    }
  }, [a11y.captions])

  const voiceNav = useVoiceNav(handleVoiceCommand)

  const largeUI = a11y.largeText || activeMode==="vi" || activeMode==="elderly"

  const appStyle = {
    fontFamily: a11y.dyslexia ? '"Comic Sans MS", "Trebuchet MS", cursive' : "'DM Sans', 'Segoe UI', sans-serif",
    fontSize: largeUI ? "115%" : "100%",
    letterSpacing: a11y.dyslexia ? "0.04em" : "normal",
    lineHeight: a11y.dyslexia ? 1.85 : 1.5,
    transition: a11y.reduceMotion ? "none" : "all 0.4s ease",
    background: activeMode==="nd" ? "#f5faf7" : a11y.highContrast ? "#000" : C.bg,
    color: a11y.highContrast ? "#fff" : C.text,
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  }

  const showCaptionPanel = (a11y.captions || activeMode==="deaf") && (captionText || demoCaption || voiceTranscript)
  const activeCaptionText = demoCaption || captionText

  return (
    <div style={appStyle}>
      <GlobalStyles highContrast={a11y.highContrast} />

      {/* Floating Panels */}
      <SpeakingIndicator speaking={tts.speaking} paused={tts.paused} text={tts.currentText}
        onPause={tts.pause} onResume={tts.resume} onStop={tts.stop} />
      <MicFeedback listening={voiceNav.listening} transcript={voiceTranscript} />
      <AINotifications notifications={notifications} />
      {showCaptionPanel && <CaptionsPanel text={activeCaptionText} voiceTranscript={voiceTranscript} />}
      {showDemo && (
        <GuidedDemo
          onClose={() => { setShowDemo(false); setDemoCaption("") }}
          setA11y={setA11y} setActiveMode={setActiveMode}
          setPage={setPage} setChatOpen={setChatOpen}
          tts={tts} setDemoCaption={setDemoCaption}
        />
      )}

      <Nav page={page} setPage={setPage} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}
        chatOpen={chatOpen} setChatOpen={setChatOpen} a11y={a11y} activeMode={activeMode}
        voiceNav={voiceNav} tts={tts} onStartDemo={() => setShowDemo(true)} />

      <div style={{flex:1, display:"flex", overflow:"hidden"}}>
        <AccessibilitySidebar open={sidebarOpen} onClose={()=>setSidebarOpen(false)}
          a11y={a11y} setA11y={setA11y} activeMode={activeMode} setActiveMode={setActiveMode} />

        <main style={{flex:1, display:"flex", flexDirection:"column", overflow:"hidden", transition: a11y.reduceMotion ? "none" : "all 0.35s ease"}} role="main">
          {page==="landing" && <LandingPage setPage={setPage} a11y={a11y} tts={tts} />}
          {page==="library" && <LibraryPage a11y={a11y} activeMode={activeMode} tts={tts} setCaptionText={setCaptionText} />}
          {page==="analytics" && <AnalyticsDashboard a11y={a11y} />}
          {page==="experience" && <ExperienceCenter a11y={a11y} setA11y={setA11y} activeMode={activeMode} setActiveMode={setActiveMode} tts={tts} />}
        </main>

        <AIChat open={chatOpen} onToggle={()=>setChatOpen(!chatOpen)} a11y={a11y} tts={tts} setCaptionText={setCaptionText} />
      </div>
    </div>
  )
}
