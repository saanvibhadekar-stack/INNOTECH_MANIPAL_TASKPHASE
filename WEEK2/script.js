// Select DOM elements
const taskInput = document.querySelector('#task-input');
const addBtn = document.querySelector('#add-btn');
const taskList = document.querySelector('#task-list');
const counter = document.querySelector('#counter');

// Function to update the incomplete task counter
function updateCounter() {
    const allTasks = taskList.querySelectorAll('.task-item');
    let incompleteCount = 0;

    allTasks.forEach(task => {
        const checkbox = task.querySelector('input[type="checkbox"]');

        if (!checkbox.checked) {
            incompleteCount++;
        }
    });

    counter.textContent = `${incompleteCount} ${
        incompleteCount === 1 ? 'task' : 'tasks'
    } left`;
}

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();                                                                                                                                       

    // Prevent adding empty tasks
    if (taskText === '') return;

    // 1. Create task container
    const li = document.createElement('li');
    li.className = 'task-item';

    // 2. Create left content wrapper (checkbox + text)
    const contentDiv = document.createElement('div');
    contentDiv.className = 'task-content';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    const span = document.createElement('span');
    span.textContent = taskText;

    contentDiv.appendChild(checkbox);
    contentDiv.appendChild(span);

    // 3. Create Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';

    // 4. Handle task completion
    checkbox.addEventListener('change', () => {
        span.classList.toggle('completed', checkbox.checked);
        updateCounter();
    });

    // 5. Handle task deletion
    deleteBtn.addEventListener('click', () => {
        li.remove();
        updateCounter();
    });

    // 6. Assemble task item and append to list
    li.appendChild(contentDiv);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    // 7. Clear input and update coun
    taskInput.value = '';
    updateCounter();
}

// Event listener for Add button
addBtn.addEventListener('click', addTask);

// Allow Enter key to add a task
taskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});

// Initial counter setup on load
updateCounter();