// Default 20 Students
const students = [
  { name: "Ali", roll: "101" },
  { name: "Ahmed", roll: "102" },
  { name: "Ayesha", roll: "103" },
  { name: "Bilal", roll: "104" },
  { name: "Fatima", roll: "105" },
  { name: "Hassan", roll: "106" },
  { name: "Hina", roll: "107" },
  { name: "Usman", roll: "108" },
  { name: "Zain", roll: "109" },
  { name: "Zoha", roll: "110" },
  { name: "Imran", roll: "111" },
  { name: "Sana", roll: "112" },
  { name: "Yasir", roll: "113" },
  { name: "Rabia", roll: "114" },
  { name: "Kashif", roll: "115" },
  { name: "Mariam", roll: "116" },
  { name: "Hamza", roll: "117" },
  { name: "Saad", roll: "118" },
  { name: "Umar", roll: "119" },
  { name: "Sara", roll: "120" },
];

// LocalStorage setup
let attendance = JSON.parse(localStorage.getItem("attendance")) || {};
let selectedIndex = 0;

// Populate dropdowns
function populateDropdowns() {
  const select = document.getElementById("studentSelect");
  const report = document.getElementById("reportStudent");
  select.innerHTML = "";
  report.innerHTML = "";
  students.forEach((s, i) => {
    select.innerHTML += `<option value="${i}">${s.name} (${s.roll})</option>`;
    report.innerHTML += `<option value="${i}">${s.name} (${s.roll})</option>`;
  });
}
populateDropdowns();
updateSelectedStudent();

// Update selected student
function updateSelectedStudent() {
  selectedIndex = parseInt(document.getElementById("studentSelect").value);
  const s = students[selectedIndex];
  document.getElementById("selectedName").innerText = `Selected: ${s.name} (${s.roll})`;
}

// Mark Attendance
function markAttendance(status) {
  const date = document.getElementById("attendanceDate").value;
  if (!date) return alert("Select a date first!");
  if (!attendance[date]) attendance[date] = {};
  const student = students[selectedIndex];
  attendance[date][student.roll] = status;
  localStorage.setItem("attendance", JSON.stringify(attendance));
  alert(`${student.name} marked as ${status}`);
}

// Generate Report
function generateReport() {
  const index = parseInt(document.getElementById("reportStudent").value);
  const student = students[index];
  let present = 0, absent = 0, leave = 0;
  for (let date in attendance) {
    const status = attendance[date][student.roll];
    if (status === "present") present++;
    else if (status === "absent") absent++;
    else if (status === "leave") leave++;
  }
  const total = present + absent + leave;
  const percentage = total ? ((present / total) * 100).toFixed(2) : 0;
  document.getElementById("reportResult").innerHTML = `
    <p><strong>Student:</strong> ${student.name}</p>
    <p><strong>Present:</strong> ${present}</p>
    <p><strong>Absent:</strong> ${absent}</p>
    <p><strong>Leave:</strong> ${leave}</p>
    <p><strong>Attendance %:</strong> ${percentage}%</p>
  `;
}
