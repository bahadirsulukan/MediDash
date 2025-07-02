// ✅ Richtig
import React, { createContext, useContext, useState } from "react";

const InvoicesContext = createContext();

export function InvoicesProvider({ children }) {
  const [invoices, setInvoices] = useState([]);

  const addInvoice = (invoice) => {
    setInvoices((prev) => [...prev, invoice]);
  };

  const deleteInvoice = (id) => {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
  };

  const updateInvoice = (id, updated) => {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, ...updated } : inv))
    );
  };

  return (
    <InvoicesContext.Provider value={{ invoices, addInvoice, deleteInvoice, updateInvoice }}>
      {children}
    </InvoicesContext.Provider>
  );
}

export const useInvoices = () => useContext(InvoicesContext);
