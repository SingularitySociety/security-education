import type { Drama } from "../drama.ts";
import { phoneScamsDrama } from "./phoneScams.ts";

export const dramas: Drama[] = [phoneScamsDrama];

export const findDrama = (courseId: string): Drama | undefined => dramas.find((drama) => drama.courseId === courseId);
