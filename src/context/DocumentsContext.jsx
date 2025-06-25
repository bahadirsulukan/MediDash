import React, { createContext, useContext, useState } from "react";

const DocumentsContext = createContext();

export function DocumentsProvider({ children }) {
  const [documents, setDocuments] = useState([]);
  // 1.1. State für gelöschte Dokumente
  const [deletedDocuments, setDeletedDocuments] = useState([]);

  const addDocument = (doc) => setDocuments((prev) => [...prev, doc]);
  // 1.2. Dokument löschen: In den Papierkorb verschieben
  function deleteDocument(id) {
    // Dokument zuerst holen
    let deletedDoc;
    setDocuments((prevDocs) => {
      deletedDoc = prevDocs.find((d) => d.id === id);
      return prevDocs.filter((d) => d.id !== id);
    });
    if (deletedDoc) {
      setDeletedDocuments((prevDeleted) => [...prevDeleted, deletedDoc]);
    }
  }

  function restoreDocument(id) {
    // Dokument aus dem Papierkorb holen
    let restoredDoc;
    setDeletedDocuments((prevDeleted) => {
      restoredDoc = prevDeleted.find((d) => d.id === id);
      return prevDeleted.filter((d) => d.id !== id);
    });
    if (restoredDoc) {
      setDocuments((prevDocs) => [...prevDocs, restoredDoc]);
    }
  }

  return (
    <DocumentsContext.Provider
      value={{
        documents,
        deletedDocuments,
        addDocument,
        deleteDocument,
        restoreDocument,
      }}
    >
      {children}
    </DocumentsContext.Provider>
  );
}

export function useDocuments() {
  return useContext(DocumentsContext);
}