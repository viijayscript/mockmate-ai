import { useEffect, useMemo, useState } from 'react'
import {
  ArrowUpRight, BrainCircuit, BriefcaseBusiness, Check, ChevronDown, Clipboard,
  Clock3, Code2, FileText, History, Menu, MessageSquareText, Mic2, Moon,
  Plus, Rocket, Settings2, ShieldCheck, Sparkles, Trash2, Users, X
} from 'lucide-react'
import { buildPrompt } from './prompt'

const STORAGE_KEY = 'mockmate-sessions-v1'
const modes = [
  { name: 'Complete interview', description: 'A balanced end-to-end interview', icon: BriefcaseBusiness },
  { name: 'Technical interview', description: 'Concepts, tools and real scenarios', icon: Code2 },
  { name: 'Coding round', description: 'Algorithms and hands-on problem solving', icon: Code2 },
  { name: 'System design', description: 'Architecture and engineering trade-offs', icon: BrainCircuit },
  { name: 'HR / behavioural', description: 'Communication and career experiences', icon: Users },
  { name: 'Managerial round', description: 'Leadership and decision-making', icon: ShieldCheck }
]

const emptyForm = {
  role: '', company: '', experience: '5–7 years', difficulty: 'Advanced',
  mode: 'Complete interview', count: '20', jd: '', candidateNotes: ''
}

function readSessions() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') } catch { return [] }
}

export default function App() {
  const [form, setForm] = useState(emptyForm)
  const [sessions, setSessions] = useState(readSessions)
  const [activeTab, setActiveTab] = useState('create')
  const [prompt, setPrompt] = useState('')
  const [showPreview, setShowPreview] = useState(false)
  const [toast, setToast] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [showNotes, setShowNotes] = useState(false)

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions)) }, [sessions])
  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(''), 2400)
    return () => clearTimeout(id)
  }, [toast])

  const canGenerate = form.jd.trim().length >= 40
  const selectedMode = useMemo(() => modes.find(m => m.name === form.mode), [form.mode])

  function update(key, value) { setForm(current => ({ ...current, [key]: value })) }

  function generate() {
    if (!canGenerate) {
      setToast('Please add a job description (at least 40 characters).')
      return
    }
    const nextPrompt = buildPrompt(form)
    setPrompt(nextPrompt)
    setShowPreview(true)
    const item = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      role: form.role || 'Untitled role',
      company: form.company,
      mode: form.mode,
      experience: form.experience,
      createdAt: new Date().toISOString(),
      prompt: nextPrompt,
      jd: form.jd
    }
    setSessions(current => [item, ...current].slice(0, 30))
  }

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt)
      setToast('Prompt copied. Paste it into ChatGPT/Copilot to begin.')
    } catch {
      setToast('Clipboard access was blocked. Select and copy the prompt manually.')
    }
  }

  function launchChatGPTCopilot() {
    window.open('https://chatgpt.com/', '_blank', 'noopener,noreferrer')
    setToast('ChatGPT/Copilot opened. Paste your copied prompt to start.')
  }

  function openSession(item) {
    setPrompt(item.prompt)
    setShowPreview(true)
    setActiveTab('create')
    setForm({ ...emptyForm, role: item.role, company: item.company || '', mode: item.mode, experience: item.experience, jd: item.jd })
  }

  function removeSession(id) {
    setSessions(current => current.filter(item => item.id !== id))
    setToast('Interview removed from history.')
  }

  const nav = (
    <>
      <button className={`nav-link ${activeTab === 'create' ? 'active' : ''}`} onClick={() => { setActiveTab('create'); setMobileMenu(false) }}><Plus size={17}/> New interview</button>
      <button className={`nav-link ${activeTab === 'history' ? 'active' : ''}`} onClick={() => { setActiveTab('history'); setMobileMenu(false) }}><History size={17}/> Interview history <span className="nav-count">{sessions.length}</span></button>
    </>
  )

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={e => { e.preventDefault(); setActiveTab('create') }}>
          <span className="brand-mark"><BrainCircuit size={23}/></span>
          <span>ViijayScript InterviewPrep<span className="brand-ai"> AI</span><small>YOUR AI INTERVIEW COACH</small></span>
        </a>
        <div className="sidebar-label">WORKSPACE</div>
        <nav>{nav}</nav>
        <div className="sidebar-bottom">
          <div className="offline-card"><span className="online-dot"/><div><b>Ready when you are</b><small>Your prompts stay on this device.</small></div></div>
          <div className="profile"><div className="avatar">M</div><div><b>My workspace</b><small>Personal interview prep</small></div><Settings2 size={17} className="muted-icon"/></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setMobileMenu(v => !v)} aria-label="Toggle menu">{mobileMenu ? <X/> : <Menu/>}</button>
          <div className="breadcrumb">Workspace <span>/</span> <b>{activeTab === 'create' ? 'New interview' : 'Interview history'}</b></div>
          <div className="top-actions"><span className="secure-label"><ShieldCheck size={15}/> Private by design</span><div className="top-avatar">M</div></div>
        </header>
        {mobileMenu && <div className="mobile-nav">{nav}</div>}

        {activeTab === 'create' ? (
          <div className="content">
            <section className="hero">
              <div className="hero-copy">
                <div className="eyebrow"><Sparkles size={14}/> PRACTICE WITH PURPOSE</div>
                <h1>Make your next<br/><span>interview your best.</span></h1>
                <p>Turn any job description into a focused mock interview. Your AI interviewer is one click away.</p>
                <div className="hero-pills"><span><Check size={14}/> Tailored to the role</span><span><Check size={14}/> One question at a time</span></div>
              </div>
              <div className="hero-art" aria-hidden="true">
                <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
                <div className="hero-core"><BrainCircuit size={56}/><span>AI</span></div>
                <div className="float-card float-top"><MessageSquareText size={16}/><span>Thoughtful questions</span></div>
                <div className="float-card float-bottom"><ShieldCheck size={16}/><span>Helpful feedback</span></div>
                <div className="spark spark-a">✦</div><div className="spark spark-b">✧</div>
              </div>
            </section>

            <div className="section-heading"><div><div className="eyebrow muted-eyebrow">LET'S GET STARTED</div><h2>Build your interview</h2><p>Give your interviewer the context it needs to challenge you.</p></div><div className="step-indicator"><span>01</span> / 03</div></div>

            <section className="form-card">
              <div className="card-heading"><div className="heading-icon purple"><BriefcaseBusiness size={19}/></div><div><h3>Role details</h3><p>Tell us what opportunity you're preparing for.</p></div></div>
              <div className="field-grid">
                <label className="field"><span>Job title <em>Optional</em></span><input value={form.role} onChange={e => update('role', e.target.value)} placeholder="e.g. Java Automation QA Engineer"/></label>
                <label className="field"><span>Company <em>Optional</em></span><input value={form.company} onChange={e => update('company', e.target.value)} placeholder="e.g. Acme Technologies"/></label>
              </div>
              <label className="field jd-field"><span>Job description <strong>Required</strong></span><textarea value={form.jd} onChange={e => update('jd', e.target.value)} placeholder="Paste the job description here. Include responsibilities, required skills, tools and qualifications for the most relevant interview..." rows={7}/><small className="field-hint"><FileText size={14}/> {form.jd.trim().length} characters · Your job description is saved only in this browser.</small></label>
            </section>

            <section className="form-card config-card">
              <div className="card-heading"><div className="heading-icon blue"><Settings2 size={19}/></div><div><h3>Interview setup</h3><p>Choose how you'd like your interviewer to challenge you.</p></div></div>
              <div className="field-grid four-fields">
                <label className="field"><span>Experience level</span><div className="select-wrap"><select value={form.experience} onChange={e => update('experience', e.target.value)}>{['Entry level','1–3 years','3–5 years','5–7 years','7–10 years','10+ years'].map(x => <option key={x}>{x}</option>)}</select><ChevronDown size={16}/></div></label>
                <label className="field"><span>Difficulty</span><div className="select-wrap"><select value={form.difficulty} onChange={e => update('difficulty', e.target.value)}>{['Beginner','Intermediate','Advanced','Expert'].map(x => <option key={x}>{x}</option>)}</select><ChevronDown size={16}/></div></label>
                <label className="field"><span>Questions</span><div className="select-wrap"><select value={form.count} onChange={e => update('count', e.target.value)}>{['5','10','15','20','25','30'].map(x => <option key={x}>{x}</option>)}</select><ChevronDown size={16}/></div></label>
              </div>
              <div className="mode-label">INTERVIEW FORMAT</div>
              <div className="mode-grid">
                {modes.map(({ name, description, icon: Icon }) => <button key={name} className={`mode-option ${form.mode === name ? 'selected' : ''}`} onClick={() => update('mode', name)}><span className="mode-icon"><Icon size={18}/></span><span className="mode-copy"><b>{name}</b><small>{description}</small></span><span className="radio-dot">{form.mode === name && <span/>}</span></button>)}
              </div>
              <button className="notes-toggle" onClick={() => setShowNotes(v => !v)}>{showNotes ? <X size={15}/> : <Plus size={15}/>} Add candidate context <span>(optional)</span></button>
              {showNotes && <label className="field notes-field"><span>Anything the interviewer should know?</span><textarea rows={3} value={form.candidateNotes} onChange={e => update('candidateNotes', e.target.value)} placeholder="e.g. My strongest areas are Java and Selenium. I want to improve API testing and system design."/></label>}
            </section>

            <div className="generate-row"><div className="generate-note"><ShieldCheck size={17}/><span>No account or API key needed. ChatGPT/Copilot conducts the interview.</span></div><button className="primary-button" onClick={generate} disabled={!canGenerate}><Sparkles size={17}/> Generate interview prompt <ArrowUpRight size={17}/></button></div>

            {showPreview && <section className="preview-card" id="prompt-preview"><div className="preview-head"><div><div className="eyebrow">YOUR INTERVIEW IS READY</div><h3>Meet your interviewer.</h3><p>Copy the prompt, open ChatGPT/Copilot, and paste it into a new chat.</p></div><span className="ready-badge"><span/> Ready</span></div><div className="prompt-box"><div className="prompt-box-head"><span><Clipboard size={15}/> GENERATED PROMPT</span><span>{prompt.length.toLocaleString()} characters</span></div><pre>{prompt}</pre></div><div className="preview-actions"><button className="secondary-button" onClick={copyPrompt}><Clipboard size={17}/> Copy prompt</button><button className="primary-button" onClick={launchChatGPTCopilot}><MessageSquareText size={17}/> Open ChatGPT/Copilot <ArrowUpRight size={16}/></button></div><p className="launch-tip"><Clock3 size={14}/> Tip: Copy first, then paste the prompt into ChatGPT/Copilot and send it to begin.</p></section>}
            <footer>Made for the next step in your career <span>✦</span> <a href="https://chatgpt.com/" target="_blank" rel="noreferrer">Powered by ChatGPT/Copilot</a></footer>
          </div>
        ) : (
          <div className="content history-content">
            <div className="section-heading history-heading"><div><div className="eyebrow muted-eyebrow">YOUR PRACTICE SPACE</div><h2>Interview history</h2><p>Pick up where you left off or revisit a previous role.</p></div><button className="primary-button compact" onClick={() => setActiveTab('create')}><Plus size={16}/> New interview</button></div>
            {sessions.length === 0 ? <div className="empty-state"><div className="empty-icon"><History size={28}/></div><h3>No interviews yet</h3><p>Your generated interview prompts will appear here.</p><button className="primary-button" onClick={() => setActiveTab('create')}><Plus size={16}/> Create your first interview</button></div> : <div className="history-list">{sessions.map(item => <article className="history-item" key={item.id}><div className="history-item-icon"><BriefcaseBusiness size={20}/></div><div className="history-item-main"><h3>{item.role}</h3><p>{item.company || item.mode} · {item.experience}</p><small>{new Date(item.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</small></div><span className="history-mode">{item.mode}</span><button className="history-open" onClick={() => openSession(item)}>Open <ArrowUpRight size={15}/></button><button className="delete-button" onClick={() => removeSession(item.id)} aria-label="Delete interview"><Trash2 size={16}/></button></article>)}</div>}
            <footer>Made for the next step in your career <span>✦</span> <a href="https://chatgpt.com/" target="_blank" rel="noreferrer">Powered by ChatGPT/Copilot</a></footer>
          </div>
        )}
      </main>
      {toast && <div className="toast"><Check size={17}/>{toast}</div>}
    </div>
  )
}
