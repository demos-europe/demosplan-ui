const de = {
  anonymization: {
    mark: 'Markierung anonymisieren',
    unmark: 'Anonymisierung aufheben',
  },
  altText: {
    default: 'Alternativer Text',
  },
  aria: {
    activate: {
      element: 'Element aktivieren',
    },
    deactivate: {
      element: 'Element deaktivieren',
    },
    deselect: {
      all: 'Auswahl für alle Elemente aufheben',
      element: 'Auswahl für Element aufheben',
    },
    select: {
      all: 'Alle Elemente auswählen',
      element: 'Element auswählen',
    },
    collapse: {
      all: 'Alle Elemente zuklappen',
      element: 'Element zuklappen',
    },
    expand: {
      all: 'Alle Elemente ausklappen',
      element: 'Element ausklappen',
    },
    reorderColumn: 'Spalte verschieben',
  },
  autocompleteNoResults: 'Keine Suchtreffer.',
  choose: "Auswählen",
  computer: 'Computer',
  confirmDialog: {
    confirm: 'Sind Sie sicher, dass Sie fortfahren möchten?',
  },
  contextualHelp: 'Kontexthilfe',
  dropdown: {
    close: "Einklappen",
    open: "Ausklappen",
  },
  editor: {
    bold: 'Fett',
    cut: 'Ausschneiden (Strg + X)',
    fullscreen: 'Vollbild',
    headingLevel ({ level }) {
      return `Überschrift ${level}`
    },
    italic: 'Kursiv',
    languageTool: {
      noSuggestions: 'Keine Vorschläge verfügbar.',
      suggestions: 'Vorschläge',
    },
    link: {
      edit: 'Link bearbeiten',
      editOrInsert: 'Link einfügen/bearbeiten',
      insert: 'Link einfügen',
      hint: 'URLs sollten mit \'https://\' beginnen.',
    },
    linkedBoilerplate: {
      editLabel: 'Textbaustein bearbeiten',
      hint: 'Um den Textbaustein zu bearbeiten, klicken Sie auf das Stift-Icon. Die Verknüpfung zum Original wird dabei gelöst.',
      label ({ title }) {
        return title ? `Textbaustein: ${title}` : 'Textbaustein'
      },
    },
    mark: {
      delete: 'Als entfernt markieren',
      element: 'Markieren',
      insert: 'Als hinzugefügt markieren',
    },
    orderedList: 'Nummerierte Liste',
    redo: 'Wiederholen',
    table: {
      addColumnAfter: 'Spalte rechts einfügen',
      addColumnBefore: 'Spalte links einfügen',
      addRowAfter: 'Zeile unterhalb einfügen',
      addRowBefore: 'Zeile oberhalb einfügen',
      create: 'Tabelle einfügen',
      delete: 'Tabelle löschen',
      deleteColumn: 'Spalte löschen',
      deleteRow: 'Zeile löschen',
      toggleCellMerge: 'Zelle verbinden / Verbindung aufheben',
    },
    underline: 'Unterstrichen',
    undo: 'Rückgängig',
    unorderedList: 'Aufzählung',
  },
  entrySelected: "Eintrag ausgewählt",
  entriesSelected: "Einträge ausgewählt",
  error: {
    mandatoryFields: {
      default: 'Bitte füllen Sie alle Pflichtfelder korrekt aus. Erst dann können Sie Ihre Angaben speichern.',
      intro: 'Bitte korrigieren Sie Ihre Eingabe in folgenden Feldern: ',
      outro: '. Erst dann können Sie Ihre Angaben speichern.',
    },
  },
  expandAll: "Alle Elemente ausklappen",
  file: {
    remove: 'Datei entfernen',
  },
  hint: {
    dismiss: 'Hinweis ausblenden',
    show: 'Hinweis einblenden',
  },
  image: {
    alt: {
      editHint: 'Strg + Klick, um den alternativen Text zu bearbeiten',
      explanation: 'Ein Screenreader liest diesen Text anstelle des Bildes vor.',
      placeholder: 'Hier können Sie Ihren alternativen Text einfügen.',
    },
    edit: 'Bild bearbeiten',
    insert: 'Bild einfügen',
    placeholder: '[An dieser Stelle wird ihr Bild angezeigt]',
    preview: 'Bildvorschau',
  },
  input: {
    text: {
      exactlength({ requiredlength, cssClass, count }) {
        return `Geben Sie exakt ${requiredlength} Zeichen ein. Aktuell sind <span class="${cssClass}"> ${count} </span> Zeichen eingegeben.`
      },
      maxlength({ cssClass, count, max }) {
        return `Noch <span class="${cssClass}"> ${count} </span> von maximal ${max} Zeichen verfügbar.`
      },
      minlength({ cssClass, count, min }) {
        return `Noch <span class="${cssClass}"> ${count} </span> um ${min} Zeichen zu erreichen.`
      },
    },
  },
  item: {
    lockedForSelection: "Element kann nicht ausgewählt werden",
  },
  link: {
    text: 'Linktext',
  },
  loadingData: 'Daten werden geladen...',
  obscure: {
    title: 'Dieser Text wurde als geschwärzt markiert, um Datenschutzrichtlinien zu entsprechen.',
  },
  noElementsExisting: 'Keine Elemente vorhanden',
  noEntriesAvailable: 'Es sind keine Einträge vorhanden.',
  operations: {
    abort: 'Abbrechen',
    add: 'Hinzufügen',
    back: 'Zurück',
    delete: 'Löschen',
    deselect: {
      all: 'Auswahl aufheben',
    },
    confirm: 'Bestätigen',
    insert: 'Einfügen',
    new: 'Neu',
    none: 'Keine',
    remove: 'Entfernen',
    reset: 'Zurücksetzen',
    save: 'Speichern',
    select: {
      all: 'Alle auswählen',
      placeholder: 'Bitte wählen Sie einen Eintrag aus.',
    },
    toggle: {
      all: 'Alle an-/abwählen',
    },
    update: 'Aktualisierung',
  },
  pager: {
    multipleOf: 'von',
    multipleItems: 'Einträgen',
    goToPageOfPages ({ page, total }) {
      return `Gehe zu Seite ${page} von ${total}`
    },
    selectNumberOfItems ({ results, items }) {
      return `Wählen Sie, wieviele von insgesamt ${results} ${items} pro Seite ausgegeben werden sollen.`
    },
    next: 'Nächste Seite',
    currentPageOfPages ({ page, total }) {
      return `Seite ${page} von ${total}, aktuelle Seite`
    },
    showEntries: 'Einträge anzeigen',
    pageNavigation: 'Seitennavigation',
    previous: 'Vorherige Seite',
  },
  placeholderAutoSuggest: "Suchbegriff...",
  search: {
    noResults (searchTerm) {
      return `Für den Suchbegriff <span style="background-color: yellow;">${searchTerm}</span> konnten keine Einträge gefunden werden.`
    },
    resultsHighlighted (count, position) {
      return count > 1 ? `${count} Suchergebnisse vorhanden, ${position + 1} von ${count} hervorgehoben` : `Ein Suchergebnis vorhanden, ${position + 1} von 1 hervorgehoben`
    },
    running: 'Suche wird ausgeführt...',
    searching: 'Suchen',
    text: 'Suche',
  },
  tab: {
    openNew: 'in neuem Tab öffnen',
  },
  table: {
    colsSort: 'Spalten sortieren nach',
    colsSelect: 'Spalten auswählen',
  },
  tag: {
    create: "Tag erstellen",
  },
  text: {
    deleted: 'Dieser Text wurde entfernt',
    editor: 'Texteditor',
    inserted: 'Dieser Text wurde hinzugefügt',
    marked: 'markierter Text',
  },
  url: 'URL',
  upload: {
    failed: 'Fehler beim Upload von Datei %{file}',
    files: 'Dateien hochladen',
    inProgress: 'Upload läuft. Speichern ist möglich, sobald der Upload abgeschlossen ist.',
    select: {
      image(maxUploadSize) {
        return `Bild zum Upload hierher ziehen oder vom %{browse} auswählen (max. ${maxUploadSize})`
      },
      pdf({ browse, maxUploadSize }) {
        return `PDF-Dokument zum Upload hierher ziehen oder vom ${browse} auswählen (max. ${maxUploadSize})`
      },
    },
    uploadedFiles: 'Hochgeladene Dateien',
    warningFileType: 'Der von Ihnen hochgeladene Dateityp ist nicht erlaubt.',
  },
  validation: {
    error: {
      city: 'Bitte verwenden Sie ausschließlich Buchstaben und Leerzeichen.',
      default: 'Bitte verwenden Sie das korrekte Format.',
      fileUpload: 'Beim Upload der Datei ist ein Fehler aufgetreten.',
      email: 'Bitte geben Sie eine gültige E-Mail-Adresse an.',
      format: 'Bitte verwenden Sie das korrekte Format.',
      zipCode: 'Bitte geben Sie genau 5 Zahlen ein (z.B. \'12345\').',
    },
  },
  window: {
    close: 'Fenster schließen',
  },
}

export { de }
