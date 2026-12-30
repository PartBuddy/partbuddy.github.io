// Crop of each app screenshot, in CSS pixels of the 1440 × 900 window the shots are taken in
// (`pnpm site:shots` in the app repository renders them at 2x). [left, top, width, height].
// A dark variant (<name>-dark) uses the crop of <name>. Shots without an entry are used whole.
// { from, rect } cuts a second view out of another shot.
// Layout at 1440 × 900: title bar 0–40, left panel 0–235, 3D view 240–1020, chat 1020–1440.
type Rect = [number, number, number, number];
export const crops: Record<string, Rect | { from: string; rect: Rect }> = {
  // The whole conversation: the request, answered questions, a research step and its result.
  conversation: { from: 'research', rect: [340, 40, 1100, 680] },
  sketch: [270, 96, 900, 796],
  'sketch-chat': [1020, 40, 420, 600],
  photo: [1020, 40, 420, 420],
  // Release 0.2.1: a second message waiting below the working assistant.
  queue: [1020, 305, 420, 220],
  research: [560, 300, 880, 420],
  // Homepage chapters: Ask (part and question cards), Build (parameters, clip, face actions),
  // Check (finding card, part, warning in the status bar), Print (parts nested on the bed).
  clarify: [480, 40, 960, 640],
  params: [0, 40, 900, 620],
  view: [0, 40, 1020, 830],
  blocks: [240, 280, 780, 580],
  templates: [130, 90, 1180, 260],
  printready: [0, 150, 1020, 750],
  explode: [240, 40, 780, 600],
  plate: [240, 230, 780, 610],
  assembly: [240, 40, 780, 800],
  section: [240, 40, 780, 640],
  start: [130, 50, 1180, 590],
  versions: [380, 80, 680, 380],
  import: [0, 40, 1020, 760],
  export: [160, 0, 860, 540],
  model: [1000, 180, 440, 700],
  // Release 0.3.0: the "Moving parts" slider with the lid folded, and the check listing the hinge.
  motion: [160, 50, 860, 830],
  'motion-check': [160, 420, 640, 470],
  // Release 0.3.14: the pen cup with "Anna" engraved round its wall.
  cup: [240, 105, 780, 610],
  // The clip with its three numbered notes (face, edge, plate).
  notes: [330, 320, 600, 440],
  // Release 0.3.19, prepared from the window layout above before the pictures existed: check each
  // rect against its first picture. svg-editor has no entry (a dialog), so it is used whole.
  // The scans: panel and 3D view, without the chat. The deviation picture leads the homepage at full
  // width, so it is flatter and fits a laptop screen.
  'scan-deviation': [0, 40, 1020, 640],
  'scan-pocket': [0, 40, 1020, 830],
  'scan-restore': [0, 40, 1020, 830],
  // The context menu of two faces, and a pocket repeated on a plate: the 3D view.
  'fit-test': [240, 40, 780, 640],
  repeat: [240, 40, 780, 640],
  // The assistant's question with its fields: the chat.
  'measure-sheet': [1020, 40, 420, 600],
};
