import { useContext } from "react";
import { DocumentsContext } from "./DocumentsProvider";

export function useDocuments() {
  return useContext(DocumentsContext);
}
