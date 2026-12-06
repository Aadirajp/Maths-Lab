import { LABS_PART_1 } from './labsPart1';
import { LABS_PART_2 } from './labsPart2';
import type { LabSheet } from '../types/maths';

export const LAB_SHEETS: LabSheet[] = [...LABS_PART_1, ...LABS_PART_2];

export const LAB_BY_ID: Record<string, LabSheet> = Object.fromEntries(
  LAB_SHEETS.map((lab) => [lab.id, lab]),
);
