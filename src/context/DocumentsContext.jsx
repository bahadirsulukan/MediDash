import React, { createContext, useContext, useState } from "react";

const DocumentsContext = createContext();

export function DocumentsProvider({ children }) {
  const [documents, setDocuments] = useState([]);

  const addDocument = (doc) => setDocuments((prev) => [...prev, doc]);
  const deleteDocument = (idx) =>
    setDocuments((prev) => prev.filter((_, i) => i !== idx));

  return (
    <DocumentsContext.Provider value={{ documents, addDocument, deleteDocument }}>
      {children}
    </DocumentsContext.Provider>
  );
}

export function useDocuments() {
  return useContext(DocumentsContext);
}