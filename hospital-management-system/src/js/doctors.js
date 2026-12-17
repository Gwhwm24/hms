let doctors = [
  { id: 'D001', first: 'Priya', last: 'Sharma', dept: 'Cardiology', status: 'Active', exp: 12, phone: '+91 9876500001', email: 'priya.sharma@medcore.in', qual: 'MBBS, MD Cardiology', room: 'OPD-1' },
  { id: 'D002', first: 'Arjun', last: 'Verma', dept: 'Neurology', status: 'Active', exp: 9, phone: '+91 9876500002', email: 'arjun.verma@medcore.in', qual: 'MBBS, DM Neurology', room: 'OPD-2' },
  { id: 'D003', first: 'Meena', last: 'Das', dept: 'Pediatrics', status: 'On Leave', exp: 7, phone: '+91 9876500003', email: 'meena.das@medcore.in', qual: 'MBBS, MD Pediatrics', room: 'OPD-5' },
  { id: 'D004', first: 'Rahul', last: 'Borah', dept: 'Orthopedics', status: 'Active', exp: 15, phone: '+91 9876500004', email: 'rahul.borah@medcore.in', qual: 'MBBS, MS Ortho', room: 'OPD-3' },
  { id: 'D005', first: 'Sneha', last: 'Kalita', dept: 'Oncology', status: 'Off Duty', exp: 11, phone: '+91 9876500005', email: 'sneha.kalita@medcore.in', qual: 'MBBS, MD Oncology', room: 'OPD-6' },
  { id: 'D006', first: 'Amit', last: 'Gogoi', dept: 'General Medicine', status: 'Active', exp: 6, phone: '+91 9876500006', email: 'amit.gogoi@medcore.in', qual: 'MBBS, MD Internal Med', room: 'OPD-4' },
  { id: 'D007', first: 'Ranjit', last: 'Hazarika', dept: 'Radiology', status: 'Active', exp: 8, phone: '+91 9876500007', email: 'ranjit.h@medcore.in', qual: 'MBBS, MD Radiology', room: 'RAD-1' },
  { id: 'D008', first: 'Lipika', last: 'Nath', dept: 'Dermatology', status: 'Active', exp: 5, phone: '+91 9876500008', email: 'lipika.nath@medcore.in', qual: 'MBBS, DVD Dermatology', room: 'OPD-7' },
];

function renderDoctors() {
  const grid = document.getElementById('doctorGrid');
  grid.innerHTML = doctors.map(d => `
    <div class="doctor-card">
      <h3>${d.first} ${d.last}</h3>
      <p>Department: ${d.dept}</p>
      <p>Status: ${d.status}</p>
      <p>Experience: ${d.exp} years</p>
      <p>Phone: ${d.phone}</p>
      <p>Email: ${d.email}</p>
      <p>Qualification: ${d.qual}</p>
      <p>Room: ${d.room}</p>
      <button onclick="openEditModal('${d.id}')">Edit</button>
      <button onclick="deleteDoctor('${d.id}')">Delete</button>
    </div>
  `).join('');
}

function openAddModal() {
  // Logic to open modal for adding a new doctor
}

function openEditModal(id) {
  const doctor = doctors.find(d => d.id === id);
  if (doctor) {
    // Logic to populate modal with doctor's data for editing
  }
}

function saveDoctor() {
  // Logic to save new or edited doctor data
}

function deleteDoctor(id) {
  if (confirm('Are you sure you want to delete this doctor?')) {
    doctors = doctors.filter(d => d.id !== id);
    renderDoctors();
  }
}

// Initial render
renderDoctors();