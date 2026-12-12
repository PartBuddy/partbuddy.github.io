// "Why not just use …": PartBuddy against kinds of tools, not named products, so every cell
// stays true without tracking other products. The one exception is SolidCraft, PartBuddy's own
// engine, because "why not drive it directly" is the obvious question (Manuel 2026-11-08).
// Cells: [mark, note]. The last column is PartBuddy; its claims must match site-content.json.
type Mark = 'yes' | 'no' | 'part';
type Cell = [Mark, string?];

export const compare: { intro: string; columns: string[]; rows: { label: string; cells: Cell[] }[]; footnote: string } = {
  intro: 'There are four usual ways to get a functional printed part today. Each solves one part of the problem.',
  columns: ['Classic CAD', 'Text-to-3D generator', 'Chatbot writing CAD code', 'Chatbot connected to SolidCraft', 'PartBuddy'],
  rows: [
    {
      label: 'Exact, editable geometry (STEP)',
      cells: [['yes'], ['no', 'Mesh'], ['yes', 'As code'], ['yes', 'Same engine'], ['yes', 'With full history']],
    },
    {
      label: 'Describe the part in words',
      cells: [['no'], ['yes'], ['yes'], ['yes'], ['yes', 'Or a sketch or photo']],
    },
    {
      label: 'Asks about loads, fits and real sizes',
      cells: [['no', 'You decide alone'], ['no'], ['part', 'If you ask it to'], ['part', 'If you ask it to'], ['yes', 'Before it builds']],
    },
    {
      label: 'ISO fasteners, inserts and fits built in',
      cells: [['part', 'Libraries, by hand'], ['no'], ['part', 'If it knows them'], ['part', 'If it knows them'], ['yes', 'Sized per material']],
    },
    {
      label: 'Checked against your printer',
      cells: [['part', 'Add-ons'], ['no'], ['no'], ['no'], ['yes', 'After every change']],
    },
    {
      label: 'See and change every step in 3D',
      cells: [['yes'], ['no'], ['part', 'After each run'], ['part', 'Faces named in words'], ['yes', 'Click a face, ask in words']],
    },
    {
      label: 'Shape it by hand too',
      cells: [['yes'], ['no'], ['part', 'Edit the code'], ['yes', 'In SolidCraft’s window'], ['yes', 'Mirror, pattern, move, in the same model']],
    },
    {
      label: 'Suggests the next step, fixes what the check finds',
      cells: [['no'], ['no'], ['no'], ['no'], ['yes', 'Works off the print check']],
    },
    {
      label: 'Notes pinned to the model',
      cells: [['part', 'Comments, for people'], ['no'], ['no'], ['no'], ['yes', 'The assistant reads them']],
    },
  ],
  footnote: 'Typical for each kind of tool; single products differ.',
};

// German twin of compare: same rows and marks, German words.
export const compareDe: typeof compare = {
  intro: 'Heute gibt es vier übliche Wege zu einem funktionalen Druckteil. Jeder löst einen Teil der Aufgabe.',
  columns: ['Klassisches CAD', 'Text-zu-3D-Generator', 'Chatbot, der CAD-Code schreibt', 'Chatbot mit SolidCraft verbunden', 'PartBuddy'],
  rows: [
    { label: 'Exakte, änderbare Geometrie (STEP)', cells: [['yes'], ['no', 'Netz'], ['yes', 'Als Code'], ['yes', 'Gleiche Engine'], ['yes', 'Mit vollständigem Verlauf']] },
    { label: 'Das Teil in Worten beschreiben', cells: [['no'], ['yes'], ['yes'], ['yes'], ['yes', 'Oder mit Skizze oder Foto']] },
    { label: 'Fragt nach Lasten, Passungen und echten Maßen', cells: [['no', 'Du entscheidest allein'], ['no'], ['part', 'Wenn du darum bittest'], ['part', 'Wenn du darum bittest'], ['yes', 'Bevor er baut']] },
    { label: 'ISO-Schrauben, Einschmelzmuttern und Passungen eingebaut', cells: [['part', 'Bibliotheken, von Hand'], ['no'], ['part', 'Wenn er sie kennt'], ['part', 'Wenn er sie kennt'], ['yes', 'Je Material bemessen']] },
    { label: 'Gegen deinen Drucker geprüft', cells: [['part', 'Erweiterungen'], ['no'], ['no'], ['no'], ['yes', 'Nach jeder Änderung']] },
    { label: 'Jeden Schritt in 3D sehen und ändern', cells: [['yes'], ['no'], ['part', 'Nach jedem Lauf'], ['part', 'Flächen in Worten benannt'], ['yes', 'Fläche anklicken, in Worten fragen']] },
    { label: 'Auch von Hand gestalten', cells: [['yes'], ['no'], ['part', 'Den Code ändern'], ['yes', 'Im SolidCraft-Fenster'], ['yes', 'Spiegeln, Muster, Verschieben im selben Modell']] },
    { label: 'Schlägt den nächsten Schritt vor, behebt, was die Prüfung findet', cells: [['no'], ['no'], ['no'], ['no'], ['yes', 'Arbeitet die Druckprüfung ab']] },
    { label: 'Notizen am Modell', cells: [['part', 'Kommentare, für Menschen'], ['no'], ['no'], ['no'], ['yes', 'Der Assistent liest sie']] },
  ],
  footnote: 'Typisch für die jeweilige Art von Werkzeug; einzelne Produkte unterscheiden sich.',
};
