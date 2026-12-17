# Hospital Management System

## Overview
The Hospital Management System (HMS) is a web application designed to streamline the management of hospital operations, including doctor management, appointment scheduling, and patient care. This project aims to provide a user-friendly interface for hospital staff to efficiently manage their daily tasks.

## Project Structure
```
hospital-management-system
├── src
│   ├── index.html          # Main entry point for the web application
│   ├── css
│   │   ├── styles.css      # Main styles for the application
│   │   ├── sidebar.css      # Styles for the sidebar component
│   │   ├── modals.css       # Styles for modal dialogs
│   │   └── responsive.css    # Responsive styles for various screen sizes
│   ├── js
│   │   ├── main.js         # Main JavaScript file for global functionality
│   │   ├── doctors.js      # Functions for managing doctors
│   │   ├── appointments.js  # Functions for managing appointments
│   │   ├── schedule.js     # Functions for managing doctors' schedules
│   │   └── utils.js        # Utility functions used across the application
│   └── assets
│       └── icons           # Icon files used throughout the application
├── package.json            # Configuration file for npm
├── .gitignore              # Files and directories to be ignored by Git
└── README.md               # Documentation for the project
```

## Features
- **Doctor Management**: Add, edit, and delete doctor records.
- **Appointment Scheduling**: Book, view, and cancel patient appointments.
- **Schedule Management**: Display and update doctors' availability.
- **Responsive Design**: Ensure the application is usable on various devices.

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd hospital-management-system
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Open `src/index.html` in your web browser to view the application.

## Usage
- Use the sidebar to navigate between different sections of the application.
- Manage doctors and appointments through the respective interfaces.
- Ensure to check the console for any errors or logs during development.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.