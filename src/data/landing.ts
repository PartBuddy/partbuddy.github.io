import { LINUX_URL } from '../config';

// Landing pages for single search topics (src/pages/[slug].astro). Positioning copy like compare.ts:
// every claim must match what site-content.json says the app does today.
export type Landing = {
  slug: string;
  title: string; // <title>, under 60 characters
  description: string; // meta description, about 155 characters
  kicker: string;
  h1: string;
  lead: string;
  sections: { title: string; text: string; points?: string[]; shot: string; alt: string }[];
  faq: { q: string; a: string }[];
  related: string[]; // slugs, or '' for the homepage
  // "Alternative to X" pages: X against PartBuddy, each claim about X backed by a source below.
  compare?: { them: string; rows: [string, string, string][] };
  sources?: { label: string; url: string }[];
  footnote?: string;
};

export const features: Landing[] = [
  {
    slug: 'text-to-cad',
    title: 'Text to CAD for 3D printing · PartBuddy',
    description: 'Describe a part in words and get real, editable CAD for your 3D printer: PartBuddy asks about loads and sizes first, then builds STEP-grade geometry you can change.',
    kicker: 'Text to CAD',
    h1: 'Text to CAD that asks before it builds.',
    lead: 'Most text-to-3D tools guess a mesh. PartBuddy asks what the part is for, which sizes are fixed and how it should hold, shows a plan, and only then builds editable solid CAD step by step while you watch.',
    sections: [
      {
        title: 'Words, a sketch or a photo in. Questions out.',
        text: 'Say what you need. The assistant offers concepts based on proven designs and asks about loads, cables and the real sizes of your things, as cards with the recommended answer preselected and its reason. Nothing is built until you press Go.',
        points: ['Research with sources: data sheets, screw tables, standards', 'Draw the sizes on squared paper, or start from a photo with one known size', 'The next useful step offered as a button above the input'],
        shot: 'clarify',
        alt: 'A housing in the 3D view next to questions from the assistant with recommended options',
      },
      {
        title: 'Real CAD, not a mesh.',
        text: 'SolidCraft builds solid geometry with a full history. Every size stays a parameter, every step can be changed later or taken back, and the result exports as STEP for other CAD programs as well as 3MF and STL for printing.',
        points: ['Threads, countersinks, snap fits, inserts and nut traps on the face you pick', 'The sizes you name stay exact', 'Shape it yourself too: mirror, pattern, combine, move and turn'],
        shot: 'view',
        alt: 'A cable clip with a selected face and its name, area and actions',
      },
      {
        title: 'Point at a face, say what should change.',
        text: 'Click a face, edge or point and pin a note to it, like “this edge R2 instead of R1”. The assistant reads it, and the note follows its face through rebuilds.',
        shot: 'notes',
        alt: 'A cable clip with three numbered notes on its faces and edge, listed in the structure tree',
      },
    ],
    faq: [
      { q: 'Which AI does it use?', a: 'Your own: a Claude plan through Claude Code, a ChatGPT plan, GitHub Copilot or an API key through OpenCode, or a local model with Ollama, LM Studio or vLLM. PartBuddy adds no fees.' },
      { q: 'Can I edit the result by hand?', a: 'Yes. Change any size in the parameter table, pull a face, mirror or pattern a body, or change a step’s values later. The assistant and you work on the same model.' },
    ],
    related: ['3d-print-check', 'enclosure-for-pcb', 'tinkercad-alternative'],
  },
  {
    slug: 'enclosure-for-pcb',
    title: 'Design a 3D-printed case for a circuit board · PartBuddy',
    description: 'Import your circuit board and PartBuddy offers a printable case round it: mounting posts, openings, lid and screws, checked against your printer before you slice.',
    kicker: 'Enclosures',
    h1: 'A case that fits your board. First print.',
    lead: 'Import the circuit board as STEP and PartBuddy offers a case round it. The assistant asks how the lid should hold and where the cables go, places the openings and the screws, and checks every gap against your printer and material.',
    sections: [
      {
        title: 'Built around the real part.',
        text: 'STEP and IGES come in as editable bodies, STL, 3MF and OBJ as meshes. An imported circuit board gets a case offered round it, and the board stays in the model so every opening lines up.',
        shot: 'import',
        alt: 'A housing built around an imported circuit board',
      },
      {
        title: 'Lid, screws and inserts that go together.',
        text: 'ISO screws, nuts and heat-set inserts are built in, sized for printing. The print check finds screw holes that do not line up, a hole a screwdriver cannot reach and an assembly order the parts cannot go together in.',
        points: ['Snap fits or screws, with the fit measured on your printer', 'Exploded view along the directions the parts go together', 'An assembly sheet with a parts list'],
        shot: 'explode',
        alt: 'An enclosure, its lid and a screw pulled apart',
      },
      {
        title: 'Straight to the plate.',
        text: 'Case, lid and parts land on their print faces, nested on the bed of your printer. One click opens them in Bambu Studio or OrcaSlicer.',
        shot: 'plate',
        alt: 'An enclosure, its lid and a board laid out on a print bed with its size',
      },
    ],
    faq: [
      { q: 'Do I need a STEP file of my board?', a: 'It helps: with STEP the board comes in as an editable body. Without one, describe the board and its sizes, or draw them on squared paper.' },
      { q: 'Does it do supports?', a: 'No, on purpose. That is slicer work. PartBuddy designs the case to print without supports where it can and hands it to your slicer.' },
    ],
    related: ['3d-print-check', 'print-in-place-hinge', 'text-to-cad'],
  },
  {
    slug: 'print-in-place-hinge',
    title: 'Print-in-place hinges and sliding parts · PartBuddy',
    description: 'Ask for a lid that folds or a carriage that slides. PartBuddy builds print-in-place hinges and dovetail guides with the gap your nozzle needs and plays the motion first.',
    kicker: 'Parts that move',
    h1: 'Hinges that move before you print them.',
    lead: 'Ask for a lid that folds or a carriage that slides. PartBuddy builds a print-in-place hinge or a dovetail guide with the gap your nozzle needs, and you move it in the 3D view before anything is printed.',
    sections: [
      {
        title: 'Move it with a slider, play it, save it.',
        text: 'Turn the hinge with a slider or play the whole motion. Playing stops where two parts touch, and the motion saves as a video or a GIF.',
        shot: 'motion',
        alt: 'A shallow box whose lid stands half folded on a print-in-place hinge with five knuckles',
      },
      {
        title: 'Checked through its whole range.',
        text: 'The print check runs every joint to its limits and points at the place where two parts meet too early, so you find it on screen, not on the print bed.',
        points: ['Clearances per material, measured on your printer with three test pieces', 'Gaps between parts tighter than the push fit are flagged'],
        shot: 'motion-check',
        alt: 'The print check reporting that the lid meets the box before the hinge reaches its limit',
      },
      {
        title: 'Watch it go together.',
        text: 'The assembly plays step by step in the right order, sub-assemblies first.',
        shot: 'assembly',
        alt: 'The assembly of an enclosure halfway, with the named steps beside it',
      },
    ],
    faq: [
      { q: 'How big is the gap in a print-in-place hinge?', a: 'It follows your nozzle and material. Measure your printer once with three small test pieces, and every fit and clearance uses what you measured.' },
    ],
    related: ['3d-print-check', 'enclosure-for-pcb', 'text-to-cad'],
  },
  {
    slug: '3d-print-check',
    title: 'Check a 3D print before you slice · PartBuddy',
    description: 'PartBuddy checks every change against your printer and material: build volume, walls, overhangs, bed contact, fits, screw holes. The assistant fixes what it finds.',
    kicker: 'Print check',
    h1: 'Checked against your printer. After every change.',
    lead: 'Most failed prints were decided while designing. PartBuddy checks the part after every change against your printer and material, points at each finding on the part, and its assistant works off open findings by itself.',
    sections: [
      {
        title: 'What it checks.',
        text: 'The checks run after each build and point at the place on the part. Design hints show where a part could look cleaner or hold more.',
        points: ['Build volume, walls of at least two lines, overhangs past your material’s angle', 'At least 25 mm² on the bed', 'Gaps tighter than the push fit, screw holes that do not line up', 'A screw hole a screwdriver cannot reach', 'Holes under 2 mm and slots that print closed'],
        shot: 'printready',
        alt: 'The print check reporting that lid and case are too tight',
      },
      {
        title: 'Fits from your printer, not from a forum.',
        text: 'Pick a material from the catalog, print three small test pieces and enter what fits. Clearances, holes and overhangs then match your printer.',
        shot: 'tolerance',
        alt: 'The tolerance assistant with the fit comb, hole plate and overhang staircase rendered by SolidCraft',
      },
      {
        title: 'Green means go.',
        text: 'A green print check leads straight to the 3MF export, or opens the part in Bambu Studio or OrcaSlicer with one click. Supports and orientation stay with your slicer.',
        shot: 'plate',
        alt: 'An enclosure, its lid and a board laid out on a print bed with its size',
      },
    ],
    faq: [
      { q: 'Does the assistant fix the findings?', a: 'Yes, it works off open findings without being asked, and never by taking a feature away. A finding it cannot fix is marked as such.' },
    ],
    related: ['print-in-place-hinge', 'enclosure-for-pcb', 'fusion-alternative'],
  },
  {
    slug: 'text-on-curved-surface',
    title: 'Names and logos on round 3D-printed parts · PartBuddy',
    description: 'Write a name round a cup or a handle in any installed font, or wrap an SVG logo round it. PartBuddy places, sizes and changes it right on the part.',
    kicker: 'Text and logos',
    h1: 'A name round a cup. A logo on a lid.',
    lead: 'Text in any installed font and logos from SVG files, placed, sized and changed right on the part, on flat faces and round walls, through the form or by asking.',
    sections: [
      {
        title: 'Round walls too.',
        text: 'Write a name round a cup or a handle, or wrap an SVG logo round it. A ring in a logo keeps its hole. One text or logo per wall; logos in colours stay on flat faces.',
        shot: 'cup',
        alt: 'A pen cup with the name Anna engraved round its wall',
      },
    ],
    faq: [
      { q: 'Which fonts can I use?', a: 'Any font installed on your computer.' },
    ],
    related: ['text-to-cad', 'enclosure-for-pcb', 'tinkercad-alternative'],
  },
];

// Checked 12.12.2026 against the sources listed per page. Recheck when a product changes its plans
// (Fusion becomes "Fusion Starter" on 28.01.2027).
const asOf = 'As of December 2026, from the vendors’ own pages. Plans change; check the sources.';
const ours = {
  shots: { clarify: 'A housing in the 3D view next to questions from the assistant with recommended options', printready: 'The print check reporting that lid and case are too tight', view: 'A cable clip with a selected face and its name, area and actions' },
};

export const alternatives: Landing[] = [
  {
    slug: 'fusion-alternative',
    title: 'A free Fusion alternative for 3D printing · PartBuddy',
    description: 'Looking for a free alternative to Autodesk Fusion for printed parts? PartBuddy is open source, keeps your files local and builds CAD from a description.',
    kicker: 'Fusion alternative',
    h1: 'A free alternative to Fusion for printed parts.',
    lead: 'Autodesk Fusion is a full CAD and CAM suite, and its free personal licence is a good one. If you mostly design functional parts for your FDM printer, PartBuddy takes a different route: you describe the part, an assistant asks what matters and builds real CAD, and every change is checked against your printer.',
    compare: {
      them: 'Fusion, personal use',
      rows: [
        ['Price', 'Free for personal, non-commercial use, under US$1,000 a year', 'Free, open source (GPL-3.0)'],
        ['Documents', 'Up to 10 editable at a time', 'No limit'],
        ['Where your files live', 'In Autodesk’s cloud, with an Autodesk account', 'In your own project folder, no PartBuddy account'],
        ['AI', 'Autodesk Assistant, 10 tokens a month for actions on your design', 'An assistant on your own plan or a local model, without tokens of ours'],
        ['Printer check while designing', 'Not built in', 'After every change, with fits measured on your printer'],
        ['Simulation, CAM, drawings', 'CAM and drawings with limits', 'No, design for FDM printing only'],
      ],
    },
    sections: [
      { title: 'Describe it instead of sketching it.', text: 'Say what the part is for. The assistant asks about loads, fits and real sizes, shows a plan and builds the part step by step in SolidCraft, with a full history you can change by hand.', shot: 'clarify', alt: ours.shots.clarify },
      { title: 'Made for the printer you own.', text: 'Fits, clearances and overhangs come from your printer and material, measured with three test pieces. The print check runs after every change, and a green check goes straight to Bambu Studio, OrcaSlicer or a 3MF file.', shot: 'printready', alt: ours.shots.printready },
    ],
    faq: [
      { q: 'Can PartBuddy replace Fusion?', a: 'For functional FDM parts, often yes. For simulation, CAM, sheet metal or drawings, no: PartBuddy designs parts for printing and nothing else.' },
      { q: 'Can I take my part to other CAD programs?', a: 'Yes, export it as STEP.' },
    ],
    sources: [
      { label: 'Autodesk: Fusion for personal use', url: 'https://www.autodesk.com/products/fusion-360/personal' },
      { label: 'Autodesk: Fusion free licence changes', url: 'https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/Fusion-360-Free-License-Changes.html' },
      { label: 'Autodesk: Autodesk Assistant in Fusion', url: 'https://www.autodesk.com/products/fusion-360/blog/changes-to-autodesk-assistant-in-autodesk-fusion-beginning-october-6th/' },
    ],
    footnote: asOf,
    related: ['onshape-alternative', 'tinkercad-alternative', 'text-to-cad'],
  },
  {
    slug: 'onshape-alternative',
    title: 'An Onshape alternative with private files · PartBuddy',
    description: 'Onshape Free keeps your documents public. PartBuddy is a free, open-source CAD app for 3D printing that keeps your parts in your own folder and builds them from a description.',
    kicker: 'Onshape alternative',
    h1: 'Free CAD for printed parts, and your files stay yours.',
    lead: 'Onshape is a capable CAD system in the browser, and its free plan is generous, but documents on it are public. PartBuddy runs on your computer, keeps every project in your own folder and builds real CAD from a description, checked against your printer.',
    compare: {
      them: 'Onshape Free',
      rows: [
        ['Price', 'Free for non-commercial, open designs', 'Free, open source (GPL-3.0)'],
        ['Your documents', 'Public', 'Private, in your own project folder'],
        ['Runs', 'In the browser, with an Onshape account', 'On your computer, no PartBuddy account'],
        ['AI', 'AI Advisor answers questions about using Onshape', 'An assistant that asks about your part and builds it'],
        ['Printer check while designing', 'Not built in', 'After every change, with fits measured on your printer'],
      ],
    },
    sections: [
      { title: 'The assistant builds, you stay in control.', text: 'It asks before it builds and shows a plan. Every step lands in the history, where you change its values by hand or in words, or take it back.', shot: 'view', alt: ours.shots.view },
      { title: 'Checked against your printer.', text: 'Walls, overhangs, bed contact, fits and screw holes are checked after every change, and the assistant works off what the check finds.', shot: 'printready', alt: ours.shots.printready },
    ],
    faq: [
      { q: 'Does PartBuddy work in the browser?', a: `No. It is a desktop app for Windows, with ${LINUX_URL ? 'experimental builds for macOS and Linux (x86_64)' : 'an experimental build for macOS'}. Your parts never leave your computer unless you send them somewhere.` },
    ],
    sources: [
      { label: 'Onshape pricing', url: 'https://www.onshape.com/en/pricing' },
      { label: 'Onshape Free', url: 'https://www.onshape.com/en/products/free' },
      { label: 'Onshape AI Advisor', url: 'https://www.onshape.com/en/features/ai-advisor' },
    ],
    footnote: asOf,
    related: ['fusion-alternative', 'tinkercad-alternative', '3d-print-check'],
  },
  {
    slug: 'tinkercad-alternative',
    title: 'A Tinkercad alternative for functional prints · PartBuddy',
    description: 'Outgrown Tinkercad? PartBuddy is a free CAD app for 3D printing: describe the part, and an assistant builds real, editable CAD with screws, fits and hinges, exported as STEP.',
    kicker: 'Tinkercad alternative',
    h1: 'The next step after Tinkercad.',
    lead: 'Tinkercad is a great way to start: combine shapes and holes in the browser and print the result. When your parts need screws that fit, lids that hold and hinges that move, PartBuddy builds them for you as real CAD, and you can still shape them by hand.',
    compare: {
      them: 'Tinkercad',
      rows: [
        ['Price', 'Free', 'Free, open source (GPL-3.0)'],
        ['How you model', 'Combine shapes and holes', 'Describe it, or shape it by hand'],
        ['Export', 'STL, OBJ and glTF for printing', '3MF and STL for printing, STEP for other CAD'],
        ['Screws, inserts, fits', 'By hand', 'ISO sizes built in, fits measured on your printer'],
        ['Printer check while designing', 'Not built in', 'After every change'],
      ],
    },
    sections: [
      { title: 'Say what it should do.', text: 'A box for a board, a clip for a cable, a lid that folds: describe it in words, with a sketch or a photo. The assistant asks what matters and builds it.', shot: 'clarify', alt: ours.shots.clarify },
      { title: 'Real CAD you can change.', text: 'Every size stays a parameter and every step can be changed later. Mirror, pattern, combine and move bodies by hand when that is quicker.', shot: 'view', alt: ours.shots.view },
    ],
    faq: [
      { q: 'Is PartBuddy harder than Tinkercad?', a: 'You start with a sentence instead of shapes. The first start takes three steps: sign in with your AI plan, pick your printer from a list, describe your first part.' },
      { q: 'Is it for kids and classrooms?', a: 'Tinkercad is made for that. PartBuddy is made for makers who print functional parts, and it needs an AI plan or a local model.' },
    ],
    sources: [
      { label: 'Tinkercad', url: 'https://www.tinkercad.com/' },
      { label: 'Tinkercad: exporting for 3D printing', url: 'https://www.tinkercad.com/help-center/exporting-3d-models-for-3d-printing' },
    ],
    footnote: asOf,
    related: ['text-to-cad', 'print-in-place-hinge', 'fusion-alternative'],
  },
];

export const landings: Landing[] = [...features, ...alternatives];
export const landingBySlug = (slug: string) => landings.find((l) => l.slug === slug);
