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
  photo: [1040, 90, 400, 530],
  // Release 0.2.1: a second message waiting below the working assistant.
  queue: [1040, 506, 400, 232],
  research: [320, 270, 1120, 445],
  // Homepage chapters: Ask (part and question cards), Build (parameters, clip, face actions),
  // Check (finding card, part), Print (parts nested on the bed).
  clarify: [320, 40, 1120, 690],
  params: [0, 40, 1040, 690],
  view: [0, 40, 1040, 830],
  blocks: [320, 281, 720, 585],
  templates: [24, 470, 1392, 254],
  printready: [0, 40, 1040, 725],
  explode: [0, 284, 1040, 406],
  plate: [320, 270, 720, 606],
  assembly: [320, 40, 720, 836],
  section: [320, 40, 720, 700],
  start: [12, 50, 1416, 780],
  versions: [280, 108, 640, 533],
  import: [0, 40, 1040, 796],
  export: [345, 0, 695, 540],
  model: [838, 35, 422, 692],
  // Release 0.3.0: the lid half folded, and the check listing the hinge.
  motion: [0, 268, 1440, 562],
  'motion-check': [256, 40, 590, 550],
  // Release 0.3.14: the pen cup with "Anna" engraved round its wall.
  cup: [320, 93, 720, 677],
  // The clip with its three numbered notes (face, edge, plate).
  notes: [330, 320, 600, 440],
  // Release 0.3.19. The scans: panel and 3D view, without the chat. The deviation picture leads the
  // homepage at full width, so it is flatter and fits a laptop screen.
  'scan-deviation': [0, 40, 1040, 648],
  'scan-pocket': [320, 336, 720, 470],
  'scan-restore': [330, 313, 706, 490],
  // The context menu of two faces, and a pocket repeated on a plate: the 3D view.
  'fit-test': [328, 286, 712, 570],
  repeat: [320, 268, 720, 600],
  // The assistant's question with its fields: the chat.
  'measure-sheet': [1040, 82, 400, 558],
  // The SVG editor: the dialog.
  'svg-editor': [200, 68, 1042, 764],
};
