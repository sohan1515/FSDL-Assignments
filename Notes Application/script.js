document.addEventListener('DOMContentLoaded', function() {
    const noteInput = document.getElementById('noteInput');
    const addBtn = document.getElementById('addBtn');
    const searchInput = document.getElementById('searchInput');
    const notesList = document.getElementById('notesList');
    const themeToggle = document.getElementById('themeToggle');

    // Load notes from localStorage
    let notes = JSON.parse(localStorage.getItem('notes')) || [];
    // Convert old format if needed
    notes = notes.map(note => typeof note === 'string' ? {text: note, completed: false} : note);

    let currentFilter = '';

    // Load theme
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
        document.body.classList.add('dark');
        themeToggle.textContent = 'Light Mode';
    }

    // Function to render notes
    function renderNotes(filter = '') {
        notesList.innerHTML = '';
        const filteredNotes = notes.filter(note =>
            note.text.toLowerCase().includes(filter.toLowerCase())
        );
        filteredNotes.forEach((note, index) => {
            const originalIndex = notes.indexOf(note);
            const li = document.createElement('li');
            li.innerHTML = `
                <input type="checkbox" class="completed-checkbox" data-index="${originalIndex}" ${note.completed ? 'checked' : ''}>
                <span class="note-text" contenteditable="true" data-index="${originalIndex}">${note.text}</span>
                <button class="delete-btn" data-index="${originalIndex}">Delete</button>
            `;
            if (note.completed) {
                li.classList.add('completed');
            }
            notesList.appendChild(li);
        });
    }

    // Initial render
    renderNotes(currentFilter);

    // Add note
    addBtn.addEventListener('click', function() {
        const noteText = noteInput.value.trim();
        if (noteText) {
            notes.push({text: noteText, completed: false});
            localStorage.setItem('notes', JSON.stringify(notes));
            noteInput.value = '';
            renderNotes(currentFilter);
        }
    });

    // Delete note
    notesList.addEventListener('click', function(e) {
        if (e.target.classList.contains('delete-btn')) {
            const index = e.target.getAttribute('data-index');
            notes.splice(index, 1);
            localStorage.setItem('notes', JSON.stringify(notes));
            renderNotes(currentFilter);
        }
    });

    // Toggle completed
    notesList.addEventListener('change', function(e) {
        if (e.target.classList.contains('completed-checkbox')) {
            const index = e.target.getAttribute('data-index');
            notes[index].completed = e.target.checked;
            localStorage.setItem('notes', JSON.stringify(notes));
            renderNotes(currentFilter);
        }
    });

    // Edit note on blur
    notesList.addEventListener('blur', function(e) {
        if (e.target.classList.contains('note-text')) {
            const index = e.target.getAttribute('data-index');
            const newText = e.target.textContent.trim();
            if (newText) {
                notes[index].text = newText;
                localStorage.setItem('notes', JSON.stringify(notes));
                renderNotes(currentFilter);
            } else {
                // If empty, delete the note
                notes.splice(index, 1);
                localStorage.setItem('notes', JSON.stringify(notes));
                renderNotes(currentFilter);
            }
        }
    }, true);

    // Search notes
    searchInput.addEventListener('input', function() {
        currentFilter = searchInput.value;
        renderNotes(currentFilter);
    });

    // Toggle theme
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        localStorage.setItem('darkMode', isDark);
        themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    });
});