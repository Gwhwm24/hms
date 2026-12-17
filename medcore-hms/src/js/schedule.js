// This file manages the schedule-related functionality, including displaying and updating doctor schedules.

document.addEventListener('DOMContentLoaded', () => {
    renderSchedule();
});

function renderSchedule() {
    const scheduleData = getScheduleData(); // Assume this function fetches the schedule data
    const scheduleBody = document.getElementById('scheduleBody');

    scheduleBody.innerHTML = scheduleData.map(schedule => `
        <tr>
            <td>${schedule.doctorName}</td>
            <td>${schedule.department}</td>
            <td>${schedule.mw}</td>
            <td>${schedule.tf}</td>
            <td>${schedule.weekend}</td>
            <td>${schedule.room}</td>
        </tr>
    `).join('');
}

function getScheduleData() {
    // This function should return an array of schedule objects
    return [
        { doctorName: 'Dr. Priya Sharma', department: 'Cardiology', mw: '09:00 – 13:00', tf: '14:00 – 18:00', weekend: 'On Call', room: 'OPD-1' },
        { doctorName: 'Dr. Arjun Verma', department: 'Neurology', mw: '10:00 – 14:00', tf: '10:00 – 14:00', weekend: 'Off', room: 'OPD-2' },
        // Add more schedule data as needed
    ];
}