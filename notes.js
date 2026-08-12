const notesContainer = document.getElementById("notesContainer");
const addBtn = document.getElementById("addBtn");
const noteModal = document.getElementById("noteModal");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const search = document.getElementById("search");
const modalTitle = document.getElementById("modalTitle");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = -1;

// Open Modal
addBtn.addEventListener("click", () => {
    editIndex = -1;
    modalTitle.textContent = "New Note";
    noteTitle.value = "";
    noteContent.value = "";
    noteModal.style.display = "flex";
});

// Close Modal
cancelBtn.addEventListener("click", () => {
    noteModal.style.display = "none";
});

// Save Note
saveBtn.addEventListener("click", () => {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    if (!title || !content) {
        alert("Please fill in both fields.");
        return;
    }
    const note = {
        title,
        content
    };
    if (editIndex === -1) {
        notes.push(note);
    } else {
        notes[editIndex] = note;
    }

    localStorage.setItem("notes", JSON.stringify(notes));
    noteModal.style.display = "none";
    renderNotes();
});

// Render Notes
function renderNotes() {
    notesContainer.innerHTML = "";

    notes.forEach((note, index) => {
        const card = document.createElement("div");
        card.className = "note";

        card.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>

            <div class="actions">
                <button class="edit" onclick="editNote(${index})">
                    Edit
                </button>

                <button class="delete" onclick="deleteNote(${index})">
                    Delete
                </button>
            </div>
        `;

        notesContainer.appendChild(card);
    });
}

renderNotes();

// Edit note
function editNote(index) {
    editIndex = index;

    noteTitle.value = notes[index].title;
    noteContent.value = notes[index].content;

    modalTitle.textContent = "Edit Note";
    noteModal.style.display = "flex";
}

// Delete note
function deleteNote(index) {
    const confirmDelete = confirm("Delete this note?");

    if (confirmDelete) {
        notes.splice(index, 1);
        localStorage.setItem("notes", JSON.stringify(notes));
        renderNotes();
    }
}

// Search notes
search.addEventListener("input", () => {
    const keyword = search.value.toLowerCase();

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(keyword) ||
        note.content.toLowerCase().includes(keyword)
    );

    notesContainer.innerHTML = "";

    filteredNotes.forEach((note) => {
        const originalIndex = notes.indexOf(note);

        const card = document.createElement("div");
        card.className = "note";

        card.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>

            <div class="actions">
                <button class="edit" onclick="editNote(${originalIndex})">
                    Edit
                </button>

                <button class="delete" onclick="deleteNote(${originalIndex})">
                    Delete
                </button>
            </div>
        `;

        notesContainer.appendChild(card);
    });
});

// Close modal when clicking outside it
window.addEventListener("click", (e) => {
    if (e.target === noteModal) {
        noteModal.style.display = "none";
    }
});