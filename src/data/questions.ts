import { Question, SectionMeta } from '../types';
import { questions1_25 } from './questions_1_25';
import { questions26_50 } from './questions_26_50';
import { questions51_75 } from './questions_51_75';
import { questions76_100 } from './questions_76_100';

export const ALL_QUESTIONS: Question[] = [
  ...questions1_25,
  ...questions26_50,
  ...questions51_75,
  ...questions76_100
];

export const EXAM_SECTIONS: SectionMeta[] = [
  {
    id: 'A',
    title: 'Anatomy & Physiology of CGI Tract',
    range: 'Q1–15',
    startId: 1,
    endId: 15
  },
  {
    id: 'B',
    title: 'Accessory Organs & GI Hormones',
    range: 'Q16–28',
    startId: 16,
    endId: 28
  },
  {
    id: 'C',
    title: 'GI Disorders (GORD, PUD, Appendicitis)',
    range: 'Q29–36',
    startId: 29,
    endId: 36
  },
  {
    id: 'D',
    title: 'IBD, Cirrhosis & Pancreatitis',
    range: 'Q37–54',
    startId: 37,
    endId: 54
  },
  {
    id: 'E',
    title: 'Nursing Assessment & Management',
    range: 'Q55–68',
    startId: 55,
    endId: 68
  },
  {
    id: 'F',
    title: 'GI Pharmacology',
    range: 'Q69–88',
    startId: 69,
    endId: 88
  },
  {
    id: 'G',
    title: 'Clinical Scenarios & Applied Knowledge',
    range: 'Q89–100',
    startId: 89,
    endId: 100
  }
];

export function getSectionName(id: string): string {
  switch (id) {
    case 'A': return 'Section A: Anatomy & Physiology of GI Tract';
    case 'B': return 'Section B: Accessory Organs & GI Hormones';
    case 'C': return 'Section C: GI Disorders';
    case 'D': return 'Section D: IBD, Cirrhosis & Pancreatitis';
    case 'E': return 'Section E: Nursing Assessment & Management';
    case 'F': return 'Section F: GI Pharmacology';
    case 'G': return 'Section G: Clinical Scenarios & Applied Knowledge';
    default: return 'Digestive System Exam';
  }
}
