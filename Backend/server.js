require('./db');
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Study Tracker Backend is running!');
});

const PORT = process.env.PORT || 5000;

const db = require('./db');
app.get('/subjects', (req, res) => {
    db.query('SELECT * FROM subjects', (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
});

app.post('/subjects', (req, res) => {
    const { name } = req.body;

    if (!name || !name.trim()) {
        return res.status(400).send('Subject name is required');
    }

    db.query('INSERT INTO subjects (name) VALUES (?)', [name.trim()], (err) => {
        if (err) return res.status(500).send('Database error');
        res.status(201).send('Subject added!');
    });
});

app.put('/subjects/:id', (req, res) => {
    const { progress } = req.body;

    if (progress < 0 || progress > 100 || progress === undefined) {
        return res.status(400).send('Progress must be between 0 and 100');
    }

    db.query('UPDATE subjects SET progress=? WHERE id=?',
    [progress, req.params.id], (err) => {
        if (err) return res.status(500).send('Database error');
        res.send('Subject updated!');
    });
});

app.delete('/subjects/:id', (req, res) => {
    db.query('DELETE FROM subjects WHERE id=?', [req.params.id], (err, result) => {
        if (err) return res.status(500).send('Database error');

        if (result.affectedRows === 0) {
            return res.status(404).send('Subject not found');
        }

        res.status(200).send('Subject deleted!');
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});