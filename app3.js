let gpaSubject = document.getElementById("gpaSubject");
let gpaHours = document.getElementById("gpaHours");
let gpaGrade = document.getElementById("gpaGrade");

let addCourseBtn = document.getElementById("addCourseBtn");
let coursesList = document.getElementById("coursesList");
let gpaResult = document.getElementById("gpaResult");
// console.log(gpaSubject);
// console.log(gpaHours);
// console.log(gpaGrade);
// console.log(addCourseBtn);
// console.log(coursesList);
// console.log(gpaResult);
courses = []
addCourseBtn.addEventListener("click", function () {
    let subject = gpaSubject.value
    let hours = gpaHours.value
    let grade = gpaGrade.value
    let message = document.querySelector(".message")
    if (subject.trim() == "" || hours == "" || grade == "") {

        message.textContent = `fild is empty`

        return
    }
    if (hours < 1 || hours > 6) {
        message.textContent += `chosse number in range(1 : 6)`
        return

    }
    let Nhours = Number(hours)
    if (!Number.isInteger(Nhours)) {
        message.textContent += `enter an integr number`
        return

    }

    course = {
        "subject": subject,
        "hours": Nhours,
        "grade": grade

    }
    courses.push(course)
    console.log(courses)
    console.log(courses.length)


})
function renderGpaCourses() {
    coursesList.innerHTML=""
    courses.forEach(ele => {
        let lis = document.createElement("li")
        lis.textContent=`${ele.subject}-${ele.hours}-${ele.grade}`
        coursesList.append(lis)

      


    });
}
renderGpaCourses()
















