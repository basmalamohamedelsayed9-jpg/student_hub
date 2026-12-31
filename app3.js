let gpaSubject = document.getElementById("gpaSubject");
let gpaHours = document.getElementById("gpaHours");
let gpaGrade = document.getElementById("gpaGrade");

let addCourseBtn = document.getElementById("addCourseBtn");
let coursesList = document.getElementById("coursesList");
let gpaResult = document.getElementById("gpaResult");
let courses = JSON.parse(localStorage.getItem("courses")) || []
function calculateGPA() {
    let totalHours = 0
    let totalPoints = 0
    courses.forEach(e => {
        let Ngrade = Number(e.grade)
        totalHours += e.hours
        totalPoints += Ngrade * e.hours
        // gpa=totalPoints/totalHours


    })
    if (totalHours === 0) {
        gpaResult.textContent = "0.00";
        return;
    }
    let gpa = totalPoints / totalHours
    gpaResult.textContent = gpa.toFixed(2)
}

addCourseBtn.addEventListener("click", function () {
    let subject = gpaSubject.value
    let hours = gpaHours.value
    let grade = gpaGrade.value
    let message2 = document.querySelector(".message2")
    if (subject.trim() == "" || hours == "" || grade == "") {

        message2.textContent = "fild is empty"
        

        return
    }
    if (hours < 1 || hours > 6) {
        message2.textContent = "chosse number in range(1 : 6)"
        return

    }
    let Nhours = Number(hours)
    if (!Number.isInteger(Nhours)) {
        message2.textContent = "enter an integr number"
        return

    }

    let course = {
        "subject": subject,
        "hours": Nhours,
        "grade": grade,
        gradeLabel: gpaGrade.options[gpaGrade.selectedIndex].text

    }
    courses.push(course)
    console.log(courses)
    console.log(courses.length)
    localStorage.setItem("courses", JSON.stringify(courses))
    renderGpaCourses()
    gpaSubject.value = "";
    gpaHours.value = "";
    gpaGrade.selectedIndex = 0;
    gpaSubject.focus();


})
function renderGpaCourses() {
    coursesList.innerHTML = "";

    courses.forEach(ele => {
        let lis = document.createElement("li");
        lis.classList.add("course-item");

        let subjectSpan = document.createElement("span");
        subjectSpan.classList.add("course-subject");
        subjectSpan.textContent = `${ele.subject}`;

        let hoursSpan = document.createElement("span");
        hoursSpan.classList.add("course-hours");
        hoursSpan.textContent = `${ele.hours} Hours`;

        let gradeSpan = document.createElement("span");
        gradeSpan.classList.add("course-grade");
        gradeSpan.textContent = ele.gradeLabel || ele.grade;

        let deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = `<i class="fa-solid fa-trash"></i>`;
        deleteBtn.classList.add("delete-btn");

        lis.append(subjectSpan, hoursSpan, gradeSpan, deleteBtn);
        coursesList.append(lis);

        deleteBtn.addEventListener("click", function () {
            courses = courses.filter(function (saved) {
                return saved !== ele;
            });

            localStorage.setItem("courses", JSON.stringify(courses));
            renderGpaCourses();
        });
    });

    calculateGPA();
}

renderGpaCourses();

















