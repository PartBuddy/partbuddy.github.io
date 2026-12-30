import type { Landing } from './landing';
import { LINUX_URL } from '../config';

// Deutsche Texte je Slug; slug, shot, related und sources bleiben wie in landing.ts.
export type LandingText = Omit<Landing, 'slug' | 'related' | 'sources' | 'sections'> & { sections: { title: string; text: string; points?: string[]; alt: string }[] };

const asOf = 'Stand Dezember 2026, von den eigenen Seiten der Anbieter. Tarife ändern sich; prüfe die Quellen.';
const alt = {
  clarify: 'Ein Gehäuse in der 3D-Ansicht neben Fragen des Assistenten mit empfohlenen Optionen',
  printready: 'Die Druckprüfung meldet, dass Deckel und Gehäuse zu eng sitzen',
  view: 'Ein Kabelclip mit gewählter Fläche, ihrem Namen, ihrer Größe und den Aktionen',
};

export const landingDe: Record<string, LandingText> = {
  'text-to-cad': {
    title: 'Text zu CAD für den 3D-Druck · PartBuddy',
    description: 'Beschreibe ein Teil in Worten und bekomme echtes, änderbares CAD für deinen 3D-Drucker: PartBuddy fragt erst nach Lasten und Maßen, dann baut es STEP-taugliche Geometrie.',
    kicker: 'Text zu CAD',
    h1: 'Text zu CAD, das fragt, bevor es baut.',
    lead: 'Die meisten Text-zu-3D-Werkzeuge raten ein Netz. PartBuddy fragt, wofür das Teil ist, welche Maße feststehen und wie es halten soll, zeigt einen Plan und baut dann Schritt für Schritt änderbares Volumen-CAD, während du zusiehst.',
    sections: [
      {
        title: 'Worte, Skizze oder Foto rein. Fragen raus.',
        text: 'Sag, was du brauchst. Der Assistent bietet Konzepte nach bewährten Konstruktionen an und fragt nach Lasten, Kabeln und den echten Maßen deiner Sachen, als Karten mit vorgewählter Empfehlung und ihrer Begründung. Gebaut wird erst, wenn du auf „Los“ drückst.',
        points: ['Recherche mit Quellen: Datenblätter, Schraubentabellen, Normen', 'Zeichne die Maße auf Karopapier oder starte mit einem Foto und einem bekannten Maß', 'Der nächste sinnvolle Schritt als Knopf über dem Eingabefeld'],
        alt: 'Ein Gehäuse in der 3D-Ansicht neben Fragen des Assistenten mit empfohlenen Optionen',
      },
      {
        title: 'Echtes CAD, kein Netz.',
        text: 'SolidCraft baut Volumengeometrie mit vollständiger Zeitleiste. Jedes Maß bleibt ein Parameter, jeder Schritt lässt sich später ändern oder zurücknehmen, und das Ergebnis exportierst du als STEP für andere CAD-Programme sowie als 3MF und STL zum Drucken.',
        points: ['Gewinde, Senkungen, Schnapphaken, Einsätze und Mutternaufnahmen auf der gewählten Fläche', 'Die Maße, die du nennst, bleiben exakt', 'Forme auch selbst: spiegeln, Muster, vereinen, verschieben und drehen'],
        alt: 'Ein Kabelclip mit gewählter Fläche, ihrem Namen, ihrer Größe und den Aktionen',
      },
      {
        title: 'Auf eine Fläche zeigen, sagen, was sich ändern soll.',
        text: 'Klicke eine Fläche, Kante oder Ecke an und hefte eine Notiz daran, etwa „diese Kante R2 statt R1“. Der Assistent liest sie, und die Notiz wandert beim Neuaufbau mit ihrer Fläche mit.',
        alt: 'Ein Kabelclip mit drei nummerierten Notizen an Flächen und Kante, aufgelistet in der Strukturansicht',
      },
    ],
    faq: [
      { q: 'Welche KI nutzt es?', a: 'Deine eigene: ein Claude-Abo über Claude Code, ein ChatGPT-Abo, GitHub Copilot oder ein API-Schlüssel über OpenCode oder ein lokales Modell mit Ollama, LM Studio oder vLLM. PartBuddy verlangt keine Gebühren.' },
      { q: 'Kann ich das Ergebnis von Hand ändern?', a: 'Ja. Ändere jedes Maß in der Parametertabelle, ziehe eine Fläche, spiegle oder vervielfache einen Körper oder ändere die Werte eines Schritts später. Der Assistent und du arbeitet ihr am selben Teil.' },
    ],
  },
  'enclosure-for-pcb': {
    title: 'Gehäuse für Platinen zum 3D-Drucken · PartBuddy',
    description: 'Importiere deine Platine und PartBuddy bietet ein druckbares Gehäuse darum an: Befestigungsdome, Öffnungen, Deckel und Schrauben, vor dem Slicen gegen deinen Drucker geprüft.',
    kicker: 'Gehäuse',
    h1: 'Ein Gehäuse, das zu deiner Platine passt. Gleich im ersten Druck.',
    lead: 'Importiere die Platine als STEP und PartBuddy bietet ein Gehäuse darum an. Der Assistent fragt, wie der Deckel halten soll und wohin die Kabel gehen, setzt Öffnungen und Schrauben und prüft jeden Spalt gegen deinen Drucker und dein Material.',
    sections: [
      {
        title: 'Gebaut um das echte Teil.',
        text: 'STEP und IGES kommen als änderbare Körper herein, STL, 3MF und OBJ als Netze. Zu einer importierten Platine wird ein Gehäuse darum angeboten, und die Platine bleibt im Teil, damit jede Öffnung passt.',
        alt: 'Ein Gehäuse um eine importierte Platine',
      },
      {
        title: 'Deckel, Schrauben und Einsätze, die zusammenpassen.',
        text: 'ISO-Schrauben, Muttern und Gewindeeinsätze sind eingebaut, für den Druck bemessen. Die Druckprüfung findet Schraubenlöcher, die nicht fluchten, ein Loch, an das kein Schraubendreher kommt, und eine Montagereihenfolge, in der sich die Teile nicht zusammenfügen lassen.',
        points: ['Schnapphaken oder Schrauben, mit auf deinem Drucker gemessenem Sitz', 'Explosionsansicht entlang der Richtungen, in denen die Teile zusammengehören', 'Ein Montageblatt mit Stückliste'],
        alt: 'Ein Gehäuse, sein Deckel und eine Schraube auseinandergezogen',
      },
      {
        title: 'Direkt auf die Platte.',
        text: 'Gehäuse, Deckel und Teile liegen auf ihren Druckflächen, geschachtelt auf dem Druckbett deines Druckers. Ein Klick öffnet sie in Bambu Studio oder OrcaSlicer.',
        alt: 'Ein Gehäuse, sein Deckel und eine Platine auf einem Druckbett angeordnet, mit seiner Größe',
      },
    ],
    faq: [
      { q: 'Brauche ich eine STEP-Datei meiner Platine?', a: 'Sie hilft: Mit STEP kommt die Platine als änderbarer Körper herein. Ohne sie beschreibst du die Platine und ihre Maße oder zeichnest sie auf Karopapier.' },
      { q: 'Macht es Stützen?', a: 'Nein, mit Absicht. Das ist Slicer-Arbeit. PartBuddy konstruiert das Gehäuse, wo es geht, so, dass es ohne Stützen druckt, und übergibt es an deinen Slicer.' },
    ],
  },
  'print-in-place-hinge': {
    title: 'Print-in-place-Scharniere und Schiebeteile · PartBuddy',
    description: 'Bestell einen Deckel, der klappt, oder einen Schlitten, der gleitet. PartBuddy baut Print-in-place-Scharniere und Schwalbenschwanzführungen mit dem Spalt, den deine Düse braucht.',
    kicker: 'Bewegliche Teile',
    h1: 'Scharniere, die sich bewegen, bevor du sie druckst.',
    lead: 'Bestell einen Deckel, der klappt, oder einen Schlitten, der gleitet. PartBuddy baut ein Print-in-place-Scharnier oder eine Schwalbenschwanzführung mit dem Spalt, den deine Düse braucht, und du bewegst es in der 3D-Ansicht, bevor etwas gedruckt wird.',
    sections: [
      {
        title: 'Mit dem Schieber bewegen, abspielen, speichern.',
        text: 'Dreh das Scharnier mit einem Schieber oder spiel die ganze Bewegung ab. Das Abspielen stoppt, wo sich zwei Teile berühren, und die Bewegung lässt sich als Video oder GIF speichern.',
        alt: 'Eine flache Box, deren Deckel halb geklappt auf einem Print-in-place-Scharnier mit fünf Gliedern steht',
      },
      {
        title: 'Über den ganzen Bereich geprüft.',
        text: 'Die Druckprüfung fährt jedes Gelenk bis an seine Grenzen und zeigt die Stelle, an der sich zwei Teile zu früh treffen, damit du sie am Bildschirm findest und nicht auf dem Druckbett.',
        points: ['Spiele je Material, mit drei Testteilen auf deinem Drucker gemessen', 'Spalte zwischen Teilen, die enger sind als die Presspassung, werden gemeldet'],
        alt: 'Die Druckprüfung meldet, dass der Deckel auf die Box trifft, bevor das Scharnier seine Grenze erreicht',
      },
      {
        title: 'Zusehen, wie es zusammengeht.',
        text: 'Die Montage läuft Schritt für Schritt in der richtigen Reihenfolge ab, Baugruppen zuerst.',
        alt: 'Die Montage eines Gehäuses zur Hälfte, daneben die benannten Schritte',
      },
    ],
    faq: [
      { q: 'Wie groß ist der Spalt bei einem Print-in-place-Scharnier?', a: 'Er richtet sich nach deiner Düse und deinem Material. Miss deinen Drucker einmal mit drei kleinen Testteilen, und jede Passung und jedes Spiel nutzt, was du gemessen hast.' },
    ],
  },
  '3d-print-check': {
    title: '3D-Druck prüfen, bevor du slicst · PartBuddy',
    description: 'PartBuddy prüft jede Änderung gegen deinen Drucker und dein Material: Bauraum, Wände, Überhänge, Bettkontakt, Passungen, Schraubenlöcher. Der Assistent behebt, was er findet.',
    kicker: 'Druckprüfung',
    h1: 'Gegen deinen Drucker geprüft. Nach jeder Änderung.',
    lead: 'Die meisten missglückten Drucke wurden beim Konstruieren entschieden. PartBuddy prüft das Teil nach jeder Änderung gegen deinen Drucker und dein Material, zeigt jeden Befund am Teil, und sein Assistent arbeitet offene Befunde von selbst ab.',
    sections: [
      {
        title: 'Was geprüft wird.',
        text: 'Die Prüfungen laufen nach jedem Aufbau und zeigen auf die Stelle am Teil. Konstruktionshinweise zeigen, wo ein Teil sauberer aussehen oder mehr halten könnte.',
        points: ['Bauraum, Wände von mindestens zwei Linien, Überhänge über dem Winkel deines Materials', 'Mindestens 25 mm² auf dem Bett', 'Spalte enger als die Presspassung, Schraubenlöcher, die nicht fluchten', 'Ein Schraubenloch, an das kein Schraubendreher kommt', 'Löcher unter 2 mm und Schlitze, die zudrucken'],
        alt: 'Die Druckprüfung meldet, dass Deckel und Gehäuse zu eng sitzen',
      },
      {
        title: 'Passungen von deinem Drucker, nicht aus einem Forum.',
        text: 'Wähle ein Material aus dem Katalog, drucke drei kleine Testteile und trag ein, was passt. Spiele, Löcher und Überhänge stimmen dann mit deinem Drucker überein.',
        alt: 'Der Toleranzassistent mit Passungskamm, Lochplatte und Überhangtreppe, von SolidCraft gerendert',
      },
      {
        title: 'Grün heißt los.',
        text: 'Eine grüne Druckprüfung führt direkt zum 3MF-Export oder öffnet das Teil mit einem Klick in Bambu Studio oder OrcaSlicer. Stützen und Ausrichtung bleiben bei deinem Slicer.',
        alt: 'Ein Gehäuse, sein Deckel und eine Platine auf einem Druckbett angeordnet, mit seiner Größe',
      },
    ],
    faq: [
      { q: 'Behebt der Assistent die Befunde?', a: 'Ja, er arbeitet offene Befunde ab, ohne dass du fragst, und nie, indem er ein Merkmal wegnimmt. Einen Befund, den er nicht beheben kann, markiert er als solchen.' },
    ],
  },
  'text-on-curved-surface': {
    title: 'Namen und Logos auf runden 3D-Druck-Teilen · PartBuddy',
    description: 'Schreib einen Namen um eine Tasse oder einen Griff in jeder installierten Schrift oder wickle ein SVG-Logo darum. PartBuddy setzt, bemisst und ändert es direkt am Teil.',
    kicker: 'Text und Logos',
    h1: 'Ein Name um eine Tasse. Ein Logo auf einem Deckel.',
    lead: 'Text in jeder installierten Schrift und Logos aus SVG-Dateien, direkt am Teil gesetzt, bemessen und geändert, auf ebenen Flächen und runden Wänden, per Formular oder durch Bitten.',
    sections: [
      {
        title: 'Auch runde Wände.',
        text: 'Schreib einen Namen um eine Tasse oder einen Griff oder wickle ein SVG-Logo darum. Ein Ring in einem Logo behält sein Loch. Ein Text oder Logo je Wand; Logos in Farbe bleiben auf ebenen Flächen.',
        alt: 'Ein Stiftebecher mit dem um die Wand gravierten Namen Anna',
      },
    ],
    faq: [
      { q: 'Welche Schriften kann ich nutzen?', a: 'Jede Schrift, die auf deinem Computer installiert ist.' },
    ],
  },
  'fusion-alternative': {
    title: 'Kostenlose Fusion-Alternative für den 3D-Druck · PartBuddy',
    description: 'Du suchst eine kostenlose Alternative zu Autodesk Fusion für gedruckte Teile? PartBuddy ist Open Source, hält deine Dateien lokal und baut CAD aus einer Beschreibung.',
    kicker: 'Fusion-Alternative',
    h1: 'Eine kostenlose Alternative zu Fusion für gedruckte Teile.',
    lead: 'Autodesk Fusion ist eine vollständige CAD- und CAM-Suite, und seine kostenlose Privatlizenz ist eine gute. Wenn du vor allem Funktionsteile für deinen FDM-Drucker konstruierst, geht PartBuddy einen anderen Weg: Du beschreibst das Teil, ein Assistent fragt, worauf es ankommt, und baut echtes CAD, und jede Änderung wird gegen deinen Drucker geprüft.',
    compare: {
      them: 'Fusion, private Nutzung',
      rows: [
        ['Preis', 'Kostenlos für private, nichtkommerzielle Nutzung, unter 1.000 US-Dollar im Jahr', 'Kostenlos, Open Source (GPL-3.0)'],
        ['Dokumente', 'Bis zu 10 gleichzeitig bearbeitbar', 'Keine Grenze'],
        ['Wo deine Dateien liegen', 'In der Autodesk-Cloud, mit einem Autodesk-Konto', 'In deinem eigenen Projektordner, kein PartBuddy-Konto'],
        ['KI', 'Autodesk Assistant, 10 Token im Monat für Aktionen an deinem Entwurf', 'Ein Assistent mit deinem eigenen Abo oder einem lokalen Modell, ohne Token von uns'],
        ['Druckprüfung beim Konstruieren', 'Nicht eingebaut', 'Nach jeder Änderung, mit auf deinem Drucker gemessenen Passungen'],
        ['Simulation, CAM, Zeichnungen', 'CAM und Zeichnungen mit Einschränkungen', 'Nein, nur Konstruktion für den FDM-Druck'],
      ],
    },
    sections: [
      { title: 'Beschreiben statt skizzieren.', text: 'Sag, wofür das Teil ist. Der Assistent fragt nach Lasten, Passungen und echten Maßen, zeigt einen Plan und baut das Teil Schritt für Schritt in SolidCraft, mit einer vollständigen Zeitleiste, die du von Hand ändern kannst.', alt: alt.clarify },
      { title: 'Gemacht für den Drucker, den du hast.', text: 'Passungen, Spiele und Überhänge kommen von deinem Drucker und deinem Material, mit drei Testteilen gemessen. Die Druckprüfung läuft nach jeder Änderung, und ein grünes Ergebnis geht direkt an Bambu Studio, OrcaSlicer oder eine 3MF-Datei.', alt: alt.printready },
    ],
    faq: [
      { q: 'Kann PartBuddy Fusion ersetzen?', a: 'Für funktionale FDM-Teile oft ja. Für Simulation, CAM, Blechteile oder Zeichnungen nein: PartBuddy konstruiert Teile für den Druck und sonst nichts.' },
      { q: 'Kann ich mein Teil in andere CAD-Programme mitnehmen?', a: 'Ja, exportiere es als STEP.' },
    ],
    footnote: asOf,
  },
  'onshape-alternative': {
    title: 'Onshape-Alternative mit privaten Dateien · PartBuddy',
    description: 'Onshape Free macht deine Dokumente öffentlich. PartBuddy ist eine kostenlose Open-Source-CAD-App für den 3D-Druck, die deine Teile im eigenen Ordner hält und sie aus einer Beschreibung baut.',
    kicker: 'Onshape-Alternative',
    h1: 'Kostenloses CAD für gedruckte Teile, und deine Dateien bleiben deine.',
    lead: 'Onshape ist ein leistungsfähiges CAD-System im Browser, und sein kostenloser Tarif ist großzügig, aber Dokumente darin sind öffentlich. PartBuddy läuft auf deinem Computer, hält jedes Projekt in deinem eigenen Ordner und baut echtes CAD aus einer Beschreibung, gegen deinen Drucker geprüft.',
    compare: {
      them: 'Onshape Free',
      rows: [
        ['Preis', 'Kostenlos für nichtkommerzielle, offene Entwürfe', 'Kostenlos, Open Source (GPL-3.0)'],
        ['Deine Dokumente', 'Öffentlich', 'Privat, in deinem eigenen Projektordner'],
        ['Läuft', 'Im Browser, mit einem Onshape-Konto', 'Auf deinem Computer, kein PartBuddy-Konto'],
        ['KI', 'AI Advisor beantwortet Fragen zur Nutzung von Onshape', 'Ein Assistent, der nach deinem Teil fragt und es baut'],
        ['Druckprüfung beim Konstruieren', 'Nicht eingebaut', 'Nach jeder Änderung, mit auf deinem Drucker gemessenen Passungen'],
      ],
    },
    sections: [
      { title: 'Der Assistent baut, du behältst die Kontrolle.', text: 'Er fragt, bevor er baut, und zeigt einen Plan. Jeder Schritt landet in der Zeitleiste, wo du seine Werte von Hand oder in Worten änderst oder ihn zurücknimmst.', alt: alt.view },
      { title: 'Gegen deinen Drucker geprüft.', text: 'Wände, Überhänge, Bettkontakt, Passungen und Schraubenlöcher werden nach jeder Änderung geprüft, und der Assistent arbeitet ab, was die Prüfung findet.', alt: alt.printready },
    ],
    faq: [
      { q: 'Läuft PartBuddy im Browser?', a: `Nein. Es ist eine Desktop-App für Windows, mit ${LINUX_URL ? 'experimentellen Builds für macOS und Linux (x86_64)' : 'einem experimentellen Build für macOS'}. Deine Teile verlassen deinen Computer nie, außer du schickst sie irgendwohin.` },
    ],
    footnote: asOf,
  },
  'tinkercad-alternative': {
    title: 'Tinkercad-Alternative für Funktionsteile · PartBuddy',
    description: 'Tinkercad entwachsen? PartBuddy ist eine kostenlose CAD-App für den 3D-Druck: Beschreibe das Teil, und ein Assistent baut echtes, änderbares CAD mit Schrauben, Passungen und Scharnieren, exportiert als STEP.',
    kicker: 'Tinkercad-Alternative',
    h1: 'Der nächste Schritt nach Tinkercad.',
    lead: 'Tinkercad ist ein toller Einstieg: Formen und Löcher im Browser kombinieren und das Ergebnis drucken. Wenn deine Teile Schrauben brauchen, die passen, Deckel, die halten, und Scharniere, die sich bewegen, baut PartBuddy sie dir als echtes CAD, und du kannst sie trotzdem von Hand formen.',
    compare: {
      them: 'Tinkercad',
      rows: [
        ['Preis', 'Kostenlos', 'Kostenlos, Open Source (GPL-3.0)'],
        ['Wie du modellierst', 'Formen und Löcher kombinieren', 'Beschreiben oder von Hand formen'],
        ['Export', 'STL, OBJ und glTF zum Drucken', '3MF und STL zum Drucken, STEP für anderes CAD'],
        ['Schrauben, Einsätze, Passungen', 'Von Hand', 'ISO-Größen eingebaut, Passungen auf deinem Drucker gemessen'],
        ['Druckprüfung beim Konstruieren', 'Nicht eingebaut', 'Nach jeder Änderung'],
      ],
    },
    sections: [
      { title: 'Sag, was es tun soll.', text: 'Eine Box für eine Platine, ein Clip für ein Kabel, ein Deckel, der klappt: Beschreibe es in Worten, mit einer Skizze oder einem Foto. Der Assistent fragt, worauf es ankommt, und baut es.', alt: alt.clarify },
      { title: 'Echtes CAD, das du ändern kannst.', text: 'Jedes Maß bleibt ein Parameter, und jeder Schritt lässt sich später ändern. Spiegle, vervielfache, vereine und verschiebe Körper von Hand, wenn das schneller geht.', alt: alt.view },
    ],
    faq: [
      { q: 'Ist PartBuddy schwerer als Tinkercad?', a: 'Du startest mit einem Satz statt mit Formen. Der erste Start braucht drei Schritte: mit deinem KI-Abo anmelden, deinen Drucker aus einer Liste wählen, dein erstes Teil beschreiben.' },
      { q: 'Ist es für Kinder und Klassenzimmer?', a: 'Dafür ist Tinkercad gemacht. PartBuddy ist für Maker gemacht, die Funktionsteile drucken, und braucht ein KI-Abo oder ein lokales Modell.' },
    ],
    footnote: asOf,
  },
};

// A landing page in one language: the German texts laid over the English entry (slug, shots,
// related pages and sources stay). A slug without German texts falls back to English.
import { landingBySlug } from './landing';
export const landingIn = (slug: string, lang: 'en' | 'de'): Landing | undefined => {
  const en = landingBySlug(slug);
  const de = lang === 'de' ? landingDe[slug] : undefined;
  if (!en || !de) return en;
  return { ...en, ...de, sections: en.sections.map((s, i) => ({ ...s, ...de.sections[i] })) };
};

// Every landing page in both languages: the build stops when a German entry is missing or does not
// match the English one in sections, points, FAQ or comparison rows.
import { landings } from './landing';
for (const en of landings) {
  const de = landingDe[en.slug];
  const same = (a?: unknown[], b?: unknown[]) => (a?.length ?? 0) === (b?.length ?? 0);
  if (!de) throw new Error(`landing.de.ts: no German text for "${en.slug}"`);
  if (!same(en.sections, de.sections) || !same(en.faq, de.faq) || !same(en.compare?.rows, de.compare?.rows) || en.sections.some((s, i) => !same(s.points, de.sections[i].points)))
    throw new Error(`landing.de.ts: the German "${en.slug}" does not match the English one`);
}
