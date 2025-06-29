# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Project Directory Structure

# Patient Management System (Frontend)

This is the frontend of a Patient Management System built with **React**. It provides a user interface for managing patients, appointments, lab results, invoices, and documents. The app is modular, component-based, and structured for scalability.

---

## Project Directory Structure

The following is the directory structure of the application:

```text
C:.
|   App.css                                             # Alle
|   App.jsx                                             # Alle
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
|       PatientHistoryStore.js                          # AbdelhafidMrhailaf    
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