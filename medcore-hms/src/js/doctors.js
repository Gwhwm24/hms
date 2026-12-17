// This file handles the functionality related to the doctors management, including adding, editing, and deleting doctor records.

let editId = null;

let doctors = [
  { id:'D001', first:'Priya',  last:'Sharma',  dept:'Cardiology',      status:'Active',   exp:12, phone:'+91 9876500001', email:'priya.sharma@medcore.in',  qual:'MBBS, MD Cardiology',  room:'OPD-1' },
  { id:'D002', first:'Arjun',  last:'Verma',   dept:'Neurology',       status:'Active',   exp:9,  phone:'+91 9876500002', email:'arjun.verma@medcore.in',   qual:'MBBS, DM Neurology',   room:'OPD-2' },
  { id:'D003', first:'Meena',  last:'Das',     dept:'Pediatrics',      status:'On Leave', exp:7,  phone:'+91 9876500003', email:'meena.das@medcore.in',     qual:'MBBS, MD Pediatrics',  room:'OPD-5' },
  { id:'D004', first:'Rahul',  last:'Borah',   dept:'Orthopedics',     status:'Active',   exp:15, phone:'+91 9876500004', email:'rahul.borah@medcore.in',   qual:'MBBS, MS Ortho',       room:'OPD-3' },
  { id:'D005', first:'Sneha',  last:'Kalita',  dept:'Oncology',        status:'Off Duty', exp:11, phone:'+91 9876500005', email:'sneha.kalita@medcore.in',  qual:'MBBS, MD Oncology',    room:'OPD-6' },
  { id:'D006', first:'Amit',   last:'Gogoi',   dept:'General Medicine',status:'Active',   exp:6,  phone:'+91 9876500006', email:'amit.gogoi@medcore.in',    qual:'MBBS, MD Internal Med',room:'OPD-4' },
  { id:'D007', first:'Ranjit', last:'Hazarika',dept:'Radiology',       status:'Active',   exp:8,  phone:'+91 9876500007', email:'ranjit.h@medcore.in',      qual:'MBBS, MD Radiology',   room:'RAD-1' },
  { id:'D008', first:'Lipika', last:'Nath',    dept:'Dermatology',     status:'Active',   exp:5,  phone:'+91 9876500008', email:'lipika.nath@medcore.in',   qual:'MBBS, DVD Dermatology',room:'OPD-7' },
];

function renderDoctors() {
  const grid = document.getElementById('doctorGrid');
  if (!doctors.length) {
    grid.innerHTML = `<div class="empty"><i class="ti ti-user-search"></i><p>No doctors found.</p></div>`;
    return;
  }

  grid.innerHTML = doctors.map(d => `
    <div class="doc-card">
      <div class="doc-head">
        <div class="avatar">${d.first[0]}${d.last[0]}</div>
        <div>
          <div class="doc-name">Dr. ${d.first} ${d.last}</div>
          <div class="doc-specialty">${d.dept} &nbsp;·&nbsp; ${d.id}</div>
        </div>
      </div>
      <div class="doc-info">
        <div>${d.qual}</div>
        <div>${d.exp} years experience</div>
        <div>${d.phone}</div>
        <div>${d.email}</div>
        <div>Room ${d.room}</div>
      </div>
      <div class="doc-footer">
        <div>${d.status}</div>
        <button onclick="openEditModal('${d.id}')">Edit</button>
        <button onclick="deleteDoctor('${d.id}')">Delete</button>
      </div>
    </div>
  `).join('');
}

function openEditModal(id) {
  const d = doctors.find(doc => doc.id === id);
  if (!d) return;
  editId = id;
  document.getElementById('fName').value = d.first;
  document.getElementById('lName').value = d.last;
  document.getElementById('deptInput').value = d.dept;
  document.getElementById('statusInput').value = d.status;
  document.getElementById('expInput').value = d.exp;
  document.getElementById('phoneInput').value = d.phone;
  document.getElementById('emailInput').value = d.email;
  document.getElementById('qualInput').value = d.qual;
  document.getElementById('doctorOverlay').classList.add('open');
}

function saveDoctor() {
  const first = document.getElementById('fName').value.trim();
  const last = document.getElementById('lName').value.trim();
  if (!first || !last) { alert('Please enter first and last name.'); return; }

  const obj = {
    id: editId || 'D' + String(doctors.length + 1).padStart(3, '0'),
    first, last,
    dept: document.getElementById('deptInput').value,
    status: document.getElementById('statusInput').value,
    exp: parseInt(document.getElementById('expInput').value) || 0,
    phone: document.getElementById('phoneInput').value || '—',
    email: document.getElementById('emailInput').value || '—',
    qual: document.getElementById('qualInput').value || 'MBBS',
    room: 'OPD-' + (doctors.length + 1),
  };

  if (editId) {
    const i = doctors.findIndex(d => d.id === editId);
    doctors[i] = { ...doctors[i], ...obj };
  } else {
    doctors.push(obj);
  }

  closeModal('doctorOverlay');
  renderDoctors();
}

function deleteDoctor(id) {
  if (!confirm('Remove this doctor from the system? This cannot be undone.')) return;
  doctors = doctors.filter(d => d.id !== id);
  renderDoctors();
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}