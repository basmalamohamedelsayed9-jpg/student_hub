// Notes Section

let notesForm = document.querySelector(".notes-form");
let noteSubject = document.getElementById("note-subject");
let noteContent = document.getElementById("note-content");
let notesList = document.querySelector(".notes-list");

let notesData = JSON.parse(localStorage.getItem("notes")) || [];


// Add Note
notesForm.addEventListener("submit", function (e) {
console.log("Submit works");
    e.preventDefault();

    let subject = noteSubject.value;
    let content = noteContent.value;

   if (subject.trim() === "" || content.trim() === "") {
    alert("Please fill in all fields");
    return;
}

    let note = {
        subject: subject,
        content: content
    };

    notesData.push(note);

    localStorage.setItem("notes", JSON.stringify(notesData));

    renderNotes();

    notesForm.reset();

});


// Render Notes
function renderNotes() {

    notesList.innerHTML = "";

    notesData.forEach(function (item) {

        let noteItem = document.createElement("div");
        noteItem.classList.add("note-item");

        let subjectSpan = document.createElement("h4");
        subjectSpan.textContent = item.subject;

        let contentPara = document.createElement("p");
        contentPara.textContent = item.content;

        let deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = `<i class="fa-solid fa-trash"></i>`;
        deleteBtn.classList.add("delete-btn");

        noteItem.append(subjectSpan, contentPara, deleteBtn);

        notesList.append(noteItem);

        // Delete Note
        deleteBtn.addEventListener("click", function () {

            notesData = notesData.filter(function (saved) {
                return saved !== item;
            });

            localStorage.setItem("notes", JSON.stringify(notesData));

            renderNotes();

        });

    });

}

renderNotes();