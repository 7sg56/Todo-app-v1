const inputBox = document.getElementById('input-box');
const addButton = document.querySelector('button');
const listContainer = document.getElementById('list-container');
const form = document.getElementById('task-form');


async function loadData() {
    try {
    const res = await fetch('http://localhost:3000/api/tasks');
        const tasks = await res.json();

        listContainer.innerHTML = ''; 
        tasks.forEach(task => {
            addTaskToUI(task);
        });
    } catch (err) {
        console.error("Error loading tasks:", err);
    }
}

function addTaskToUI(task) {
    let li = document.createElement('li');
    li.textContent = task.title;
    li.dataset.id = task.id;

    let span = document.createElement('span');
    span.innerHTML = "\u00d7";
    li.appendChild(span);
    listContainer.appendChild(li);
}


form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (inputBox.value.trim() === '') {
        alert('Please enter a task');
        return;
    }

    try {
    const res = await fetch('http://localhost:3000/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: inputBox.value })
        });
        const newTask = await res.json();
        addTaskToUI(newTask);
        inputBox.value = '';
    } catch (err) {
        console.error("Error adding task:", err);
    }
});

listContainer.addEventListener('click', async (e) => {
    const li = e.target.closest('li');
    const taskId = li?.dataset.id;

    if (!taskId) return;

    if (e.target.tagName === 'LI') {
        const completed = !li.classList.contains('checked');
        li.classList.toggle('checked');
    } else if (e.target.tagName === 'SPAN') {
        li.remove();
    await fetch(`http://localhost:3000/api/tasks/${taskId}`, { method: 'DELETE' });
    }
});

loadData();
