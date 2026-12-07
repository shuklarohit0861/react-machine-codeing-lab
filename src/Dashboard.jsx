import { useMemo, useState } from 'react'
import { Search, CheckCircle2, Circle, Code2, Github, Play, ChevronRight } from 'lucide-react'
import { exercises } from './data/exercises.js'
import { Link } from 'react-router-dom'

const STORAGE_KEY = 'react-machine-coding-lab-progress'

const gitHubUrl = 'https://github.com/shuklarohit0861/javaScriptcheetsheet/blob/main/react-frontend-machine-coding-workbook.md'

function readProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch {
    return {}
  }
}

export default function App() {
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('All')
  const [selected, setSelected] = useState(1)
  const [progress, setProgress] = useState(readProgress)

  const filtered = useMemo(() => exercises.filter((exercise) => {
    const matchesQuery = exercise.title.toLowerCase().includes(query.toLowerCase())
    const matchesLevel = level === 'All' || exercise.level === level
    return matchesQuery && matchesLevel
  }), [query, level])

  const completed = exercises.filter((item) => progress[item.id] === 'Done').length
  const current = exercises.find((item) => item.id === selected) || exercises[0]

  function updateStatus(id, status) {
    setProgress((previous) => {
      const next = { ...previous, [id]: status }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="React Machine Coding Lab home">
          <span className="brand-mark"><Code2 size={20} /></span>
          <span>React <b>Machine Coding Lab</b></span>
        </a>
        <a className="github-link" href="https://github.com/new" target="_blank" rel="noreferrer">
          <Github size={17} /> Create GitHub repo
        </a>
      </header>

      <section className="hero">
        <div className="eyebrow">FRONTEND INTERVIEW PRACTICE · 50 EXERCISES</div>
        <h1>Build it. Break it.<br /><span>Understand it.</span></h1>
        <p>A local practice workspace for React machine-coding interviews. Pick an exercise, implement it in its own folder, and track your progress.</p>
        <div className="progress-wrap">
          <div className="progress-copy"><span>YOUR PROGRESS</span><strong>{completed} <small>/ 50 completed</small></strong></div>
          <div className="progress-track"><div className="progress-fill" style={{ width: `${completed / 50 * 100}%` }} /></div>
        </div>
      </section>

      <section className="workspace">
        <aside className="exercise-sidebar">
          <div className="sidebar-heading">
            <div><span className="eyebrow">PRACTICE PLAN</span><h2>Exercises</h2></div>
            <span className="count-pill">{filtered.length}</span>
          </div>
          <label className="search-box">
            <Search size={17} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find an exercise..." />
          </label>
          <div className="filter-row" aria-label="Filter by difficulty">
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map((item) => (
              <button key={item} className={level === item ? 'filter active' : 'filter'} onClick={() => setLevel(item)}>{item}</button>
            ))}
          </div>
          <nav className="exercise-list" aria-label="Exercise list">
            {filtered.map((exercise) => {
              const status = progress[exercise.id] || 'Not started'
              return (
                <button key={exercise.id} className={selected === exercise.id ? 'exercise-item selected' : 'exercise-item'} onClick={() => setSelected(exercise.id)}>
                  <span className="item-status">{status === 'Done' ? <CheckCircle2 size={17} className="done-icon" /> : <Circle size={17} />}</span>
                  <span className="item-text"><small>EXERCISE {String(exercise.id).padStart(2, '0')}</small><strong>{exercise.title}</strong></span>
                  <ChevronRight size={16} className="item-chevron" />
                </button>
              )
            })}
            {filtered.length === 0 && <p className="empty-list">No exercises match your search.</p>}
          </nav>
        </aside>

        <section className="exercise-detail">
          <div className="detail-topline">
            <span className="eyebrow">EXERCISE {String(current.id).padStart(2, '0')} / 50</span>
            <span className={`level-tag ${current.level.toLowerCase()}`}>{current.level}</span>
          </div>
          <h2>{current.title}</h2>
          <p className="detail-intro">Your implementation workspace for this challenge.</p>

          <a className="exercise-link" href={`${gitHubUrl}#${current.id}-${current.slug}`} target="_blank" rel="noreferrer">
            <span>View exercise instructions on GitHub</span>
          </a>

          <div className="task-card">
            <div className="task-card-head"><span className="card-icon"><Code2 size={17} /></span><strong>What to build</strong></div>
            <p>Open the matching exercise folder in <code>src/exercises/{current.slug}/</code> and implement the component. Start with the core behavior, then add edge cases, accessibility and tests.</p>
            <div className="task-meta"><span><b>Suggested time</b> 35–45 min</span><span><b>Target</b> Interview-ready implementation</span></div>
          </div>

          <div className="task-card checklist-card">
            <div className="task-card-head"><span className="card-icon"><CheckCircle2 size={17} /></span><strong>Completion checklist</strong></div>
            <ul>
              <li>Core requirements implemented</li>
              <li>Loading, empty and error states considered where relevant</li>
              <li>Keyboard and accessibility behavior checked</li>
              <li>Edge cases and cleanup handled</li>
              <li>Can explain trade-offs and complexity</li>
            </ul>
          </div>

          <div className="status-control">
            <label htmlFor="status">Practice status</label>
            <select id="status" value={progress[current.id] || 'Not started'} onChange={(event) => updateStatus(current.id, event.target.value)}>
              <option>Not started</option><option>In progress</option><option>Review</option><option>Done</option>
            </select>
          </div>

          <div className="next-step">
            <div><Play size={16} /><span><b>Next step</b> Build this exercise in its dedicated folder.</span></div>
            <code>src/exercises/{current.slug}/</code>
            <Link to={`/exercises/${current.slug}`} className="next-link">Open exercise</Link>
          </div>
        </section>
      </section>
      <footer>Progress is saved in this browser using localStorage. Your code stays in this project.</footer>
    </main>
  )
}
