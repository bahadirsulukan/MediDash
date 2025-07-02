![MediDash-Banner](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/MediDashBanner.png)

# Overview

This document provides an in-depth look at the various features and components of the project. It is designed to offer a clear and comprehensive understanding of the application’s capabilities, layout, and the functionalities available to users. The following sections cover the key features, directory structure, installation guides for Linux and Windows, along with the latest release notes and documentation links.

## Key Areas Covered:

- **Features:** A short description of the core functionalities of the application.
- **Project Directory Structure:** Insights into the organizational setup of the project codebase.
- **Getting Started (Linux & Windows):** Step-by-step instructions for setting up the project on Linux and Windows platforms.
- **Release Notes:** Highlights of the latest project updates, bug fixes, and new features.
- **Documentation:** Access to detailed and continuously updated documentation for developers and users.

Explore the various sections to understand how the project is structured and how you can utilize its features for efficient management of patient data, appointments, and medical documentation.

### [Features](#features)
### [Project Directory Structure](#project-directory-structure)
### [Getting Started + Download Zip](#getting-started)
### [Install guide Linux](#install-guide-linux)
### [Install guide Windows](#install-guide-windows)
### [Notes](#notes)
### [Release notes and changelog](#release-notes)
### [Documentation and maintenance](#documentation-and-maintenance)

# Features

## Dashboard

A clean and simple home screen, so you can stay on track and catch all the important information at a glance!

![Mainscreen: Dashboard](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/MediDash-Dashboard.jpg)

## Patient Management

Here you get a detailed overview of all patients registered at the practice. Each patient has a detailed view of their treatment history, lab results, and personal data.

![Patient Overview](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/PatientOverview.jpg)  
_Overview of all patients registered at the practice._

![Patient Details](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/DetailsPatient.jpg)  
_Detailed view of a patient's personal data._

---

## Appointment Scheduling and Management

This section shows all available appointments. The date is selectable to view past or future days.

![Appointments Overview](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/OverviewAppointments.jpg)  
_Overview of scheduled appointments._

---

## Invoice and Document Management

This feature allows you to upload and manage documents like prescriptions and medical reports. All documents are assigned to a patient to make searching easier.

![Document Overview](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/DocumentOverview.png)  
_Documents of Bahadir Sulukan._

![Patient Selection](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/DocumentAuswahl.png)  
_Selecting the corresponding patient._

![Document Upload](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/DocumentUpload_1.png)  
_Uploading an document._

![Document Upload](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/DocumentUpload_2.png)  
_Uploading an document._

![Document Deleted](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/DeletedDocuments.png)  
_Uploading an document._

![Invoice Upload](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/InvoiceUpload.jpg)  
_Uploading an invoice._

![Patient Selection](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/InvoicesPatients.jpg)  
_Selecting the corresponding patient._

![Invoice Overview](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/InvoicesOverview.jpg)  
_Overview of invoices for Karl Muster._

![Settings Page](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/Settings.png)
_Overview of the settings-page with various configuration options and new options to come_

---

## Project Directory Structure

This overview presents the application's directory structure and indicates which developer was responsible for each feature.
Features labeled 'all' indicate that all team members have contributed to and modified the code.

```text
C:.
|   App.css                                             # All
|   App.jsx                                             # All
|   index.css                                           # All
|   main.jsx                                            # All
|
+---classes
|       appointmentClass.js                             # Osama Al Masalmeh
|       LabResultClass.js                               # Abdelhafid Mrhailaf
|       PatientClass.js                                 # Osama Al Masalmeh
|       PatientHistoryEntry.js                          # Abdelhafid Mrhailaf
|
+---components
|       AddHistoryEntry.jsx                             # Abdelhafid Mrhailaf
|       addPatientDialog.jsx                            # Niklas Schreiber
|       AktuelleAufgaben.jsx                            # Abdelhafid Mrhailaf
|       appointmentList.jsx                             # Osama Al Masalmeh
|       AppointmentListOfCheckedIn.jsx                  # Osama Al Masalmeh
|       AppointmentListOfNotAttended.css                # Osama Al Masalmeh
|       AppointmentListOfNotAttended.jsx                # Osama Al Masalmeh
|       footer.jsx                                      # All
|       header.css                                      # All
|       header.jsx                                      # All
|       logo.jpg                                        # All
|       PatientHistoryCard.jsx                          # Abdelhafid Mrhailaf
|       patientInputDialog.jsx                          # Niklas Schreiber
|       PatientLabResults.jsx                           # Abdelhafid Mrhailaf
|       PatientLabResultsCard.jsx                       # Abdelhafid Mrhailaf
|       QuickActions.jsx                                # All
|       RightSidebar.css                                # Abdelhafid Mrhailaf
|       RightSidebar.jsx                                # Abdelhafid Mrhailaf
|       searchField.css                                 # Bahadir Sulukan
|       searchField.jsx                                 # Bahadir Sulukan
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
|       MainLayout.jsx                                  # All
|
+---pages
        AddAppointment.jsx                              # Osama Al Masalmeh
        AddLabResult.jsx                                # Abdelhafid Mrhailaf
        appointments.css                                # Osama Al Maslameh
        appointments.jsx                                # Osama Al Maslameh
        deleted_document.css                            # Bahardir Sulukan
        deleted_documents.jsx                           # Bahardir Sulukan
        document_list.css                               # Bahardir Sulukan
        document_list.jsx                               # Bahardir Sulukan
        document_upload.css                             # Bahardir Sulukan
        document_upload.jsx                             # Bahardir Sulukan
        home.css                                        # All
        home.jsx                                        # All
        PatientDetail.css                               # Abdelhafid Mrhailaf
        PatientDetail.jsx                               # Abdelhafid Mrhailaf
        patients.jsx                                    # Niklas Schreiber
        Rechnung.css                                    # Talal Saada
        Rechnungen.css                                  # Talal Saada
        Rechnungen.jsx                                  # Talal Saada
        Rechnungliste.css                               # Talal Saada
        Rechnungliste.jsx                               # Talal Saada
        settings.css                                    # Bahardir Sulukan
        settings.jsx                                    # Bahardir Sulukan
```

---

# Getting Started

- Download the Repository as Zip folder or clone it.

<a href="https://code.fbi.h-da.de/niklas.schreiber/hci/-/archive/main/MediDashArchive.zip">
  <img src="https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/zipdownload.png" width="100" alt="Download Zip File"/>
</a>

> **Note:** Click the image above to download the repository as a ZIP file. This is the **Download Button**.

- Follow the steps according to your OS.

## Install Guide Linux

To run this project locally:

1. **Install Node.js and npm (if not already installed)**

```bash
        sudo apt update
        sudo apt install nodejs npm
```

2. **Clone the repository or unpack Zip folder**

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

## Install Guide Windows

1. **Install Node.js (v22.x or newer)**

   ![Install NodeJS](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/InstallNodeJS.jpg?ref_type=heads)

   - By clicking this button you get directly redirected to NodeJs' download page.

   [![Install Button](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/InstallButtonNodeJS.jpg)](https://nodejs.org/en/download)

   - During installation, make sure to check the box that adds Node and npm to your PATH.

   - ![PATH Variable](https://code.fbi.h-da.de/niklas.schreiber/hci/-/raw/main/Documentation/pictures/NodeJSInstallationGuide.jpg)

2. **Clone the repository using Git Bash or Terminal or unpack Zip folder**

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

Recommended Node.js version: 22.x or higher

The project uses Vite – after running npm run dev, the app should be available at:
http://localhost:5173

If ports conflict, Vite will suggest an available alternative.

# Release Notes

## Changelog

<details>
<summary>[0.0.20] – 2025-07-01</summary>

### Features

- Added darker colorscheme for better contrast
  _by Bahadir Sulukan_
- Removed Dark Mode functionality  
  _by Bahadir Sulukan_

### Bug Fixes

- Fixed document page layout  
  _by Bahadir Sulukan_
- Added more features to settings page  
  _by Bahadir Sulukan_
- Various improvments for invoices  
  _by Talal Saada_

### Merges & Maintenance

- Updated document list & deleted document functionality  
  _by Bahadir Sulukan_
- Fixed issues with invoice update  
  _by Talal Saada_

</details>

---

<details>
<summary>[0.0.19] – 2025-06-30</summary>

### Features

- New styling for the "My Home" page  
  _by Abdelhafid Mrhailaf_
- Added "Credits" section to documentation  
  _by Dominik Walther_

### Bug Fixes

- Fixed file deletion issue  
  _by Abdelhafid Mrhailaf_
- Fixed external appointments for patients  
  _by Abdelhafid Mrhailaf_
- Fixed auto-check-in for appointments  
  _by Abdelhafid Mrhailaf_
- Fixed labor results form functionality  
  _by Abdelhafid Mrhailaf_

### Merges & Maintenance

- Merged changes from the `main` branch  
  _by Abdelhafid Mrhailaf_

</details>

---

<details>
<summary>[0.0.18] – 2025-06-29</summary>

### Features

- Improved patient design and added better buttons  
  _by Niklas Schreiber_

### Bug Fixes

- Updated README file with relevant changes  
  _by Abdelhafid Mrhailaf, Dominik Walther_

### Documentation

- Added additional documentation for updates and fixes  
  _by Dominik Walther_

### Merges & Maintenance

- Merged external updates and fixed the integration issues  
  _by Abdelhafid Mrhailaf_

</details>

---

<details>
<summary>[0.0.17] – 2025-06-28</summary>

### Features

- Improved patient name display while selecting patients  
  _by Osama Al Masalmeh_
- Added search bar for today's appointment component  
  _by Abdelhafid Mrhailaf_
- Added a better design and functionality for the 'Add Patient' feature  
  _by Niklas Schreiber_
- Added patient history for better tracking of past appointments  
  _by Abdelhafid Mrhailaf_

### Bug Fixes

- Fixed the styling of the laboranfordern component  
  _by Abdelhafid Mrhailaf_
- Fixed the right sidebar icon position  
  _by Abdelhafid Mrhailaf_
- Resolved the issue of clickable names and lab functionality  
  _by Abdelhafid Mrhailaf_
- Sidebar now positioned correctly  
  _by Abdelhafid Mrhailaf_

### Merges & Maintenance

- Merged `main` into current working branch  
  _by Osama Al Masalmeh_
- Merged remote-tracking branch into `main`  
  _by Osama Al Masalmeh_
- Merged the `main` branch with the feature branch for patient updates  
  _by Abdelhafid Mrhailaf_

</details>

---

<details>
<summary>[0.0.16] – 2025-06-27</summary>

### Features

- Added search field component for better navigation  
  _by Niklas Schreiber_
- Improved header styling and design for better readability  
  _by Niklas Schreiber_
- Added 'Add Patients' page with improved functionality  
  _by Niklas Schreiber_

### Bug Fixes

- Fixed the top margin for the appointments section for better alignment  
  _by Niklas Schreiber_

### Merges & Maintenance

- Amended previous commit for clearer structure  
 _by Niklas Schreiber_
</details>

---

<details>
<summary>[0.0.15] – 2025-06-24</summary>

### Features

- Added multiple instances of `DatePicker` to enhance date selection functionality  
  _by Osama Al Masalmeh_
- Pop-ups for delete functionality, document listing, and listing documents by ID added  
  _by Bahadir Sulukan_
- Added `Laborergebnisse` feature for today's patient data  
  _by Abdelhafid Mrhailaf_
- The to-do list functionality is now fully optimized and improved  
  _by Abdelhafid Mrhailaf_

### Bug Fixes

- Fixed the misplaced App Banner in `App.jsx` (line 116)  
  _by Dominik Walther_
- Corrected the component size issue for better layout consistency  
  _by Abdelhafid Mrhailaf_
- Adjusted top and bottom padding for the correct alignment  
  _by Abdelhafid Mrhailaf_
- Resolved issues with appointment data retrieval from the appointment objects  
  _by Abdelhafid Mrhailaf_

### Merges & Maintenance

- Merged `FeatList` branch into `main`  
  _by Osama Al Masalmeh_
- Merged `main` into `FeatList`  
  _by Osama Al Masalmeh_
- Merged changes from the main repository into the working branch  
  _by Abdelhafid Mrhailaf_

</details>

---

<details>
<summary>[0.0.14] – 2025-06-23</summary>

### Features

- Added "Patient Card" feature to manage patient details  
  _by Abdelhafid Mrhailaf_
- Added time attributes to patient data  
  _by Abdelhafid Mrhailaf_
- Enabled fetching of patient data dynamically instead of hardcoding  
  _by Abdelhafid Mrhailaf_
- Data is now fetched from the `patientstore` file and only shows today's patients  
  _by Abdelhafid Mrhailaf_
- Header placed correctly within the layout  
  _by Abdelhafid Mrhailaf_

### Bug Fixes

- Fixed patient card rendering issues  
  _by Abdelhafid Mrhailaf_
- Corrected the size of UI elements to improve layout  
  _by Abdelhafid Mrhailaf_
- Fixed static data issue, ensuring patient data is dynamically loaded  
  _by Abdelhafid Mrhailaf_

### Improvements

- Improved CSS styling for better layout  
  _by Abdelhafid Mrhailaf_
- Made the patient card feature more interactive  
  _by Abdelhafid Mrhailaf_

### Merges & Maintenance

- Merged remote branch `origin/main` into `FeatList`  
  _by Osama Al Masalmeh_
- Minor fixes and enhancements to the UI layout  
  _by Bahadir Sulukan, Abdelhafid Mrhailaf_

</details>

---

<details>
<summary>[0.0.13] – 2025-06-23</summary>

### Features

- Merged `origin/main` into `FeatList`  
  _by Osama Al Masalmeh_
- Implemented new `DatePicker` for appointment scheduling  
  _by Osama Al Masalmeh_
- New buttons added to enhance UI interaction  
  _by Abdelhafid Mrhailaf_
- Sidebar correctly implemented  
  _by Abdelhafid Mrhailaf_
- Button names and interactions updated  
  _by Abdelhafid Mrhailaf_

### Bug Fixes

- Fixed issues with button linking and placement  
  _by Abdelhafid Mrhailaf_
- Corrected main component size on the homepage  
  _by Abdelhafid Mrhailaf_

### Merges & Maintenance

- Merged `FeatList` into `main`  
  _by Osama Al Masalmeh_

</details>

---

<details>
<summary>[0.0.12] – 2025-06-21</summary>

### Features

- Added person to `appointmentsData.js` for better data handling  
  _by Bahadir Sulukan_

### Merges & Maintenance

- Minor merges to synchronize with `main`  
  _by Talal Saada, Osama Al Masalmeh_

</details>

---

<details>
<summary>[0.0.11] – 2025-06-20</summary>

### Features

- Updated document and settings pages, including Dark Mode improvements  
  _by Bahadir Sulukan_
- Refactored document section: added new upload components and removed old ones  
  _by Bahadir Sulukan_
- Cleaned up homepage (`home.jsx`) and removed old pages  
  _by Bahadir Sulukan_

### Merges & Maintenance

- Merged `FeatList` into `main`  
  _by Osama Al Masalmeh_

</details>

---

<details>
<summary>[0.0.10] – 2025-06-19</summary>

### Features

- Added `DatePicker` for date selection  
  _by Osama Al Masalmeh_

### Merges & Maintenance

- Merged `FeatList` into `main`  
  _by Osama Al Masalmeh_

</details>

---

<details>
<summary>[0.0.9] – 2025-06-18</summary>

### Merges & Maintenance

- Merged `settings-document-page` into `main`  
  _by Osama Al Masalmeh_
- Merged `home-page` into `main`  
  _by Osama Al Masalmeh_

</details>

---

<details>
<summary>[0.0.8] – 2025-06-16</summary>

### Merges & Maintenance

- Merged `home-page` into `main`  
  _by Abdelhafid Mrhailaf_

</details>

---

<details>
<summary>[0.0.7] – 2025-06-15</summary>

### Features

- Updated navbar design  
  _by Osama Al Masalmeh_

</details>

---

<details>
<summary>[0.0.6] – 2025-06-14</summary>

### Bug Fixes

- Removed unused header from layout  
  _by Niklas Schreiber_

### Features

- Added auto-reload feature  
  _by Niklas Schreiber_

</details>

---

<details>
<summary>[0.0.5] – 2025-06-11</summary>

### Merges & Maintenance

- Merged `home-page` into `main`  
  _by Abdelhafid Mrhailaf_

</details>

---

<details>
<summary>[0.0.4] – 2025-06-08</summary>

### Features

- Completed dashboard on homepage  
  _by Abdelhafid Mrhailaf_
- Added quick buttons to dashboard  
  _by Abdelhafid Mrhailaf_

### Merges & Maintenance

- Merged `home-page` into `main`  
  _by Abdelhafid Mrhailaf_

</details>

---

<details>
<summary>[0.0.3] – 2025-06-06</summary>

### Features

- Added all components to the homepage layout  
  _by Abdelhafid Mrhailaf_

</details>

---

<details>
<summary>[0.0.2] – 2025-06-03</summary>

### Features

- Added sidebar to the application  
  _by Abdelhafid Mrhailaf_

</details>

---

<details>
<summary>[0.0.1] – 2025-04-23</summary>

### Features

- Project initialized  
  _by Niklas Schreiber_

</details>

---

Note: For the full and unaltered commit history, please refer to the Git repository.

## Documentation and Maintenance

A more detailed in-depth documentation can be found here:
https://code.fbi.h-da.de/niklas.schreiber/hci/-/tree/main/Documentation/docs?ref_type=heads

This documentation was created and is maintained by Dominik Walther. If you have any questions or comments regarding the documentation, feel free to reach out to me. <dominik.a.walther@stud.h-da.de>
