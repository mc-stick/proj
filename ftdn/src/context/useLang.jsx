import { useContext } from "react";
import { LanguageContext } from "./langContext";

export const useLanguage = () => useContext(LanguageContext);
