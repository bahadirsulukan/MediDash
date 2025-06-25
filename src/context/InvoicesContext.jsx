import React, { createContext, useContext, useState } from "react";

const InvoicesContext = createContext();

export function InvoicesProvider({ children }) {
  const [invoices, setInvoices] = useState([]);

  const addInvoice = (invoice) => {
    setInvoices((prev) => [...prev, invoice]);
  };

  const deleteInvoice = (index) => {
    setInvoices((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <InvoicesContext.Provider value={{ invoices, addInvoice, deleteInvoice }}>
      {children}
    </InvoicesContext.Provider>
  );
}

export const useInvoices = () => useContext(InvoicesContext);
