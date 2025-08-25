import express from 'express';
import cors from 'cors';
import tasks from './tasks.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
    const newTask ={
        id: tasks.length + 1,
        title: req.body.title,
        completed: false,
        priority: req.body.priority,
        dueDate: req.body.dueDate
    }
    tasks.push(newTask);
    res.status(201).json(newTask);
})

app.delete('/api/tasks/:id', (req, res) => {
    const { id } = req.params;
    const task = tasks.find(t => t.id === parseInt(id));
    if (task) {
        tasks.splice(tasks.indexOf(task), 1);
        res.status(204).send();
    } else {
        res.status(404).json({ message: "Task not found" });
    }
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});