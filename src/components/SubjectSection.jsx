import { useState } from 'react'

function SubjectSection() {
  const [subjects, setSubjects] = useState([])
  const [newSubject, setNewSubject] = useState('')
  const [editing, setEditing] = useState(null)
  const [message, setMessage] = useState('')

  function addSubject() {
    if (!newSubject.trim()) {
      setMessage('Please enter a subject name!')
      return
    }

    setSubjects([...subjects, {
      id: Date.now(),
      name: newSubject.trim(),
      progress: 0
    }])

    setNewSubject('')
    setMessage('Subject added successfully!')
  }

  function updateSubject(id, changes) {
    setSubjects(subjects.map(subject =>
      subject.id === id
        ? { ...subject, ...changes }
        : subject
    ))
  }

  function deleteSubject(id) {
    setSubjects(subjects.filter(subject => subject.id !== id))
    setMessage('Subject deleted successfully!')
  }

  const overallProgress = subjects.length === 0
    ? 0
    : Math.round(
        subjects.reduce((total, subject) => total + subject.progress, 0)
        / subjects.length
      )

  return (
    <div className="subject-section">
      <h2>My Subjects ({subjects.length})</h2>
      <p>Keep track of your learning progress.</p>

      <p>Overall Progress: {overallProgress}%</p>

      {message && (
        <p className="feedback-message">{message}</p>
      )}

      <div className="subject-input">
        <input
          type="text"
          placeholder="Enter a subject..."
          value={newSubject}
          onChange={(e) => setNewSubject(e.target.value)}
        />

        <button onClick={addSubject}>
          + Add Subject
        </button>
      </div>

      {subjects.length === 0 && (
        <p className="empty-message">
          No subjects added yet. Start by adding one!
        </p>
      )}

      {subjects.map(subject => (
        <div className="subject-card" key={subject.id}>

          {editing === subject.id ? (
            <input
              value={subject.name}
              onChange={(e) =>
                updateSubject(subject.id, {
                  name: e.target.value
                })
              }
            />
          ) : (
            <h3>{subject.name}</h3>
          )}

          <div className="subject-actions">
            {editing === subject.id ? (
              <button onClick={() => setEditing(null)}>
                Done
              </button>
            ) : (
              <button onClick={() => setEditing(subject.id)}>
                Edit
              </button>
            )}

            <button onClick={() => deleteSubject(subject.id)}>
              Delete
            </button>
          </div>

          <p>Progress: {subject.progress}%</p>

          <input
            type="range"
            min="0"
            max="100"
            value={subject.progress}
            onChange={(e) =>
              updateSubject(subject.id, {
                progress: Number(e.target.value)
              })
            }
          />

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${subject.progress}%`
              }}
            />
          </div>

        </div>
      ))}
    </div>
  )
}

export default SubjectSection