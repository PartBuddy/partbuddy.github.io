// Crop of each app screenshot, in CSS pixels of the 1440 × 900 window the shots are taken in
// (`pnpm site:shots` in the app repository renders them at 2x). [left, top, width, height].
// A dark variant (<name>-dark) uses the crop of <name>. Shots without an entry are used whole.
// { from, rect } cuts a second view out of another shot.
// Layout at 1440 × 900: title bar 0–40, left panel 0–320, 3D view 320–1040, chat 1040–1440.
type Rect = [number, number, number, number];
export const crops: Record<string, Rect | { from: string; rect: Rect }> = {
  // The whole conversation: the request, answered questions, a research step and its result.
  conversation: { from: 'research', rect: [320, 40, 1120, 690] },
  sketch: [280, 112, 880, 731],
  'sketch-chat': [1040, 102, 400, 578],
  // Ends right below the question card, like measure-sheet.
  photo: [1040, 90, 400, 481],
  // Release 0.2.1: a second message waiting below the working assistant.
  queue: [1041, 490, 399, 150],
  research: [320, 270, 1120, 445],
  // Homepage chapters: Ask (part and question cards), Build (parameters, clip, face actions),
  // Check (finding card, part), Print (parts nested on the bed).
  clarify: [320, 40, 1120, 690],
  params: [0, 40, 1040, 690],
  view: [0, 40, 1040, 830],
  blocks: [320, 281, 720, 585],
  templates: [24, 470, 1392, 254],
  printready: [0, 40, 1040, 836],
  explode: [320, 357, 720, 281],
  plate: [320, 290, 720, 586],
  assembly: [320, 40, 720, 836],
  section: [320, 40, 720, 700],
  start: [12, 50, 1416, 780],
  versions: [280, 108, 716, 595],
  import: [0, 200, 1040, 540],
  export: [338, 38, 702, 690],
  model: [840, 34, 418, 688],
  // Release 0.3.0: the lid half folded, from below the title bar so the tabs and the view cube stay whole,
  // and the check listing the hinge.
  motion: [0, 40, 1440, 698],
  'motion-check': [266, 40, 774, 546],
  // Release 0.3.14: the pen cup with "Anna" engraved round its wall.
  cup: [320, 40, 720, 728],
  // The clip with its three numbered notes (face, edge, plate).
  notes: [330, 320, 600, 440],
  // Release 0.3.19. The scans: the 3D view, without the chat. The deviation picture leads the
  // homepage at full width, so it is flatter and fits a laptop screen.
  'scan-deviation': [320, 280, 720, 364],
  'scan-pocket': [320, 280, 720, 390],
  'scan-restore': [330, 316, 706, 434],
  // The context menu of two faces, and a pocket repeated on a plate: the 3D view.
  'fit-test': [328, 272, 676, 499],
  repeat: [320, 268, 720, 600],
  // The assistant's question with its fields: the chat.
  'measure-sheet': [1040, 82, 400, 488],
  // The SVG editor: the dialog down to the end of the drawing, without its buttons.
  'svg-editor': [201, 69, 1038, 660],
};
