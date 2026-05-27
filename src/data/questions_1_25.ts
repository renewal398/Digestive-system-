import { Question } from '../types';

export const questions1_25: Question[] = [
  {
    id: 1,
    section: 'A',
    text: "The total approximate length of the human digestive tract from mouth to anus is:",
    options: {
      A: "3 metres",
      B: "6 metres",
      C: "9 metres",
      D: "12 metres"
    },
    correctAnswer: 'C',
    rationale: "The digestive system is approximately 9 metres long from mouth to anus. It includes the oesophagus (~25 cm), stomach, small intestine (~6–7 m), and large intestine (~1.5 m)."
  },
  {
    id: 2,
    section: 'A',
    text: "The correct order of layers of the GI wall from innermost to outermost is:",
    options: {
      A: "Serosa → Muscularis → Submucosa → Mucosa",
      B: "Mucosa → Submucosa → Muscularis → Serosa",
      C: "Submucosa → Mucosa → Serosa → Muscularis",
      D: "Muscularis → Mucosa → Submucosa → Serosa"
    },
    correctAnswer: 'B',
    rationale: "The four layers of the GI wall from inside out are: Mucosa (innermost) → Submucosa → Muscularis → Serosa /Adventitia (outermost)."
  },
  {
    id: 3,
    section: 'A',
    text: "Auerbach's plexus (myenteric plexus) is located in which layer of the GI wall and controls:",
    options: {
      A: "Mucosa; secretory control",
      B: "Submucosa; secretory control",
      C: "Muscularis; peristalsis control",
      D: "Serosa; vascular tone"
    },
    correctAnswer: 'C',
    rationale: "Auerbach's (myenteric) plexus is located between the circular and longitudinal muscle layers of the muscularis and controls peristalsis. Meissner's plexus in the submucosa controls secretions."
  },
  {
    id: 4,
    section: 'A',
    text: "Saliva contains salivary amylase, which begins the digestion of:",
    options: {
      A: "Proteins",
      B: "Fats",
      C: "Carbohydrates",
      D: "Nucleic acids"
    },
    correctAnswer: 'C',
    rationale: "Salivary amylase (ptyalin) begins carbohydrate digestion in the mouth by breaking down starch into smaller polysaccharides and maltose. The salivary glands produce approximately 1.5 L/day."
  },
  {
    id: 5,
    section: 'A',
    text: "The lower oesophageal sphincter (LOS) primarily functions to:",
    options: {
      A: "Initiate swallowing reflexes",
      B: "Prevent gastric acid from refluxing into the oesophagus",
      C: "Regulate the rate of gastric emptying",
      D: "Control defecation"
    },
    correctAnswer: 'B',
    rationale: "The LOS (lower oesophageal sphincter) maintains a resting tone that prevents gastric acid reflux into the oesophagus. Weakness of the LOS is the primary cause of GORD."
  },
  {
    id: 6,
    section: 'A',
    text: "Intrinsic factor, which is essential for vitamin B12 absorption, is secreted by which gastric cells?",
    options: {
      A: "G-cells",
      B: "Chief cells",
      C: "Parietal cells",
      D: "Mucus cells"
    },
    correctAnswer: 'C',
    rationale: "Parietal cells of the stomach secrete both hydrochloric acid (HCl) and intrinsic factor. Loss of parietal cell function (e.g. autoimmune gastritis) leads to pernicious anaemia due to B12 malabsorption."
  },
  {
    id: 7,
    section: 'A',
    text: "Vitamin B12 is exclusively absorbed in which part of the GI tract?",
    options: {
      A: "Duodenum",
      B: "Jejunum",
      C: "Terminal ileum",
      D: "Ascending colon"
    },
    correctAnswer: 'C',
    rationale: "Vitamin B12, bound to intrinsic factor, is absorbed ONLY in the terminal ileum. Conditions affecting the terminal ileum (e.g. Crohn's disease, surgical resection) cause B12 deficiency."
  },
  {
    id: 8,
    section: 'A',
    text: "The primary site for nutrient absorption (sugars, amino acids, fatty acids) in the GI tract is the:",
    options: {
      A: "Stomach",
      B: "Duodenum",
      C: "Jejunum",
      D: "Ileum"
    },
    correctAnswer: 'C',
    rationale: "The jejunum is the primary site for absorption of monosaccharides, amino acids, and fatty acids. The massive absorptive surface area is created by villi and microvilli (~200 m²)."
  },
  {
    id: 9,
    section: 'A',
    text: "The semi-liquid mixture of food and gastric secretions that leaves the stomach is called:",
    options: {
      A: "Bolus",
      B: "Chyme",
      C: "Emulsion",
      D: "Chylomicron"
    },
    correctAnswer: 'B',
    rationale: "Chyme is the semi-liquid acidic mixture of partially digested food and gastric juices (HCl, pepsin, mucus) that passes through the pyloric sphincter into the duodenum."
  },
  {
    id: 10,
    section: 'A',
    text: "The pyloric sphincter controls:",
    options: {
      A: "Swallowing reflexes",
      B: "The rate of gastric emptying into the duodenum",
      C: "Bile release from the gallbladder",
      D: "Defecation reflex"
    },
    correctAnswer: 'B',
    rationale: "The pyloric sphincter regulates the rate of gastric emptying. It opens to allow small amounts of chyme into the duodenum. Pyloric stenosis (obstruction) causes projectile vomiting."
  },
  {
    id: 11,
    section: 'A',
    text: "The primary functions of the large intestine are:",
    options: {
      A: "Protein digestion and fat absorption",
      B: "Water and electrolyte absorption, and faeces formation",
      C: "Carbohydrate digestion and vitamin synthesis",
      D: "Bile salt absorption and enzyme secretion"
    },
    correctAnswer: 'B',
    rationale: "The large intestine (~1.5 metres) does not significantly digest or absorb nutrients. Its main roles are water and electrolyte reabsorption, and the formation and storage of faeces."
  },
  {
    id: 12,
    section: 'A',
    text: "Iron is best absorbed in which form and from which part of the GI tract?",
    options: {
      A: "Fe3+ (ferric form) from the ileum",
      B: "Fe2+ (ferrous form) from the duodenum and jejunum",
      C: "Fe2+ from the stomach",
      D: "Fe3+ from the large intestine"
    },
    correctAnswer: 'B',
    rationale: "Iron is absorbed in the ferrous (Fe2+) form from the duodenum and jejunum. Gastric acid (HCl) converts Fe3+ to the more absorbable Fe2+ form. Vitamin C also enhances iron absorption."
  },
  {
    id: 13,
    section: 'A',
    text: "Bile salts are reabsorbed and recycled through enterohepatic circulation primarily from the:",
    options: {
      A: "Duodenum",
      B: "Jejunum",
      C: "Terminal ileum",
      D: "Colon"
    },
    correctAnswer: 'C',
    rationale: "Bile salts are reabsorbed in the terminal ileum and returned to the liver via the portal circulation (enterohepatic circulation). This conserves the bile pool efficiently."
  },
  {
    id: 14,
    section: 'A',
    text: "The gut microbiome in the large intestine produces which vitamin that is important for blood clotting?",
    options: {
      A: "Vitamin B12",
      B: "Vitamin C",
      C: "Vitamin D",
      D: "Vitamin K"
    },
    correctAnswer: 'D',
    rationale: "Gut bacteria in the large intestine synthesise vitamin K, which is essential for the production of clotting factors II, VII, IX, and X. Long-term antibiotics can reduce vitamin K production."
  },
  {
    id: 15,
    section: 'A',
    text: "The absorptive surface area of the small intestine is significantly increased by which structures?",
    options: {
      A: "Haustrations and taenia coli",
      B: "Villi and microvilli (brush border)",
      C: "Rugae and pyloric glands",
      D: "Peyer's patches and crypts of Lieberkühn"
    },
    correctAnswer: 'B',
    rationale: "Villi (finger-like projections) and microvilli (brush border) on the surface of enterocytes massively increase the absorptive surface area of the small intestine to approximately 200 m²."
  },
  {
    id: 16,
    section: 'B',
    text: "The liver is located in which abdominal quadrant?",
    options: {
      A: "Left upper quadrant",
      B: "Right upper quadrant",
      C: "Right lower quadrant",
      D: "Epigastric region only"
    },
    correctAnswer: 'B',
    rationale: "The liver (the largest internal organ, ~1.5 kg) is located primarily in the right upper quadrant (RUQ), extending into the epigastric region. Enlargement can be detected by percussion/palpation in the RUQ."
  },
  {
    id: 17,
    section: 'B',
    text: "The liver converts ammonia (a toxic waste product) into which compound for safe renal excretion?",
    options: {
      A: "Creatinine",
      B: "Urea",
      C: "Bilirubin",
      D: "Urobilinogen"
    },
    correctAnswer: 'B',
    rationale: "The liver detoxifies ammonia (produced from amino acid metabolism) by converting it to urea via the urea cycle. Urea is then excreted by the kidneys. In liver failure, ammonia accumulates, causing hepatic encephalopathy."
  },
  {
    id: 18,
    section: 'B',
    text: "Which laboratory test BEST reflects the liver's synthetic (manufacturing) function?",
    options: {
      A: "ALT",
      B: "AST",
      C: "ALP",
      D: "INR/Prothrombin time"
    },
    correctAnswer: 'D',
    rationale: "The liver synthesises clotting factors (I, II, V, VII, IX, X). An elevated INR/PT indicates impaired clotting factor synthesis and reflects reduced liver synthetic function. ALT/AST reflect hepatocyte damage; ALP reflects biliary disease."
  },
  {
    id: 19,
    section: 'B',
    text: "Cholecystokinin (CCK) is released from the duodenum in response to fat and protein, and causes:",
    options: {
      A: "Gastric acid secretion and increased motility",
      B: "Gallbladder contraction and pancreatic enzyme secretion",
      C: "Bicarbonate secretion and inhibition of gastric acid",
      D: "Insulin release and slowing of small intestinal motility"
    },
    correctAnswer: 'B',
    rationale: "CCK is released by I-cells in the duodenum when fat and protein enter. It stimulates gallbladder contraction (releasing bile) and pancreatic enzyme secretion. It also slows gastric emptying."
  },
  {
    id: 20,
    section: 'B',
    text: "Secretin is released from the duodenum in response to acidic chyme, and its PRIMARY action is:",
    options: {
      A: "Stimulating gastric acid secretion",
      B: "Stimulating pancreatic bicarbonate secretion to neutralise acid",
      C: "Contracting the gallbladder to release bile",
      D: "Triggering the migrating motor complex"
    },
    correctAnswer: 'B',
    rationale: "Secretin is released by S-cells in the duodenum when acidic chyme arrives. Its main action is stimulating the pancreas to secrete bicarbonate-rich juice, which neutralises the acidic chyme and protects the duodenal mucosa."
  },
  {
    id: 21,
    section: 'B',
    text: "Gastrin is produced by G-cells in the stomach antrum and primarily stimulates:",
    options: {
      A: "Bile release from the gallbladder",
      B: "Pancreatic enzyme secretion",
      C: "HCl and pepsinogen secretion, and gastric motility",
      D: "Insulin release from the pancreas"
    },
    correctAnswer: 'C',
    rationale: "Gastrin, produced by gastric G-cells in response to protein and stomach distension, stimulates parietal cells to secrete HCl and chief cells to secrete pepsinogen. If also enhances gastric motility."
  },
  {
    id: 22,
    section: 'B',
    text: "The exocrine function of the pancreas involves secretion of pancreatic juice by acinar cells. Which enzyme in pancreatic juice specifically digests fats?",
    options: {
      A: "Amylase",
      B: "Trypsin",
      C: "Lipase",
      D: "Chymotrypsin"
    },
    correctAnswer: 'C',
    rationale: "Pancreatic lipase digests fats (triglycerides) into fatty acids and monoglycerides in the small intestine, aided by bile for emulsification. Amylase digests carbohydrates; trypsin and chymotrypsin digest proteins."
  },
  {
    id: 23,
    section: 'B',
    text: "Pancreatic enzymes are released as inactive precursors (zymogens) to:",
    options: {
      A: "Reduce the cost of protein synthesis",
      B: "Prevent autodigestion of the pancreas itself",
      C: "Allow storage in the gallbladder",
      D: "Enable activation by gastric acid"
    },
    correctAnswer: 'B',
    rationale: "Zymogens (e.g. trypsinogen, chymotrypsinogen) are inactive precursors that prevent the pancreas from digesting itself. They are activated in the duodenum. In acute pancreatitis, premature activation inside the pancreas causes autodigestion."
  },
  {
    id: 24,
    section: 'B',
    text: "Bile is produced by the liver and stored in the gallbladder. Its primary function in digestion is:",
    options: {
      A: "Breaking down proteins into amino acids",
      B: "Emulsifying fats to increase surface area for lipase action",
      C: "Neutralising stomach acid in the duodenum",
      D: "Activating pepsinogen in the stomach"
    },
    correctAnswer: 'B',
    rationale: "Bile (containing bile salts) emulsifies large fat globules into smaller droplets, vastly increasing the surface area available for pancreatic lipase to digest fats. Without bile, fat absorption is severely impaired."
  },
  {
    id: 25,
    section: 'B',
    text: "A patient who has had the terminal ileum surgically removed would be MOST at risk of deficiency in:",
    options: {
      A: "Iron and calcium",
      B: "Vitamin B12 and fat-soluble vitamins",
      C: "Glucose and amino acids",
      D: "Sodium and chloride"
    },
    correctAnswer: 'B',
    rationale: "The terminal ileum is the ONLY site for vitamin B12 absorption and also absorbs bile salts and fat-soluble vitamins (A, D, E, K). Resection of this area leads to B12 deficiency, fat malabsorption, and steatorrhoea."
  }
];
