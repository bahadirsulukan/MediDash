
# Overview

Looking for something Specific? Here's a quick overview

- [Features](#features)
- [Project Directory Structure](#project-directory-structure)
- [Getting Started (Linux)](#getting-started-linux)
- [Windows Installation](#windows-installation)
- [Notes](#notes)
- [React + Vite](#react--vite)
- [Expanding the ESLint configuration](#expanding-the-eslint-configuration)
- [Documentation](#documentation)




# Features
## Patient Management System (Frontend)

- This is the frontend of a Patient Management System built with **React**. It provides a user interface for managing patients, appointments, lab results, invoices, and documents. The app is modular, component-based, and structured for scalability.
![Patient Managment System Dashboard](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/MediDash-Dashboard.jpg) Mainscreen MediDash Dashboard

- Patient Management 
![Patient Managment System Dashboard](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/PatientOverview.jpg) Mainscreen MediDash Dashboard


- Appointment Scheduling and Management 
![Patient Managment System Dashboard](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/OverviewAppointments.jpg) Mainscreen MediDash Dashboard


- Displaying Lab Results 
![Patient Managment System Dashboard](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/MediDash-Dashboard.jpg) Mainscreen MediDash Dashboard


- Invoice and Document Management 
![Patient Managment System Dashboard](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/DocumentOverview.jpg) Mainscreen MediDash Dashboard

![Patient Managment System Dashboard](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/InvoiceUpload.jpg) Mainscreen MediDash Dashboard
![Patient Managment System Dashboard](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/InvoicesOverview.jpg) Mainscreen MediDash Dashboard
![Patient Managment System Dashboard](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/InvoicesPatients.jpg) Mainscreen MediDash Dashboard





## Project Directory Structure

This overview presents the application's directory structure and indicates which developer was responsible for each feature.
Features labeled 'all' indicate that all team members have contributed to and modified the code.

```text
C:.
|   App.css                                             # All
|   App.jsx                                             # All
|   index.css                                           #
|   main.jsx                                            #
|
+---assets
|       react.svg                                       #
|
+---classes
|       appointmentClass.js                             # Osama Al Masalmeh
|       LabResultClass.js                               # Abdelhafid Mrhailaf
|       PatientClass.js                                 # Osama Al Masalmeh
|       PatientHistoryEntry.js                          # Abdelhafid Mrhailaf
|
+---components
|       AddHistoryEntry.jsx                             # Abdelhafid Mrhailaf
|       AktuelleAufgaben.jsx                            # Abdelhafid Mrhailaf
|       appointmentList.jsx                             # Osama Al Masalmeh
|       AppointmentListOfCheckedIn.jsx                  # Osama Al Masalmeh
|       AppointmentListOfNotAttended.css                # Osama Al Masalmeh
|       AppointmentListOfNotAttended.jsx                # Osama Al Masalmeh
|       footer.jsx                                      #
|       header.css                                      #
|       header.jsx                                      #
|       logo.jpg                                        #
|       PatientHistoryCard.jsx                          # Abdelhafid Mrhailaf
|       PatientLabResults.jsx                           # Abdelhafid Mrhailaf
|       PatientLabResultsCard.jsx                       # Abdelhafid Mrhailaf
|       QuickActions.jsx                                # All
|       RightSidebar.css                                # Abdelhafid Mrhailaf
|       RightSidebar.jsx                                # Abdelhafid Mrhailaf
|       searchField.css                                 # Osama Al Masalmeh
|       searchField.jsx                                 # Osama Al Masalmeh
|       sidebar.jsx                                     # Osama Al Masalmeh
|
+---context
|       DarkModeContext.jsx                             # Bahardir Sulukan
|       DocumentsContext.jsx                            # Bahardir Sulukan
|       InvoicesContext.jsx                             # Talal Saada
|
+---data
|       AppointmentStore.js                             # Osama Al Masalmeh
|       LabResultStore.js                               # Abdelhafid Mrhailaf
|       PatientHistoryStore.js                          # Abdelhafid Mrhailaf    
|       PatientStore.js                                 # Osama Al Masalmeh
|
+---layouts
|       MainLayout.jsx                                  #
|
+---pages
        AddAppointment.jsx                              # Osama Al Masalmeh
        AddLabResult.jsx                                # Abdelhafid Mrhailaf
        addPatient.jsx                                  # Niklas  
        appointments.css                                # Osama Al Maslameh
        appointments.jsx                                # Osama Al Maslameh
        deleted_document.css                            # Bahardir Sulukan
        deleted_documents.jsx                           # Bahardir Sulukan
        document_list.css                               # Bahardir Sulukan
        document_list.jsx                               # Bahardir Sulukan
        document_upload.css                             # Bahardir Sulukan
        document_upload.jsx                             # Bahardir Sulukan
        home.css                                        # 
        home.jsx                                        # All
        PatientDetail.css                               # Abdelhafid Mrhailaf                       
        PatientDetail.jsx                               # Abdelhafid Mrhailaf
        patients.jsx     
        patients2.jsx                                   # ?? kommisch datei                               
        Rechnung.css                                    
        Rechnungen.css                                  # Talal Saada
        Rechnungen.jsx                                  # Talal Saada
        Rechnungliste.css                               # Talal Saada
        Rechnungliste.jsx                               # Talal Saada
        settings.css                                    # Bahardir Sulukan
        settings.jsx                                    # Bahardir Sulukan
```


---

##  Getting Started (Linux)

To run this project locally:

1. **Install Node.js and npm (if not already installed)**
```bash
        sudo apt update
        sudo apt install nodejs npm
```
2. **Clone the repository**
```bash
        git clone git@code.fbi.h-da.de:niklas.schreiber/hci.git
        cd your-repo
```
3. **Install dependencies**
```bash
npm install
```
4. **Start the development server**
```bash
npm run dev
```
---
## Windows Installation


1. **Install [Node.js (v18.x or newer)](https://nodejs.org)**  
   During installation, make sure to check the box that adds Node and npm to your PATH.

2. **Clone the repository using Git Bash or Terminal**

```bash
git clone git@code.fbi.h-da.de:niklas.schreiber/hci.git
cd hci
```

3. **Install dependencies**

```bash
npm install
```

> Note: If you get a Security Error, try: Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass


4. **Start the development server**

```bash
npm run dev
```

> Note: You can use PowerShell, Git Bash, or Windows Terminal for these steps.


---
## Notes
Recommended Node.js version: 18.x or higher

The project uses Vite – after running npm run dev, the app should be available at:
http://localhost:5173

If ports conflict, Vite will suggest an available alternative.





# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Documentation

This documentation was created and is maintained by Dominik Walther. If you have any questions or comments regarding the documentation, feel free to reach out to me.

