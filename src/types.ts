export interface Question {
  id: number;
  section: string;
  text: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  rationale: string;
}

export type SectionType = 
  | 'A' // SECTION A: ANATOMY & PHYSIOLOGY OF THE GI TRACT (Q1-15)
  | 'B' // SECTION B: ACCESSORY ORGANS & GI HORMONES (Q16-28)
  | 'C' // SECTION C: GI DISORDERS — GORD, PUD & APPENDICITIS (Q29-36)
  | 'D' // SECTION D: IBD, CIRRHOSIS & PANCREATITIS (Q37-54)
  | 'E' // SECTION E: NURSING ASSESSMENT & MANAGEMENT (Q55-68)
  | 'F' // SECTION F: GI PHARMACOLOGY (Q69-88)
  | 'G'; // SECTION G: CLINICAL SCENARIOS & APPLIED KNOWLEDGE (Q89-100)

export interface SectionMeta {
  id: SectionType;
  title: string;
  range: string;
  startId: number;
  endId: number;
}
