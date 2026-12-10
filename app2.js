// Assignments 
let assignment_form = document.querySelector(".assignment-form")
let assignments_list = document.querySelector(".assignments-list")

function calculateDate(date) {
    let today = new Date()
    today.setHours(0, 0, 0, 0)
    let dueDate = new Date(date)
    dueDate.setHours(0, 0, 0, 0)
    let different = dueDate.getTime() - today.getTime()
    return Math.ceil(different / (1000 * 60 * 60 * 24))
}

let assignmentsData = JSON.parse(localStorage.getItem("assignments")) || []

assignment_form.addEventListener("submit", function (e) {
    e.preventDefault()
    let dateValue = document.querySelector("#due-date").value
    let taskValue = document.querySelector("#assignment-title").value
    if (!taskValue || !dateValue) { return }

    assignmentsData.push({ title: taskValue, dueDate: dateValue })
    localStorage.setItem("assignments", JSON.stringify(assignmentsData))
    renderAssignments()
    assignment_form.reset()
})

function renderAssignments() {
    assignments_list.innerHTML = ""
    assignmentsData.forEach(function (item) {
        let task = document.createElement("div")
        task.classList = "assignment-item"

        let taskSpan = document.createElement("span")
        let dateSpan = document.createElement("span")
        taskSpan.textContent = item.title + " "

        let days = calculateDate(item.dueDate)
        if (days < 0) {
            dateSpan.textContent = "Overdue"
            dateSpan.classList = "deadline urgent"
        } else if (days === 0) {
            dateSpan.textContent = "today"
            dateSpan.classList = "deadline urgent"
        } else if (days <= 3) {
            dateSpan.textContent = days + " days left"
            dateSpan.classList = "deadline urgent"
        } else if (days <= 7) {
            dateSpan.textContent = days + " days left"
            dateSpan.classList = "deadline warning"
        } else {
            dateSpan.textContent = days + " days left"
            dateSpan.classList = "deadline safe"
        }
        let deleteBtn = document.createElement("button")
        deleteBtn.innerHTML = `<i class="fa-solid fa-trash"></i>`;
          deleteBtn.classList.add("delete-btn");
          deleteBtn.classList.add("dl_two");
        // deleteBtn.textContent = "Delete"
        deleteBtn.addEventListener("click", function () {
            assignmentsData = assignmentsData.filter(function (saved) {
                return saved !== item
            })
            localStorage.setItem("assignments", JSON.stringify(assignmentsData))
            renderAssignments()
        })
        
       
        task.append(taskSpan, dateSpan, deleteBtn)
        task.append(taskSpan, dateSpan)
        assignments_list.append(task)
    })
}

renderAssignments()