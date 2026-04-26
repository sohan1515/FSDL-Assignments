document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const filterBtns = document.querySelectorAll('.filter-btn');
    let currentFilter = 'all';
    let draggedLi = null;

    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            filterTasks(currentFilter);
        });
    });

    // Clear completed functionality
    const clearCompletedBtn = document.getElementById('clear-completed');
    clearCompletedBtn.addEventListener('click', () => {
        const completedLis = taskList.querySelectorAll('li.completed');
        completedLis.forEach(li => taskList.removeChild(li));
        saveTasks();
    });

    // Drag and drop functionality
    taskList.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    });

    taskList.addEventListener('drop', (e) => {
        e.preventDefault();
        if (draggedLi) {
            const afterElement = getDragAfterElement(taskList, e.clientY);
            taskList.insertBefore(draggedLi, afterElement);
            saveTasks();
            draggedLi = null;
        }
    });

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const taskText = taskInput.value.trim();
        if (taskText !== '') {
            addTask(taskText);
            saveTasks();
            taskInput.value = '';
        }
    });

    function addTask(taskText, completed = false) {
        const li = document.createElement('li');
        li.innerHTML = `
            <input type="checkbox" class="task-checkbox">
            <span class="task-text">${taskText}</span>
            <input type="text" class="edit-input" style="display: none;">
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        `;
        taskList.appendChild(li);
        if (completed) {
            li.classList.add('completed');
            li.querySelector('.task-checkbox').checked = true;
        }
        filterTasks(currentFilter);

        // Make draggable
        li.draggable = true;
        li.addEventListener('dragstart', () => {
            draggedLi = li;
            li.classList.add('dragging');
        });
        li.addEventListener('dragend', () => {
            li.classList.remove('dragging');
        });

        // Add delete functionality
        const deleteBtn = li.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to delete this task?')) {
                taskList.removeChild(li);
                saveTasks();
            }
        });

        // Add complete functionality
        const checkbox = li.querySelector('.task-checkbox');
        checkbox.addEventListener('change', () => {
            li.classList.toggle('completed');
            saveTasks();
        });

        // Add edit functionality
        const editBtn = li.querySelector('.edit-btn');
        const taskTextSpan = li.querySelector('.task-text');
        const editInput = li.querySelector('.edit-input');

        editBtn.addEventListener('click', () => {
            if (editBtn.textContent === 'Edit') {
                editInput.value = taskTextSpan.textContent;
                taskTextSpan.style.display = 'none';
                editInput.style.display = 'inline-block';
                editInput.focus();
                editBtn.textContent = 'Save';
            } else {
                taskTextSpan.textContent = editInput.value.trim();
                taskTextSpan.style.display = 'inline';
                editInput.style.display = 'none';
                editBtn.textContent = 'Edit';
                saveTasks();
            }
        });

        editInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                editBtn.click();
            } else if (e.key === 'Escape') {
                taskTextSpan.style.display = 'inline';
                editInput.style.display = 'none';
                editBtn.textContent = 'Edit';
                editInput.value = taskTextSpan.textContent;
            }
        });
    }

    function filterTasks(filter) {
        const lis = taskList.querySelectorAll('li');
        lis.forEach(li => {
            const isCompleted = li.classList.contains('completed');
            if (filter === 'all') {
                li.style.display = 'flex';
            } else if (filter === 'active') {
                li.style.display = isCompleted ? 'none' : 'flex';
            } else if (filter === 'completed') {
                li.style.display = isCompleted ? 'flex' : 'none';
            }
        });
    }

    function saveTasks() {
        const tasks = [];
        const lis = taskList.querySelectorAll('li');
        lis.forEach(li => {
            const text = li.querySelector('.task-text').textContent;
            const completed = li.classList.contains('completed');
            tasks.push({ text, completed });
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
        updateCounter();
    }

    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        tasks.forEach(task => addTask(task.text, task.completed));
        updateCounter();
    }

    function updateCounter() {
        const total = taskList.children.length;
        const completed = taskList.querySelectorAll('li.completed').length;
        const active = total - completed;
        document.getElementById('task-counter').textContent = `${active} active, ${completed} completed`;
    }

    function getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll('li:not(.dragging)')];
        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }

    // Load tasks on page load
    loadTasks();
});