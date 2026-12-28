export default {
  lang: 'de',
  base: '/',
  other: { lang: 'en', label: 'English' },
  ui: {
    skip: 'Zum Inhalt',
    nav: 'Hauptnavigation',
    footer: 'Fußzeile',
    contact: 'Kontakt und Rechtliches',
    home: 'Opesora Startseite',
    download: 'Herunterladen',
    pending: 'Der öffentliche Download ist in Vorbereitung.',
    tagline: 'Kostenlose Software, die bei Ihnen läuft.',
    shots: 'Die Bilder zeigen echte Programmansichten mit erfundenen Beispieldaten.',
  },
  names: { press: 'Press', lite: 'Desktop Lite' },
  legal: {
    privacy: { path: 'datenschutz/', name: 'Datenschutz', title: 'Datenschutz | Opesora', description: 'Welche Daten Opesora Desktop Lite und opesora.com verarbeiten, wozu und wie lange.' },
    imprint: { path: 'impressum/', name: 'Impressum', title: 'Impressum | Opesora', description: 'Anbieter von opesora.com und Kontakt.' },
  },

  home: {
    title: 'Opesora | Kostenlose Software, die bei Ihnen läuft',
    description: 'Opesora Press veröffentlicht Ihre Website. Opesora Desktop Lite erledigt Angebote, Rechnungen und Buchhaltung kleiner Betriebe. Beide sind kostenlos und laufen auf Ihrem eigenen Rechner.',
    h1: 'Kostenlose Software, die bei Ihnen läuft.',
    lead: 'Opesora entwickelt zwei Programme. Eines veröffentlicht Ihre Website, das andere kümmert sich um den Papierkram eines kleinen Betriebs. Sie betreiben beide selbst, und die Daten bleiben bei Ihnen.',
    press: {
      h: 'Opesora Press',
      p: 'Ein komplettes Website-System in einem einzigen Programm: öffentliche Seite, Editor und API.',
      cta: 'Opesora Press ansehen',
      alt: 'Der Editor von Press mit einem Essay: links die Gliederung, in der Mitte die Seite im echten Design',
    },
    lite: {
      h: 'Opesora Desktop Lite',
      p: 'Angebote, Rechnungen, Projekte und Buchhaltung für kleine Betriebe, offline auf dem Windows-PC.',
      cta: 'Desktop Lite ansehen',
      alt: 'Startseite von Desktop Lite mit Kontostand, überfälligen Rechnungen und Gewinn eines Beispielbetriebs',
    },
    commonTitle: 'Was beide gemeinsam haben',
    common: [
      ['Sie kosten nichts', 'Press ist Open Source unter der Apache-2.0-Lizenz. Desktop Lite ist Freeware.'],
      ['Kein Konto bei uns', 'Sie installieren das Programm und starten es. Eine Registrierung bei Opesora gibt es nicht.'],
      ['Ihre Daten bleiben bei Ihnen', 'Press speichert eine Website in einer Datenbank auf Ihrem Server. Desktop Lite führt jeden Betrieb in einer eigenen Datenbank auf Ihrem PC. Beide können sichern und exportieren.'],
      ['Über KI entscheiden Sie', 'Press und Desktop Lite arbeiten ohne KI. Wenn Sie einen Assistenten nutzen möchten, verbinden Sie ihn selbst und begrenzen, was er darf.'],
    ],
    statusTitle: 'Der aktuelle Stand',
    statusLead: 'Beide haben Version 1.0 noch nicht erreicht. Das können Sie heute erwarten.',
    statusCols: ['', 'Press', 'Desktop Lite'],
    status: [
      ['Version', '0.9, Version 0.10 in Entwicklung', 'Pilot 0.1.16'],
      ['Geeignet für', 'Blogs und Firmenseiten', 'Ausprobieren mit Testdaten'],
      ['Läuft auf', 'Windows, Linux und macOS', 'Windows, 64 Bit'],
      ['Programmsprachen', 'Englisch, Ukrainisch', 'Deutsch, Englisch, Ukrainisch'],
      ['Lizenz', 'Open Source, Apache 2.0', 'Freeware'],
    ],
  },

  press: {
    title: 'Opesora Press | Ihre ganze Website in einem Programm',
    description: 'Ein kostenloses Open-Source-CMS für Blogs und Firmenseiten. Öffentliche Seite, Editor und API stecken in einem Programm. Mit Import aus WordPress.',
    h1: 'Ihre ganze Website in einem Programm.',
    lead: 'Opesora Press ist ein kostenloses Redaktionssystem für Blogs und Firmenseiten. Öffentliche Seite, Editor und API sind eine einzige Datei. Einen eigenen Datenbankserver brauchen Sie nicht.',
    cta: 'So fangen Sie an',
    facts: 'Version 0.9 · Windows, Linux, macOS · Open Source, Apache 2.0',
    heroAlt: 'Der Editor von Press mit dem Essay „The Light at Platform Four“: Gliederung, Seite und Einstellungen',

    editorTitle: 'Schreiben Sie direkt in der Seite',
    editorText: 'Der Editor zeigt Ihren Text in dem Design, das auch Ihre Leser sehen. Links steht die Gliederung, rechts stehen die Einstellungen. Die Bilder zeigen Version 0.10, die noch in Entwicklung ist.',
    editorPoints: [
      ['Jede Breite prüfen', 'Wechseln Sie beim Schreiben zwischen Handy, Tablet und Desktop.'],
      ['Layouts aus Blöcken bauen', 'Reihen, Raster, Bilder mit Text und Listen, die sich mit Ihren neuesten Beiträgen füllen.'],
      ['Im Team arbeiten', 'Press zeigt, wer einen Beitrag gerade offen hat. Entwürfe lassen sich übernehmen und wiederherstellen, frühere Fassungen bleiben erhalten.'],
    ],

    sitesTitle: 'Ein Magazin oder eine Firmenseite',
    sitesText: 'Beide Seiten sind Press und laufen im selben Programm. Wählen Sie bei der Einrichtung eine Startseite und passen Sie Farben, Menüs und Inhalte an.',
    sites: [
      ['press-journal', 'Journal, für Essays, Nachrichten und Magazine', 'Beispielblog „The Near Distance“ mit großer Überschrift und illustriertem Leitartikel'],
      ['press-company', 'Company, für Studios und kleine Unternehmen', 'Beispielseite der Firma „Northwind Atelier“ mit Überschrift, zwei Schaltflächen und Illustration'],
    ],

    startTitle: 'Vom Download zum ersten Beitrag',
    start: [
      ['Entpacken und starten', 'Archiv entpacken und einen Befehl ausführen.'],
      ['Einrichtungslink öffnen', 'Er steht im Terminal. Sie wählen Namen, Passphrase und Titel der Website.'],
      ['Schreiben und veröffentlichen', 'Beitrag anlegen, auf „Publish“ klicken und die Seite ansehen.'],
    ],
    termNote: 'Unter Windows',
    startAfter: 'Probieren Sie es zuerst auf dem eigenen Rechner aus. Für eine öffentliche Website läuft dasselbe Programm auf einem Server mit Ihrer Domain.',

    wpTitle: 'Nehmen Sie Ihre WordPress-Seite mit',
    wpText: 'Press liest die normale Exportdatei von WordPress. Sie sehen, was passiert, bevor etwas gespeichert wird.',
    wp: [
      ['Probelauf', 'Zählt Beiträge, Seiten, Medien und Kommentare und nennt alles, was Sie sich ansehen sollten.'],
      ['Import', 'Wird er unterbrochen, macht er an derselben Stelle weiter.'],
      ['Prüfung', 'Vergleicht das Ergebnis mit der Exportdatei.'],
      ['Alte Links funktionieren weiter', 'Press leitet alte Adressen auf die neuen Seiten um, soweit sie sich zuordnen lassen.'],
    ],
    wpNote: 'Themes und Plugins aus WordPress werden nicht übernommen. Sie können alles auch wieder exportieren, als WordPress-XML, als JSON oder als statische Website.',

    speedTitle: 'Schnell auch mit 50.000 Beiträgen',
    speedNumber: '2,1 ms',
    speedText: 'Bei 95 von 100 Aufrufen eines einzelnen Beitrags brauchte der Server höchstens rund 2,1 Millisekunden. Gemessen ohne Seitencache, mit 50.000 Beiträgen, zwei Prozessorkernen und 2 GB Arbeitsspeicher.',

    listTitle: 'Das ist alles enthalten',
    list: [
      ['Inhalte', ['Beiträge, Seiten und eigene Inhaltstypen', 'Kategorien, Schlagwörter und eigene Taxonomien', 'Mediathek mit Bildgrößen', 'Mehrere Sprachen mit verknüpften Übersetzungen', 'Volltextsuche und RSS']],
      ['Leser', ['Kommentare mit Moderation', 'Formulare mit gespeicherten Einträgen', 'Leserkonten und Inhalte nur für Mitglieder', 'Anfragen zu Datenauskunft und Löschung']],
      ['Betrieb', ['Zwei-Faktor-Anmeldung und eigene Rollen', 'Änderungsprotokoll und Systemprüfung', 'Backups im Browser erstellen und zurückspielen', 'Mehrere Websites in einer Installation', 'SQLite eingebaut, auf Wunsch PostgreSQL']],
      ['Erweiterung', ['Plugins, abgeschottet in WebAssembly', 'REST-API mit Zugriffstoken', 'Kommandozeile für alle Routineaufgaben', 'MCP-Zugang für KI-Assistenten, begrenzt per Token']],
    ],

    limitsTitle: 'Was noch fehlt',
    limits: [
      'Es gibt noch kein Plugin-Verzeichnis. Plugins installieren Sie aus einer ZIP-Datei.',
      'Die Programme sind noch nicht signiert. Windows und macOS können deshalb warnen.',
      'Die Verwaltung gibt es auf Englisch und Ukrainisch, noch nicht auf Deutsch. Ihre Website kann jede Sprache haben.',
      'Bilder werden nicht in WebP oder AVIF umgewandelt.',
      'Bis Version 1.0 kann sich die Oberfläche noch ändern.',
    ],
  },

  lite: {
    title: 'Opesora Desktop Lite | Angebote, Rechnungen und Buchhaltung auf dem eigenen PC',
    description: 'Kostenlose Windows-Software für kleine Betriebe. Angebote, Rechnungen, Einkauf, Projekte, Lager und Buchhaltung, offline und ohne Konto. Derzeit als Pilot für Testdaten.',
    h1: 'Angebote, Rechnungen und Buchhaltung auf dem eigenen PC.',
    lead: 'Desktop Lite ist kostenlose Windows-Software für Dienstleister, Werkstätten und kleine Händler. Sie arbeitet offline und braucht kein Konto.',
    cta: 'Rundgang starten',
    facts: 'Pilot 0.1.16 · Windows, 64 Bit · Deutsch, Englisch, Ukrainisch',
    heroAlt: 'Startseite von Desktop Lite für den Beispielbetrieb „Studio Lindenhof“ mit Kontostand, überfälligen Rechnungen und Gewinn',

    tourTitle: 'Ein Arbeitstag, ein Programm',
    tourLabel: 'Bereiche von Desktop Lite',
    tour: [
      ['lite-sales', 'Verkauf', 'Aus dem Angebot wird ein Auftrag und daraus eine Rechnung. Sie erfassen Teilzahlungen und Gutschriften und sehen, was überfällig ist.', 'Verkaufsliste mit offenen, bezahlten und überfälligen Rechnungen'],
      ['lite-project', 'Projekte', 'Planen Sie Aufgaben auf einem Board und erfassen Sie Zeiten. Offene Stunden und Auslagen kommen in einen Rechnungsentwurf, den Sie zuerst prüfen.', 'Projektseite mit Aufgabenboard'],
      ['lite-purchases', 'Einkauf', 'Erfassen Sie Lieferantenrechnungen, legen Sie das Original dazu und zahlen Sie in einem oder mehreren Schritten. E-Rechnungen lassen sich einlesen.', 'Vier Eingangsrechnungen, eine davon überfällig'],
      ['lite-finance', 'Finanzen', 'Gleichen Sie Kontoauszüge ab, zählen Sie die Kasse und schließen Sie den Monat. Gewinn und Verlust, Bilanz und Hauptbuch entstehen aus denselben Buchungen.', 'Bilanz des Beispielbetriebs'],
    ],
    moreTitle: 'Nur einschalten, was Sie brauchen',
    more: 'Beginnen Sie mit Kunden und Rechnungen. Lager und Werkstattaufträge, Projekte sowie Personal mit Zeiten, Urlaub und Reisekosten sind eigene Module. Was aus ist, steht nicht im Menü.',

    deTitle: 'Vorbereitet für Deutschland',
    deText: 'Diese Auswertungen sind eingebaut. Noch hat sie keine Steuerberatung abgenommen, deshalb kennzeichnet das Programm sie als ungeprüfte Entwürfe. Es übermittelt nichts an Behörden.',
    de: [
      ['Kontenrahmen', 'SKR03 oder SKR04, Bilanz und GuV in der Gliederung nach HGB'],
      ['Umsatzsteuer', 'Werte für die Voranmeldung, Zusammenfassende Meldung, Kleinunternehmerregelung, Ist-Versteuerung'],
      ['E-Rechnung', 'XRechnung und ZUGFeRD einlesen und im Testablauf erstellen'],
      ['Übergabe', 'DATEV-Buchungsstapel und ZIP-Paket für die Steuerberatung'],
      ['Betriebsprüfung', 'Datenexport mit index.xml, Verfahrensdokumentation und Integritätsprüfung'],
    ],

    dataTitle: 'Wo Ihre Daten liegen',
    data: [
      ['Auf Ihrem PC', 'Jeder Betrieb hat eine eigene Datenbank. Das Programm läuft ohne Internetverbindung und sendet uns keine Geschäftsdaten.'],
      ['In Ihrer Sicherung', 'Lokale Wiederherstellungspunkte entstehen automatisch. Für eine zweite Kopie exportieren Sie eine verschlüsselte Sicherung auf ein anderes Laufwerk.'],
      ['Auf Wunsch in Ihrem Büro', 'Mit dem Team Host arbeiten mehrere Personen über das Büronetz im selben Betrieb. Ein PC oder Linux-Rechner dient als Host. Auch dieser Teil ist noch im Test.'],
    ],
    dataNote: 'Die Datenbank auf dem PC selbst ist nicht verschlüsselt. Schützen Sie Ihr Windows-Konto und schalten Sie die Laufwerksverschlüsselung ein.',

    aiTitle: 'KI ist aus, bis Sie sie einschalten',
    aiText: 'Alle Aufgaben funktionieren ohne sie. Im Demobetrieb können Sie ein lokales Modell über Ollama, einen eigenen API-Schlüssel oder einen MCP-Assistenten verbinden. Er entwirft zum Beispiel ein Angebot, und Sie entscheiden, ob es gespeichert wird. Mit echten Geschäftsdaten bleibt die Verbindung vorerst gesperrt.',

    faqTitle: 'Fragen und Antworten',
    faq: [
      ['Kann ich damit echte Rechnungen schreiben?', 'Noch nicht. Der ganze Ablauf ist vorhanden und lässt sich mit TEST-Nummern üben. Echte Nummern sind gesperrt, bis die Prüfung abgeschlossen ist.'],
      ['Ist das wirklich kostenlos?', 'Ja. Desktop Lite ist Freeware. Verbinden Sie einen KI-Anbieter mit Ihrem eigenen Schlüssel, können dort Kosten entstehen.'],
      ['Gibt das Programm meine Voranmeldung ab?', 'Nein. Es ermittelt die Werte. Die Abgabe übernehmen Sie oder Ihre Steuerberatung.'],
      ['Verbindet sich das Programm mit dem Internet?', 'Zu uns nur, wenn Sie es wollen: um uns zu schreiben oder nach Updates zu suchen. Automatische Fehlerberichte und die tägliche Updateprüfung sind aus, bis Sie sie einschalten. Wechselkurse holt das Programm auf Knopfdruck bei der Europäischen Zentralbank.'],
      ['Wie erreiche ich Sie?', 'Schreiben Sie an info@opesora.com. Bitte schicken Sie keine Kundendaten oder Geschäftszahlen mit.'],
      ['Läuft es auf dem Mac?', 'Derzeit nicht. Das Programm braucht Windows mit 64 Bit.'],
      ['Wie probiere ich es aus, ohne etwas einzugeben?', 'Öffnen Sie auf dem Startbildschirm die Demowerkstatt. Sie enthält einen Reparaturauftrag, Teile und einen Kunden.'],
    ],
  },
};
