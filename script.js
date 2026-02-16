const doctors = [
    {name: "Dr. Rajesh Sharma", qualification: "MBBS, MD (Cardiology)"},
    {name: "Dr. Neha Verma", qualification: "MBBS, MS (Orthopedics)"},
    {name: "Dr. Amit Kapoor", qualification: "MBBS, DM (Neurology)"},
];

const admittedPatients = [
    {name: "Arjun Mehta", age: 45, disease: "Heart Disease", room: 201},
    {name: "Priya Singh", age: 30, disease: "Fracture", room: 305},
];

const dischargedPatients = [
    {name: "Rohit Sharma", disease: "Pneumonia", date: "12-02-2026"},
    {name: "Sneha Patel", disease: "Appendicitis", date: "10-02-2026"},
];

const prescribedPatients = [
    {name: "Karan Malhotra", doctor: "Dr. Rajesh Sharma", prescription: "Blood Pressure Medicines"},
    {name: "Anjali Gupta", doctor: "Dr. Neha Verma", prescription: "Calcium Supplements"},
];

function showSection(sectionId) {
    document.querySelectorAll("section").forEach(section => {
        section.classList.remove("active");
    });
    document.getElementById(sectionId).classList.add("active");
}

// Load Doctors
const doctorDiv = document.getElementById("doctorList");
doctors.forEach(doc => {
    doctorDiv.innerHTML += `
        <div class="card">
            <h3>${doc.name}</h3>
            <p><strong>Qualification:</strong> ${doc.qualification}</p>
        </div>
    `;
});

// Load Admitted Patients
const admittedDiv = document.getElementById("admittedList");
admittedPatients.forEach(p => {
    admittedDiv.innerHTML += `
        <tr>
            <td>${p.name}</td>
            <td>${p.age}</td>
            <td>${p.disease}</td>
            <td>${p.room}</td>
        </tr>
    `;
});

// Load Discharged Patients
const dischargedDiv = document.getElementById("dischargedList");
dischargedPatients.forEach(p => {
    dischargedDiv.innerHTML += `
        <tr>
            <td>${p.name}</td>
            <td>${p.disease}</td>
            <td>${p.date}</td>
        </tr>
    `;
});

// Load Prescribed Patients
const prescribedDiv = document.getElementById("prescribedList");
prescribedPatients.forEach(p => {
    prescribedDiv.innerHTML += `
        <tr>
            <td>${p.name}</td>
            <td>${p.doctor}</td>
            <td>${p.prescription}</td>
        </tr>
    `;
});
