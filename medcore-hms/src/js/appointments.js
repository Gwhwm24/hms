// This file contains the logic for managing appointments, including booking and canceling appointments.

let appointments = [];

function addAppointment(appointment) {
    appointments.push(appointment);
    renderAppointments();
}

function cancelAppointment(id) {
    appointments = appointments.filter(appt => appt.id !== id);
    renderAppointments();
}

function renderAppointments() {
    const appointmentList = document.getElementById('appointmentList');
    appointmentList.innerHTML = appointments.map(appt => `
        <div class="appointment">
            <span>${appt.patientName} - ${appt.time}</span>
            <button onclick="cancelAppointment('${appt.id}')">Cancel</button>
        </div>
    `).join('');
}

// Example usage
addAppointment({ id: 'A001', patientName: 'John Doe', time: '10:00 AM' });
addAppointment({ id: 'A002', patientName: 'Jane Smith', time: '11:00 AM' });