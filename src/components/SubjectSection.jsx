import { useState,useEffect } from 'react'

function SubjectSection() {
  const [subjects, setSubjects] = useState(() => {
  const saved = localStorage.getItem('studyTrackerSubjects')
  return saved ? JSON.parse(saved) : []
})
  const [newSubject, setNewSubject] = useState('')
  const [editing, setEditing] = useState(null)
  const [editName, setEditName] = useState('')
  const [message, setMessage] = useState('')
 const loadSubjects = async () => {
    const res = await fetch('https://study-tracker-ua6o.onrender.com/subjects');
    setSubjects(await res.json());
};

useEffect(() => {
    loadSubjects();
}, []);

  const addSubject = async () => {
    if (!newSubject.trim()) return;

    await fetch('https://study-tracker-ua6o.onrender.com/subjects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newSubject })
    });

    setNewSubject('');
    setMessage('Subject added successfully!');
    loadSubjects();
};

  const updateSubject = async (id, changes) => {
    await fetch(`https://study-tracker-ua6o.onrender.com/subjects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(changes)
    });

    loadSubjects();
};

  const deleteSubject = async (id) => {
    await fetch(`https://study-tracker-ua6o.onrender.com/subjects/${id}`, {
        method: 'DELETE'
    });

    loadSubjects();
};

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
      value={editName}
      onChange={(e) => setEditName(e.target.value)}
    />
) : (
    <h3>{subject.name}</h3>
)}

          <div className="subject-actions">
            {editing === subject.id ? (
    <button onClick={() => {
      if (!editName.trim()) return;
      updateSubject(subject.id, { name: editName });
      setEditing(null);
    }}>
      Done
    </button>
) : (
    <button onClick={() => {
      setEditName(subject.name);
      setEditing(subject.id);
    }}>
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
  );
}
export default SubjectSection