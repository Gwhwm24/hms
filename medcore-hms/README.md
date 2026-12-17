# MedCore HMS

## Overview
MedCore HMS is a Hospital Management System designed to streamline the management of hospital operations, including doctor management, scheduling, and patient appointments. This project provides a user-friendly interface for administrators and staff to efficiently manage hospital resources.

## Project Structure
```
medcore-hms
├── src
│   ├── html
│   │   ├── index.html          # Main entry point of the application
│   │   ├── doctors.html        # Doctors management page
│   │   ├── schedule.html       # Schedule management page
│   │   └── appointments.html    # Appointments management page
│   ├── css
│   │   ├── styles.css          # Main styles for the application
│   │   ├── variables.css       # CSS variables for reusable styles
│   │   └── responsive.css       # Responsive styles for various screen sizes
│   ├── js
│   │   ├── app.js              # Main JavaScript entry point
│   │   ├── doctors.js          # Functionality for doctors management
│   │   ├── schedule.js         # Functionality for schedule management
│   │   ├── appointments.js      # Logic for managing appointments
│   │   └── utils.js            # Utility functions for common tasks
│   └── assets
│       ├── icons               # Icon files used throughout the application
│       └── fonts               # Font files used in the application
├── public
│   └── index.html              # Public-facing entry point for deployment
├── README.md                   # Project documentation
└── .gitignore                  # Files and directories to be ignored by Git
```

## Features
- **Doctor Management**: Add, edit, and delete doctor records.
- **Schedule Management**: View and manage doctor schedules.
- **Appointment Management**: Book and cancel patient appointments.
- **Responsive Design**: Ensures usability across various devices.

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd medcore-hms
   ```
3. Open the `src/html/index.html` file in a web browser to view the application.

## Usage
- Use the navigation menu to access different sections of the application.
- Follow the prompts to manage doctors, schedules, and appointments.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.