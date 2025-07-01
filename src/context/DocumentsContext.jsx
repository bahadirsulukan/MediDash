import React, { createContext, useContext, useState } from "react";

const DocumentsContext = createContext();

export function DocumentsProvider({ children }) {
  const [documents, setDocuments] = useState([]);
  // 1.1. State für gelöschte Dokumente
  const [deletedDocuments, setDeletedDocuments] = useState([]);

  const addDocument = (doc) => setDocuments((prev) => [...prev, doc]);
  // 1.2. Dokument löschen: In den Papierkorb verschieben
  function deleteDocument(id) {
    setDocuments((docs) => {
      const doc = docs.find((d) => d.id === id);
      if (doc) {
        setDeletedDocuments((prev) => {
          // Prüfe, ob das Dokument schon im Papierkorb ist
          if (prev.some((d) => d.id === id)) return prev;
          return [...prev, doc];
        });
      }
      return docs.filter((d) => d.id !== id);
    });
  }

  function restoreDocument(id) {
    setDeletedDocuments((docs) => {
      const doc = docs.find((d) => d.id === id);
      if (doc) {
        setDocuments((prev) => {
          // Prüfe, ob das Dokument schon in der Liste ist
          if (prev.some((d) => d.id === id)) return prev;
          return [...prev, doc];
        });
      }
      return docs.filter((d) => d.id !== id);
    });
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