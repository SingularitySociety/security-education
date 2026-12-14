import { createContext, useContext, type ReactNode } from "react";
import type { CourseLanguage } from "@security-education/course";
import { VIDEO_LABELS, type VideoLabels } from "./labels.ts";

const LanguageContext = createContext<CourseLanguage>("ja");

export const VideoLanguage = ({ language, children }: { language: CourseLanguage; children: ReactNode }) => (
  <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider>
);

export const useLanguage = (): CourseLanguage => useContext(LanguageContext);

export const useLabels = (): VideoLabels => VIDEO_LABELS[useLanguage()];
