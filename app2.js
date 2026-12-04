// Assignments 
let assignment_form = document.querySelector(".assignment-form")
let assignments_list = document.querySelector(".assignments-list")
// let dateValue = document.querySelector("#due-date").value;
// let taskValue=document.querySelector("#assignment-title").value
//calcute date function
function calcuateDate(date) {
    let today = new Date()
    let dueDate = new Date(date)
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
    let task = document.createElement("div")
    //add classList to container
    task.classList = "assignment-item"

    //create elements 
    let taskSpan = document.createElement("span")
    let dateSpan = document.createElement("span")
    taskSpan.textContent = `${taskValue} `

    let finalDate = calcuateDate(dateValue)
    dateSpan.textContent = `${finalDate} days left`
    //show in page 
    task.append(taskSpan, dateSpan);
    assignments_list.append(task)

})
