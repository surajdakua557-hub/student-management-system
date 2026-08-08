// Load students when page opens
let editIndex = -1;
window.onload = function () {
    loadStudents();
};

function addStudent() {

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let email = document.getElementById("email").value;

    if (name === "" || roll === "" || email === "") {
        alert("Please fill all fields");
        return;
    }

    let students = JSON.parse(localStorage.getItem("students")) || [];

if (editIndex === -1 && students.some(student => student.roll === roll)) {
    alert("This roll number already exists!");
    return;
}

if (editIndex !== -1) {
    students[editIndex] = {
        name: name,
        roll: roll,
        email: email
    };

    editIndex = -1;
} else {

    students.push({
        name: name,
        roll: roll,
        email: email
    });
}
    localStorage.setItem("students", JSON.stringify(students));

    loadStudents();

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("email").value = "";
}

function loadStudents() {

    let students = JSON.parse(localStorage.getItem("students")) || [];
document.getElementById("studentCount").innerText = "Total Students: " + students.length;
    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach(function(student, index) {

        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.roll}</td>
                <td>${student.email}</td>
                <td>
                    <button onclick="editStudent(${index})">
                    edit
                    </button>

                    <butoton class="deletebtn"
                    onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}
function editStudent(index) {
editIndex = index;
document.getElementById("studentBtn").
innerText = "Update Student";
    let students = JSON.parse(localStorage.getItem("students")) || [];

    let student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("email").value = student.email;
}
function deleteStudent(index) {

if (!confirm("Are you sure you want to delete this student?")) {
    return;
}

    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.splice(index, 1);

    localStorage.setItem("students", JSON.stringify(students));

    loadStudents();
}
function searchStudent() {
    let searchText = document.getElementById("search").value.toLowerCase();
    let rows = document.querySelectorAll("#studentTable tr");

    rows.forEach(function(row) {
        let rowText = row.innerText.toLowerCase();

        if (rowText.includes(searchText)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}

document.getElementById("search").addEventListener("input", searchStudent);