// Assignments 
let assignment_form = document.querySelector(".assignment-form")
let assignments_list = document.querySelector(".assignments-list")
// let dateValue = document.querySelector("#due-date").value;
// let taskValue=document.querySelector("#assignment-title").value
//calcute date function
function calculateDate(date) {
    let today = new Date()
    today.setHours(0, 0, 0, 0)
    let dueDate = new Date(date)
    dueDate.setHours(0, 0, 0, 0)
    let different = dueDate.getTime() - today.getTime()
    let days = Math.ceil(different / (1000 * 60 * 60 * 24))
    return days
}
//assignments submit event 
assignment_form.addEventListener("submit", function (e) {
    e.preventDefault();
    // define vars
    let dateValue = document.querySelector("#due-date").value;
    let taskValue = document.querySelector("#assignment-title").value
    if (!taskValue || !dateValue) { return }
    let task = document.createElement("div")
    //add classList to container
    task.classList = "assignment-item"

    //create elements 
    let taskSpan = document.createElement("span")
    let dateSpan = document.createElement("span")
    taskSpan.textContent = `${taskValue} `

    let finalDate = calculateDate(dateValue)
    dateSpan.textContent = `${finalDate} days left`


    if (finalDate < 0) {
        dateSpan.textContent = "Overdue"
        dateSpan.classList = "deadline urgent"
    } else if (finalDate === 0) {
        dateSpan.textContent = "today"
        dateSpan.classList = "deadline urgent"
    } else if (finalDate <= 3) {
        dateSpan.classList = "deadline urgent"
    } else if (finalDate <= 7) {
        dateSpan.classList = "deadline warning"
    } else {
        dateSpan.classList = "deadline safe"
    }
    //show in page 
    task.append(taskSpan, dateSpan);
    assignments_list.append(task)
    assignment_form.reset();
})
