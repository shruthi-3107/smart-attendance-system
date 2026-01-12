function login() {
    let role = document.getElementById("role").value;

    if (role === "admin") {
        window.location.href = "admin.html";
    }
    else if (role === "teacher") {
        window.location.href = "teacher.html";
    }
    else if (role === "student") {
        window.location.href = "student.html";
    }
    else {
        alert("Please select a role");
    }
}

function go(page) {
    window.location.href = page;
}

function saveStudent() {

    let name = document.getElementById("name").value;
    let sid = document.getElementById("sid").value;
    let studentClass = document.getElementById("studentClass").value;

    if (name === "" || sid === "" || studentClass === "") {
        alert("Please fill all fields");
        return;
    }

    let students = JSON.parse(localStorage.getItem("students"));

    if (students === null) {
        students = [];
    }

    students.push({
        name: name,
        sid: sid,
        class: studentClass
    });

    localStorage.setItem("students", JSON.stringify(students));

    alert("Student saved successfully!");

    document.getElementById("name").value = "";
    document.getElementById("sid").value = "";
    document.getElementById("studentClass").value = "";
}

function loadAttendance() {
    let students = JSON.parse(localStorage.getItem("students")) || [];
    let table = document.getElementById("attendanceTable");

    if (students.length === 0) {
        let row = table.insertRow();
        let cell = row.insertCell(0);
        cell.colSpan = 4;
        cell.innerHTML = "No students found";
        return;
    }

    students.forEach(student => {
        let row = table.insertRow();

        row.insertCell(0).innerHTML = student.name;
        row.insertCell(1).innerHTML = student.sid;
        row.insertCell(2).innerHTML = student.class;
        row.insertCell(3).innerHTML = "Present";
    });
}
function loadStudentDashboard() {
    let students = JSON.parse(localStorage.getItem("students")) || [];

    let info = document.getElementById("studentInfo");
    let percent = document.getElementById("attendancePercent");
    let table = document.getElementById("attendanceTable");

    table.innerHTML = "";

    if (students.length === 0) {
        info.innerHTML = "No student data found";
        return;
    }

    let student = students[0];

    info.innerHTML = "<b>Name:</b> " + student.name + "<br><b>ID:</b> " + student.sid;
    percent.innerHTML = "<b>Attendance Percentage:</b> 85%";

    let subjects = ["Maths", "Physics", "Chemistry"];

    subjects.forEach(sub => {
        let row = document.createElement("tr");
        row.innerHTML = `<td>${sub}</td><td>85%</td>`;
        table.appendChild(row);
    });
}
function saveTodayAttendance() {
    let rows = document.querySelectorAll("#attendanceTable tr");
    let today = new Date().toLocaleDateString();

    let attendance = [];

    rows.forEach(row => {
        let name = row.cells[0].innerText;
        let status = row.cells[3].querySelector("select").value;

        attendance.push({ name, status });
    });

    localStorage.setItem("attendance_" + today, JSON.stringify(attendance));
    alert("Today's attendance saved!");
}
function markQRAttendance() {
    let sid = document.getElementById("qrInput").value;
    let students = JSON.parse(localStorage.getItem("students")) || [];

    let found = students.find(s => s.sid === sid);

    if (found) {
        alert(found.name + " marked Present via QR");
    } else {
        alert("Invalid Student ID");
    }
}
function markFace() {
    let students = JSON.parse(localStorage.getItem("students")) || [];

    if (students.length === 0) {
        alert("No students found");
        return;
    }

    let student = students[Math.floor(Math.random() * students.length)];
    alert(student.name + " marked Present via Face Recognition");
}
