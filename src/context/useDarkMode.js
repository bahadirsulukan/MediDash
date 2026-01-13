import { useContext } from "react";
import { DarkModeContext } from "./DarkModeProvider";

export function useDarkMode() {
  return useContext(DarkModeContext);
}
