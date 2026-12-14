import './App.css'
import SubjectSection from './components/SubjectSection'

function App() {
  return (
    <div className="app">
      <header>
        <h1>Study Tracker</h1>
        <p>Track your learning, one session at a time.</p>
      </header>

      <SubjectSection />
    </div>
  )
}

export default App