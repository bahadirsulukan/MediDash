/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState } from "react";

export const DocumentsContext = createContext();

export function DocumentsProvider({ children }) {
  const [documents, setDocuments] = useState([]);
  const [deletedDocuments, setDeletedDocuments] = useState([]);

  const addDocument = (doc) => setDocuments((prev) => [...prev, doc]);

  function deleteDocument(id) {
    setDocuments((docs) => {
      const doc = docs.find((d) => d.id === id);
      if (doc) {
        setDeletedDocuments((prev) => {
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
