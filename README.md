# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

Project directory structure
The following is the directory structure of the application:
C:.
|   App.css
|   App.jsx
|   index.css
|   main.jsx
|
+---assets
|       react.svg
|
+---classes
|       appointmentClass.js
|       LabResultClass.js
|       PatientClass.js
|       PatientHistoryEntry.js
|
+---components
|       AktuelleAufgaben.jsx
|       appointmentList.jsx
|       AppointmentListOfCheckedIn.jsx
|       AppointmentListOfNotAttended.css
|       AppointmentListOfNotAttended.jsx
|       footer.jsx
|       header.css
|       header.jsx
|       logo.jpg
|       PatientHistoryCard.jsx
|       PatientLabResults.jsx
|       PatientLabResultsCard.jsx
|       QuickActions.jsx
|       RightSidebar.css
|       RightSidebar.jsx
|       searchField.css
|       searchField.jsx
|       sidebar.jsx
|
+---context
|       DarkModeContext.jsx
|       DocumentsContext.jsx
|       InvoicesContext.jsx
|
+---data
|       AppointmentStore.js
|       LabResultStore.js
|       PatientHistoryStore.js
|       PatientStore.js
|
+---layouts
|       MainLayout.jsx
|
---pages
        AddAppointment.jsx
        AddLabResult.jsx
        addPatient.jsx
        appointments.css
        appointments.jsx
        deleted_document.css
        deleted_documents.jsx
        document_list.css
        document_list.jsx
        document_upload.css
        document_upload.jsx
        home.css
        home.jsx
        PatientDetail.css
        PatientDetail.jsx
        patients.jsx
        Rechnung.css
        Rechnungen.css
        Rechnungen.jsx
        Rechnungliste.css
        Rechnungliste.jsx
        settings.css
        settings.jsx