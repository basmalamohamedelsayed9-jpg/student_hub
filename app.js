
let schedule_form = document.querySelector(".schedule-form");
let input1 = document.querySelector("#subject");
let day = document.querySelector("#day");
let slot = document.querySelector("#slot");
let type = document.querySelector("#type");
let submit_btn = document.querySelector(".btn");
let tbody = document.querySelector("tbody");
let rows = document.querySelectorAll(".schedule-table tbody tr");
let message = document.querySelector(".message");

let days = [
    { name: "Saturday" },
    { name: "Sunday" },
    { name: "Monday" },
    { name: "Tuesday" },
    { name: "Wednesday" },
    { name: "Thursday" },
    { name: "Friday" }
];

let slotIndexes = {
    "9-11": 1,
    "11-1": 2,
    "1-3": 3
};

// 1. Get saved data from Local Storage
let scheduleData = JSON.parse(
    localStorage.getItem("Schedule")
) || [];

// Clear message after 2 seconds
function time() {
    setTimeout(function() {
        message.textContent = "";
    }, 2000);
}

// 2. Main function to display a subject
function mainValue(item, selectedCell) {

    let cellValue = document.createElement("div");

    cellValue.textContent = item.subject;
    cellValue.classList.add(item.type);

    selectedCell.appendChild(cellValue);

    let deleteBtn = document.createElement("button");

    deleteBtn.innerHTML = `<i class="fa-solid fa-trash"></i>`;
    deleteBtn.classList.add("delete-btn");

    cellValue.appendChild(deleteBtn);

    // 3. Delete subject
    deleteBtn.addEventListener("click", function() {

        cellValue.remove();

        scheduleData = scheduleData.filter(function(savedItem) {
            return !(
                savedItem.subject === item.subject &&
                savedItem.day === item.day &&
                savedItem.slot === item.slot &&
                savedItem.type === item.type
            );
        });

        localStorage.setItem(
            "Schedule",
            JSON.stringify(scheduleData)
        );

    });
}

// 4. Submit event
schedule_form.addEventListener("submit", function(e) {

    e.preventDefault();

    let subject = input1.value;
    let DayValue = day.value;
    let SlotValue = slot.value;
    let TypeValue = type.value;

    let selectedRow = Array.from(rows).find(function(row) {
        return row.querySelector("th").textContent.trim() === DayValue;
    });

    if (!selectedRow || !slotIndexes[SlotValue]) {
        return;
    }

    let selectedCell = selectedRow.children[slotIndexes[SlotValue]];

    if (subject.trim() !== "") {

        if (selectedCell.children.length === 0) {

            // Create new subject object
            let newItem = {
                subject: subject.trim(),
                day: DayValue,
                slot: SlotValue,
                type: TypeValue
            };

            // Add to array
            scheduleData.push(newItem);

            // Display subject
            mainValue(newItem, selectedCell);

            // Save in Local Storage
            localStorage.setItem(
                "Schedule",
                JSON.stringify(scheduleData)
            );

            message.textContent = "Subject added successfully";
            message.className = "message success";

            schedule_form.reset();

            time();

        } else {

            message.textContent = "This time slot is already full!";
            message.className = "message error";

            time();

        }

    } else {

        message.textContent = "Subject field is empty";
        message.className = "message error";

        time();

    }

});

// 5. Display saved subjects when page loads
scheduleData.forEach(function(item) {

    let selectedRow = Array.from(rows).find(function(row) {
        return row.querySelector("th").textContent.trim() === item.day;
    });

    if (!selectedRow) return;

    let selectedCell = selectedRow.children[slotIndexes[item.slot]];

    if (selectedCell && selectedCell.children.length === 0) {
        mainValue(item, selectedCell);
    }

});
console.log("ok")

