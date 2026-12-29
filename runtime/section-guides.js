const sectionGuide = (() => {
  const titles = {fr:"Guide",en:"Quick guide",es:"Guía rápida","pt-BR":"Guia rápido",it:"Guida rapida",de:"Kurzanleitung"};
  const tips={
  "dashboard": {
    "pics": [
      "team",
      "stock",
      "check"
    ],
    "rows": [
      [
        "Ouvre une escouade pour vérifier ses cinq places.",
        "Actualise tes stocks avant de lire les prévisions.",
        "Confirme une amélioration après l’avoir faite en jeu."
      ],
      [
        "Open a squad and check its five slots.",
        "Update your stocks before reading forecasts.",
        "Confirm an upgrade after making it in the game."
      ],
      [
        "Abre un escuadrón y revisa sus cinco posiciones.",
        "Actualiza las existencias antes de ver las previsiones.",
        "Confirma la mejora después de aplicarla en el juego."
      ],
      [
        "Abra um esquadrão e confira as cinco posições.",
        "Atualize os estoques antes de ver as previsões.",
        "Confirme a melhoria depois de aplicá-la no jogo."
      ],
      [
        "Apri una squadra e controlla i cinque posti.",
        "Aggiorna le scorte prima di leggere le previsioni.",
        "Conferma il potenziamento dopo averlo fatto nel gioco."
      ],
      [
        "Öffne einen Trupp und prüfe alle fünf Plätze.",
        "Aktualisiere vor der Prognose deine Vorräte.",
        "Bestätige das Upgrade erst nach der Verbesserung im Spiel."
      ]
    ]
  },
  "squads": {
    "pics": [
      "reports",
      "side",
      "wall",
      "team"
    ],
    "rows": [
      [
        "Dans Imports, commence par trois captures du même rapport par escouade.",
        "Choisis ton côté et vérifie les héros avant de valider.",
        "Complète les niveaux et puissances avec la formation défensive du mur.",
        "Dans Composition, vérifie les deux places avant et les trois arrière."
      ],
      [
        "In Imports, start with three shots from one battle report per squad.",
        "Select your side and check the heroes before confirming.",
        "Add levels and power from the wall’s defense formation.",
        "In Composition, check the two front and three back slots."
      ],
      [
        "En Importaciones, empieza con tres capturas de un mismo informe por escuadrón.",
        "Elige tu lado y revisa los héroes antes de confirmar.",
        "Completa niveles y poder con la formación defensiva de la muralla.",
        "En Composición, revisa dos posiciones delante y tres detrás."
      ],
      [
        "Em Importações, comece com três capturas do mesmo relatório por esquadrão.",
        "Escolha seu lado e confira os heróis antes de confirmar.",
        "Complete níveis e poder com a formação defensiva da muralha.",
        "Em Composição, confira duas posições na frente e três atrás."
      ],
      [
        "In Importazioni, inizia con tre schermate dello stesso rapporto per squadra.",
        "Scegli il tuo lato e verifica gli eroi prima di confermare.",
        "Completa livelli e potenza con la formazione difensiva delle mura.",
        "In Composizione, controlla due posti davanti e tre dietro."
      ],
      [
        "Starte unter Importe mit drei Bildern desselben Kampfberichts pro Trupp.",
        "Wähle deine Seite und prüfe die Helden vor dem Bestätigen.",
        "Ergänze Stufen und Stärke mit der Verteidigungsformation der Mauer.",
        "Prüfe in der Aufstellung zwei Plätze vorne und drei hinten."
      ]
    ]
  },
  "history": {
    "pics": [
      "wall",
      "date",
      "trend"
    ],
    "rows": [
      [
        "Sur le mur, capture la formation avec les puissances visibles.",
        "Vérifie la date et chaque valeur avant d’enregistrer.",
        "Compare deux relevés de la même escouade sur la période choisie."
      ],
      [
        "Capture the wall formation with power values visible.",
        "Check the date and each value before saving.",
        "Compare two readings for the same squad over the selected period."
      ],
      [
        "Captura la formación de la muralla con el poder visible.",
        "Revisa la fecha y cada valor antes de guardar.",
        "Compara dos registros del mismo escuadrón en el periodo elegido."
      ],
      [
        "Capture a formação da muralha com o poder visível.",
        "Confira a data e cada valor antes de salvar.",
        "Compare dois registros do mesmo esquadrão no período escolhido."
      ],
      [
        "Cattura la formazione delle mura con la potenza visibile.",
        "Controlla la data e ogni valore prima di salvare.",
        "Confronta due rilevazioni della stessa squadra nel periodo scelto."
      ],
      [
        "Fotografiere die Mauerformation mit sichtbaren Stärkewerten.",
        "Prüfe vor dem Speichern Datum und Werte.",
        "Vergleiche im gewählten Zeitraum zwei Werte desselben Trupps."
      ]
    ]
  },
  "heroes": {
    "pics": [
      "stars",
      "skills",
      "levels"
    ],
    "rows": [
      [
        "Dans la fiche du héros, recopie son niveau et ses étoiles.",
        "Dans Gestion, importe les vues EW et compétences du même rapport.",
        "Vérifie les niveaux lus avant de fixer tes objectifs."
      ],
      [
        "Enter the level and stars shown on the hero’s card.",
        "In Management, import EW and skills from the same report.",
        "Check the detected levels before setting targets."
      ],
      [
        "Copia el nivel y las estrellas de la ficha del héroe.",
        "En Gestión, importa EW y habilidades del mismo informe.",
        "Revisa los niveles detectados antes de fijar metas."
      ],
      [
        "Copie o nível e as estrelas da ficha do herói.",
        "Em Gestão, importe EW e habilidades do mesmo relatório.",
        "Confira os níveis detectados antes de definir metas."
      ],
      [
        "Copia livello e stelle dalla scheda dell’eroe.",
        "In Gestione, importa EW e abilità dallo stesso rapporto.",
        "Controlla i livelli rilevati prima di fissare gli obiettivi."
      ],
      [
        "Übertrage Stufe und Sterne aus dem Heldenprofil.",
        "Importiere in der Verwaltung EW und Fähigkeiten aus demselben Bericht.",
        "Prüfe die erkannten Stufen vor der Zielwahl."
      ]
    ]
  },
  "gear": {
    "pics": [
      "gear",
      "side",
      "levels"
    ],
    "rows": [
      [
        "Dans le rapport de bataille, capture la vue Équipements.",
        "Vérifie ton côté et le héros associé à chaque pièce.",
        "Corrige niveaux et promotions avant de choisir tes cibles."
      ],
      [
        "Capture the equipment view in the battle report.",
        "Check your side and the hero wearing each item.",
        "Correct levels and promotions before setting targets."
      ],
      [
        "Captura la vista de equipo del informe de batalla.",
        "Revisa tu lado y el héroe de cada pieza.",
        "Corrige niveles y ascensos antes de fijar objetivos."
      ],
      [
        "Capture a tela de equipamentos do relatório de batalha.",
        "Confira seu lado e o herói de cada peça.",
        "Corrija níveis e promoções antes de definir metas."
      ],
      [
        "Cattura la schermata equipaggiamento del rapporto di battaglia.",
        "Controlla il tuo lato e l’eroe di ogni pezzo.",
        "Correggi livelli e promozioni prima di scegliere gli obiettivi."
      ],
      [
        "Erfasse die Ausrüstungsansicht im Kampfbericht.",
        "Prüfe deine Seite und den Helden zu jedem Teil.",
        "Korrigiere Stufen und Aufwertungen vor der Zielwahl."
      ]
    ]
  },
  "drone": {
    "pics": [
      "segment",
      "six",
      "chips"
    ],
    "rows": [
      [
        "Recopie le niveau du drone et les segments déjà terminés.",
        "Capture les six composants ensemble pour leur import.",
        "Importe les puces séparément et vérifie leurs niveaux."
      ],
      [
        "Enter the drone level and completed segments.",
        "Capture all six components together for import.",
        "Import chips separately and check their levels."
      ],
      [
        "Introduce el nivel del dron y los segmentos completados.",
        "Captura los seis componentes juntos para importarlos.",
        "Importa los chips aparte y revisa sus niveles."
      ],
      [
        "Informe o nível do drone e os segmentos concluídos.",
        "Capture os seis componentes juntos para importar.",
        "Importe os chips separadamente e confira os níveis."
      ],
      [
        "Inserisci il livello del drone e i segmenti completati.",
        "Cattura insieme i sei componenti da importare.",
        "Importa i chip separatamente e controlla i livelli."
      ],
      [
        "Trage Drohnenstufe und abgeschlossene Abschnitte ein.",
        "Erfasse alle sechs Komponenten in einem Bild.",
        "Importiere Chips getrennt und prüfe die Stufen."
      ]
    ]
  },
  "gorilla": {
    "pics": [
      "training",
      "bond",
      "cap"
    ],
    "rows": [
      [
        "Recopie les trois niveaux d’entraînement du Suzerain.",
        "Renseigne ton grade d’affinité et tes badges.",
        "Seule la progression permise par l’entraînement compte pour le VS."
      ],
      [
        "Enter all three Overlord training levels.",
        "Enter your affinity rank and badges.",
        "Only progress allowed by training counts for VS."
      ],
      [
        "Copia los tres niveles de entrenamiento del Señor Supremo.",
        "Indica tu rango de afinidad y tus insignias.",
        "Solo el avance permitido por el entrenamiento cuenta para VS."
      ],
      [
        "Copie os três níveis de treinamento do Soberano.",
        "Informe seu grau de vínculo e suas insígnias.",
        "Só o avanço permitido pelo treinamento conta no VS."
      ],
      [
        "Copia i tre livelli di addestramento dell’Overlord.",
        "Inserisci il grado di affinità e i distintivi.",
        "Solo i progressi consentiti dall’addestramento contano per VS."
      ],
      [
        "Übertrage alle drei Trainingsstufen.",
        "Trage Bindungsrang und Abzeichen ein.",
        "Für VS zählt nur der durch Training erlaubte Fortschritt."
      ]
    ]
  },
  "armament": {
    "pics": [
      "zone",
      "percent",
      "stock"
    ],
    "rows": [
      [
        "Dans la Zone interdite, relève le dernier boss vaincu.",
        "Reporte la pièce en cours et son pourcentage dans Progression.",
        "Compare le coût avec tes matériaux, noyaux et pétrole."
      ],
      [
        "In the Restricted Area, check the last boss you defeated.",
        "In Progress, enter your current piece and percentage.",
        "Compare costs with your materials, cores and oil."
      ],
      [
        "En Área Restringida, identifica al último jefe derrotado.",
        "En Progreso, indica la pieza actual y su porcentaje.",
        "Compara el coste con tus materiales, núcleos y petróleo."
      ],
      [
        "Na Área Restrita, confira o último chefe derrotado.",
        "Em Progresso, informe a peça atual e a porcentagem.",
        "Compare o custo com seus materiais, núcleos e petróleo."
      ],
      [
        "Nell’Area Limitata controlla l’ultimo boss sconfitto.",
        "In Progressi indica il pezzo attuale e la percentuale.",
        "Confronta il costo con materiali, nuclei e petrolio."
      ],
      [
        "Prüfe in der Sperrzone den zuletzt besiegten Boss.",
        "Trage unter Fortschritt das aktuelle Teil und den Prozentsatz ein.",
        "Vergleiche die Kosten mit Material, Kernen und Öl."
      ]
    ]
  },
  "resources": {
    "pics": [
      "stock",
      "grid",
      "selection"
    ],
    "rows": [
      [
        "Saisis le stock actuel sans y ajouter les gains prévus.",
        "Dans Inventaire / OCR, importe les captures du même relevé.",
        "Vérifie les quantités et confirme seulement les lignes cochées."
      ],
      [
        "Enter your current inventory, keeping expected gains separate.",
        "Under Inventory / OCR, import shots taken at the same time.",
        "Verify the quantities and confirm only the checked items."
      ],
      [
        "Anota las existencias actuales sin sumar ganancias previstas.",
        "En Inventario / OCR, importa capturas del mismo momento.",
        "Revisa las cantidades y confirma solo los objetos marcados."
      ],
      [
        "Informe o estoque atual sem somar ganhos previstos.",
        "Em Inventário / OCR, importe capturas do mesmo momento.",
        "Confira as quantidades e confirme apenas os itens marcados."
      ],
      [
        "Inserisci le scorte attuali senza aggiungere i guadagni previsti.",
        "In Inventario / OCR importa schermate dello stesso momento.",
        "Controlla le quantità e conferma solo gli oggetti selezionati."
      ],
      [
        "Trage deine Vorräte ohne erwartete Gewinne ein.",
        "Importiere unter Inventar / OCR Bilder vom selben Zeitpunkt.",
        "Prüfe die Mengen und bestätige nur markierte Gegenstände."
      ]
    ]
  },
  "vs": {
    "pics": [
      "day",
      "target",
      "tier"
    ],
    "rows": [
      [
        "Choisis le jour et saisis tes points déjà gagnés.",
        "Active « Sans objectif » pour explorer ton maximum.",
        "« Tout utiliser » respecte les paliers connus sans dépenser ton stock."
      ],
      [
        "Pick the day and enter points already earned.",
        "Use no-target mode to explore your maximum.",
        "Use all respects known milestones without spending inventory."
      ],
      [
        "Elige el día e indica los puntos ya ganados.",
        "Activa el modo sin objetivo para ver tu máximo.",
        "Usar todo respeta los hitos conocidos sin gastar existencias."
      ],
      [
        "Escolha o dia e informe os pontos já ganhos.",
        "Ative o modo sem meta para ver seu máximo.",
        "Usar tudo respeita os patamares conhecidos sem gastar seu estoque."
      ],
      [
        "Scegli il giorno e inserisci i punti già ottenuti.",
        "Attiva la modalità senza obiettivo per vedere il massimo.",
        "Usa tutto rispetta le soglie note senza consumare scorte."
      ],
      [
        "Wähle den Tag und trage bereits erzielte Punkte ein.",
        "Teste dein Maximum ohne Zielvorgabe.",
        "Alles verwenden berücksichtigt bekannte Stufen und verbraucht keine Vorräte."
      ]
    ]
  },
  "rules": {
    "pics": [
      "export",
      "restore",
      "offline"
    ],
    "rows": [
      [
        "Exporte ton JSON avant de changer de navigateur.",
        "Sauvegarde aussi la destination avant de confirmer le remplacement.",
        "En ligne, attends la disponibilité hors connexion avant de partir."
      ],
      [
        "Export your JSON before changing browsers.",
        "Back up the destination too before confirming replacement.",
        "While online, wait for offline readiness before leaving."
      ],
      [
        "Exporta el JSON antes de cambiar de navegador.",
        "Guarda también el destino antes de confirmar el reemplazo.",
        "Con conexión, espera a que esté disponible sin conexión."
      ],
      [
        "Exporte o JSON antes de mudar de navegador.",
        "Salve também o destino antes de confirmar a substituição.",
        "Com internet, aguarde a indicação de acesso offline."
      ],
      [
        "Esporta il JSON prima di cambiare browser.",
        "Salva anche la destinazione prima di confermare la sostituzione.",
        "Mentre sei online, attendi la disponibilità offline."
      ],
      [
        "Exportiere vor dem Browserwechsel die JSON-Datei.",
        "Sichere auch die Zieldaten, bevor du das Ersetzen bestätigst.",
        "Warte online, bis die Offline-Verfügbarkeit bestätigt ist."
      ]
    ]
  },
  "report": {
    "pics": [
      "ew",
      "gear",
      "skill",
      "side"
    ],
    "rows": [
      [
        "Dans le rapport de bataille, capture les armes exclusives de ton escouade.",
        "Capture ensuite ses équipements dans ce même rapport.",
        "Ajoute la vue des compétences pour compléter le trio.",
        "À l’import, vérifie le côté, les héros et les niveaux avant validation."
      ],
      [
        "Capture your squad’s exclusive weapons in the battle report.",
        "Capture its equipment in the same report.",
        "Add the skills view to complete the set.",
        "Check your side, heroes and levels before confirming the import."
      ],
      [
        "Captura las armas exclusivas del escuadrón en el informe de batalla.",
        "Captura su equipo en el mismo informe.",
        "Añade la vista de habilidades para completar el trío.",
        "Verifica tu lado, héroes y niveles antes de confirmar la importación."
      ],
      [
        "Capture as armas exclusivas do esquadrão no relatório de batalha.",
        "Capture os equipamentos no mesmo relatório.",
        "Adicione a tela de habilidades para completar o trio.",
        "Confira seu lado, heróis e níveis antes de confirmar a importação."
      ],
      [
        "Cattura le armi esclusive della squadra nel rapporto di battaglia.",
        "Cattura l’equipaggiamento nello stesso rapporto.",
        "Aggiungi la schermata abilità per completare il trio.",
        "Controlla lato, eroi e livelli prima di confermare l’importazione."
      ],
      [
        "Erfasse die exklusiven Waffen deines Trupps im Kampfbericht.",
        "Erfasse seine Ausrüstung im selben Bericht.",
        "Ergänze die Ansicht der Fähigkeiten als drittes Bild.",
        "Prüfe Seite, Helden und Stufen vor dem Import."
      ]
    ]
  },
  "wall": {
    "pics": [
      "wall",
      "team",
      "check"
    ],
    "rows": [
      [
        "Dans le jeu, ouvre la formation défensive du mur.",
        "Garde les cinq portraits visibles, sans héros masqué par le Suzerain.",
        "Vérifie les positions et niveaux détectés avant d’appliquer."
      ],
      [
        "Open the wall’s defense formation in the game.",
        "Keep all five portraits visible without the Overlord covering a hero.",
        "Check detected positions and levels before applying."
      ],
      [
        "Abre la formación defensiva de la muralla en el juego.",
        "Deja visibles los cinco retratos sin que el Señor Supremo los tape.",
        "Revisa posiciones y niveles antes de aplicar."
      ],
      [
        "Abra a formação defensiva da muralha no jogo.",
        "Deixe os cinco retratos visíveis sem o Soberano cobrir heróis.",
        "Confira posições e níveis antes de aplicar."
      ],
      [
        "Apri la formazione difensiva delle mura nel gioco.",
        "Lascia visibili i cinque ritratti senza coprirli con l’Overlord.",
        "Verifica posizioni e livelli prima di applicare."
      ],
      [
        "Öffne im Spiel die Verteidigungsformation der Mauer.",
        "Alle fünf Porträts müssen ohne Überdeckung durch den Overlord sichtbar sein.",
        "Prüfe Positionen und Stufen vor dem Übernehmen."
      ]
    ]
  },
  "inventory": {
    "pics": [
      "grid",
      "count",
      "selection"
    ],
    "rows": [
      [
        "Dans Inventaire → Spécial, garde les quatre colonnes visibles.",
        "Vérifie l’objet et les milliers lus sur chaque ligne.",
        "Décoche les valeurs douteuses avant de confirmer les stocks."
      ],
      [
        "In Inventory → Special, keep all four columns visible.",
        "Check the item and thousands separators in each row.",
        "Uncheck uncertain values before confirming stocks."
      ],
      [
        "En Inventario → Especial, muestra las cuatro columnas.",
        "Comprueba el objeto y los separadores de miles de cada fila.",
        "Desmarca los valores dudosos antes de confirmar existencias."
      ],
      [
        "Em Inventário → Especial, mostre as quatro colunas.",
        "Confira o item e os separadores de milhar em cada linha.",
        "Desmarque os valores incertos antes de confirmar o estoque."
      ],
      [
        "In Inventario → Speciale, mostra tutte e quattro le colonne.",
        "Verifica oggetto e separatori delle migliaia in ogni riga.",
        "Deseleziona i valori incerti prima di confermare le scorte."
      ],
      [
        "Zeige im Spezialbereich des Inventars alle vier Spalten.",
        "Prüfe Gegenstand und Tausendertrennzeichen in jeder Zeile.",
        "Entferne vor der Bestätigung Häkchen bei unsicheren Werten."
      ]
    ]
  },
  "spend": {
    "pics": [
      "check",
      "subtract",
      "same",
      "pending"
    ],
    "rows": [
      [
        "Confirme uniquement un palier déjà atteint dans le jeu.",
        "Déduis la dépense si le stock affiché date d’avant l’achat.",
        "Si ton stock est déjà à jour, évite une seconde déduction.",
        "En cas de doute, ne déduis rien et actualise le stock ensuite."
      ],
      [
        "Confirm only a milestone already reached in the game.",
        "Deduct the cost if the saved stock predates the purchase.",
        "If stock is up to date, avoid deducting twice.",
        "If unsure, skip deduction and update stock later."
      ],
      [
        "Confirma solo un hito ya alcanzado en el juego.",
        "Descuenta el gasto si las existencias son anteriores a la compra.",
        "Si ya actualizaste las existencias, evita descontar dos veces.",
        "En caso de duda, no descuentes nada y actualiza después."
      ],
      [
        "Confirme apenas um patamar já alcançado no jogo.",
        "Desconte o gasto se o estoque for anterior à compra.",
        "Se o estoque já está atualizado, evite descontar duas vezes.",
        "Na dúvida, não desconte nada e atualize o estoque depois."
      ],
      [
        "Conferma solo una soglia già raggiunta nel gioco.",
        "Sottrai il costo se le scorte risalgono a prima dell’acquisto.",
        "Se le scorte sono aggiornate, evita una seconda detrazione.",
        "Nel dubbio non sottrarre nulla e aggiorna le scorte dopo."
      ],
      [
        "Bestätige nur eine im Spiel bereits erreichte Stufe.",
        "Ziehe die Kosten ab, wenn der Bestand noch von vor dem Kauf stammt.",
        "Ist der Bestand aktuell, ziehe die Kosten nicht erneut ab.",
        "Im Zweifel nichts abziehen und später den Bestand aktualisieren."
      ]
    ]
  }
};
  const codes = ['fr','en','es','pt-BR','it','de'];
  const labels = {
    report:['Rapport de bataille','Battle report','Informe de batalla','Relatório de batalha','Rapporto di battaglia','Kampfbericht'],
    wall:['Mur','Wall','Muralla','Muralha','Mura','Mauer'],
    inventory:['Inventaire / OCR','Inventory / OCR','Inventario / OCR','Inventário / OCR','Inventario / OCR','Inventar / OCR'],
    diagram:['Schéma','Diagram','Esquema','Esquema','Schema','Schema']
  };
  const css=document.createElement('style');
  css.textContent=`
  .spend-dialog button.lwHelp,#view button.lwHelp{box-sizing:border-box;display:inline-grid;place-items:center;width:44px;min-width:44px;height:44px;flex:0 0 44px;vertical-align:middle;padding:0;margin:0;background:none;border:0;box-shadow:none;color:var(--green);cursor:pointer}
  .lwHelp span{display:grid;place-items:center;border:1.5px solid;border-radius:50%;width:23px;height:23px;font:700 16px system-ui;background:var(--ui-inset)}
  .lwHelp:hover span{box-shadow:0 0 0 3px #61dcbc33}
  .lwHelp:focus-visible,#taskHelp :focus-visible{outline:3px solid #eab755;outline-offset:1px}
  #taskHelp{padding:0;margin:auto;color:#edf7ff;background:#0d1c2c;border:1px solid #39546c;border-radius:20px;width:min(430px,95vw);max-width:95vw;overflow:hidden;box-shadow:0 16px 62px #0008;font:500 15px/1.36 system-ui;text-align:left}
  #taskHelp::backdrop{background:#030a14bb}
  #taskHelp .sheet{display:flex;flex-direction:column;max-height:88vh;max-height:88dvh}
  #taskHelp .top{display:flex;align-items:center;gap:10px;padding:11px 12px;border-bottom:1px solid #31455a;background:#132940}
  :root{--guide-art:url(data:image/webp;base64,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)} #taskHelp .owl{flex:none;width:64px;height:64px;background:var(--guide-art) no-repeat;background-size:200% 200%}
  #taskHelp h2{margin:0;font:700 17px/1.2 system-ui;color:inherit;overflow-wrap:anywhere}
  #taskHelp .top small{color:#85eacf;font:700 11px system-ui;letter-spacing:1px;text-transform:uppercase}
  #taskHelp .exit{margin:0 0 0 auto;flex:none;height:44px;width:44px;padding:0;background:#213d54;color:#fff;border:1px solid #52697e;border-radius:13px;font:400 26px/1 system-ui;cursor:pointer}
  #taskHelp ol{margin:0;padding:16px 14px 17px;list-style:none;overflow:auto;overscroll-behavior:contain}
  #taskHelp li{display:flex;align-items:center;gap:12px;position:relative;margin:0;padding:0}
  #taskHelp li:nth-child(even){flex-direction:row-reverse}
  #taskHelp li+li{margin-top:24px}
  #taskHelp li+li:before{content:"";position:absolute;top:-21px;left:calc(50% - 7px);width:14px;height:17px;background:#68dabd;clip-path:polygon(41% 0,59% 0,59% 64%,90% 38%,100% 53%,50% 100%,0 53%,10% 38%,41% 64%)}
  #taskHelp .visual{flex:0 0 37%;position:relative;min-width:0}
  #taskHelp li:last-child .visual{flex-basis:45%}
  #taskHelp .num{position:absolute;left:-5px;top:-6px;background:#ffd16a;color:#172334;width:25px;height:25px;display:grid;place-items:center;border-radius:9px;box-shadow:0 0 0 2px #0d1c2c;font:bold 14px system-ui;pointer-events:none}
  #taskHelp .caption{flex:1;min-width:0;overflow-wrap:anywhere}
  #taskHelp .caption small{display:block;margin-bottom:3px;font:650 11px system-ui;color:#8dddd2}
  #taskHelp svg,#taskHelp .photo{display:block;width:100%;height:auto;background:#152d44;border:1px solid #39546c;border-radius:12px;box-sizing:border-box}
  #taskHelp .photo{padding:0;position:relative;overflow:hidden;cursor:zoom-in}
  #taskHelp .photo img{display:block;width:100%;height:clamp(76px,23vw,99px);object-fit:cover;object-position:50% 39%}
  #taskHelp .photo b{position:absolute;bottom:2px;right:2px;border-radius:8px;background:#0d1c2ce8;color:white;font:600 18px system-ui;padding:1px 6px}
  @media(max-width:355px){#taskHelp{font-size:14px}#taskHelp ol{padding-inline:11px}#taskHelp li{gap:9px}}
  `;
  document.head.append(css);
  // Static examples only. No reads of player state, files or profile storage.
  function sketch(k){
    const mint='#67ebca',gold='#ffcf72',ice='#e4f4ff',blue='#73adff',dim='#395975';
    const rect=(x,y,w,h,c=dim)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/>`;
    const line=(d,c=mint,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
    const txt=(x,y,s,c=ice,size=13)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-family="system-ui" font-size="${size}" font-weight="700">${s}</text>`;
    const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
    const tick=(x,y)=>line(`M${x} ${y}l4 4 8 -9`);
    const arrow=line('M50 40h16m-6 -6 6 6 -6 6',gold);
    const field=(x,y,s)=>rect(x,y,35,24,'#0b1d31')+txt(x+17.5,y+17,s);
    const coin=(x,y,c)=>dot(x,y,8,c)+dot(x,y,5,'#183248')+dot(x,y,3,c);
    let art='';
    switch(k){
      case 'subtract':case 'same':case 'pending':
        art=txt(58,30,({subtract:'120 − 40',same:'80 − 0',pending:'?'})[k],gold,16)+rect(28,38,60,27,'#0b1d31')+txt(58,57,k==='pending'?'↻':'80',mint,17);break;
      case 'team':
        art=repeat(5,i=>{const x=[44,72,30,58,86][i],y=i<2?24:53,c=i<2?gold:mint;
          return rect(x-12,y-11,24,23,'#0b2034')+dot(x,y-3,4,c)+line(`M${x-6} ${y+6}q6 -8 12 0`,c,4)});
        break;
      case 'stock':case 'training':
        art=repeat(3,i=>{const y=18+i*21;return (k==='stock'?coin(25,y,[gold,blue,mint][i]):txt(25,y+4,i+1,mint))+rect(39,y-5,[25,15,20][i],9)+txt(86,y+4,(k==='stock'?[120,45,80]:[310,305,308])[i])});break;
      case 'check':case 'selection':case 'side':
        art=repeat(2,i=>{const x=14+i*47;return rect(x,15,42,47,i?dim:mint)+rect(x+2,17,38,43,'#0c2134')+
          (k==='side'?repeat(3,j=>dot(x+10+j*11,31,4,i?blue:mint)):txt(x+21,36,i?'?':120,i?gold:ice))+
          (i?rect(x+14,43,14,13):tick(x+15,49))});break;
      case 'date':case 'day':
        art=rect(19,18,36,41,ice)+rect(19,16,36,11,gold)+txt(37,48,'12','#112334',17)+rect(63,20,38,6)+txt(82,44,k==='date'?'12 M':'+500',mint,12)+tick(75,56);break;
      case 'trend':art=line('M16 17v45h86',dim)+line('M23 52l23 -9 19 3 30 -23')+dot(23,52,4,blue)+dot(95,23,5,gold)+txt(47,28,'+1 M',mint);break;
      case 'stars':art=field(41,14,'120')+repeat(5,i=>txt(22+i*18,59,'★',i<3?gold:dim,17));break;
      case 'levels':art=field(10,28,'15')+arrow+field(71,28,'20');break;
      case 'segment':case 'percent':
        art=txt(58,31,k==='segment'?'Lv. 80':'60%',ice,17)+repeat(5,i=>rect(15+i*18,44,15,12,i<3?mint:dim));break;
      case 'six':case 'chips':case 'grid':
        art=repeat(k==='grid'?8:6,i=>{const n=k==='grid'?4:3,x=58+((i%n)-(n-1)/2)*23,y=26+Math.floor(i/n)*24,c=[gold,blue,mint][i%3];
          return rect(x-10,y-10,20,20,'#091d30')+(k==='grid'?coin(x,y, c):k==='chips'?rect(x-6,y-6,12,12,c)+dot(x,y,3,dim):line(`M${x} ${y-7}l7 7 -7 7 -7 -7z`,c,3))});break;
      case 'bond':art=txt(59,31,'VIII',ice,21)+coin(37,52,gold)+txt(72,57,120);break;
      case 'cap':art=txt(58,23,'VIII → X',mint,15)+line('M80 31v28',gold)+rect(16,37,59,10,mint)+rect(85,37,16,10,dim)+txt(49,63,'−40',ice);break;
      case 'zone':art=repeat(3,i=>rect(18+i*28,24,25,28,i===1?mint:dim)+txt(31+i*28,43,4+i,i===1?'#091d30':ice))+tick(53,62);break;
      case 'count':art=coin(58,20,gold)+rect(17,33,82,28,'#0b1d31')+txt(58,53,'12 345',ice,17);break;
      case 'target':art=txt(58,27,'VS',gold,16)+rect(33,37,50,23,mint)+dot(71,48,9,'#10253c');break;
      case 'tier':art=txt(55,22,'7 000')+rect(13,29,90,10,dim)+rect(13,29,76,10,mint)+txt(42,58,'6 900',mint,14)+txt(89,58,'100',gold);break;
      case 'export':case 'restore':
        art=rect(19,18,50,41,ice)+txt(44,43,'JSON','#10253c')+line(k==='export'?'M88 20v28m-8 -8 8 8 8 -8':'M88 49V21m-8 8 8 -8 8 8')+line('M76 56h24',dim);break;
      case 'offline':art=line('M24 31Q50 6 76 31M33 40Q50 23 67 40M41 49Q50 40 59 49',blue,4)+dot(50,57,3,blue)+line('M25 15L74 63',ice)+tick(84,43);break;
    }
    return '<svg aria-hidden="true" viewBox="0 0 116 76">'+art+'</svg>';
  }
  const modal=document.createElement('dialog');
  modal.id='taskHelp';
  modal.setAttribute('aria-labelledby','taskTitle');
  document.body.append(modal);
  let trigger;
  modal.addEventListener('close',()=>trigger?.focus({preventScroll:true}));
  function title(id,i){if(id==='spend')return tr('Dépense réelle');return labels[id]?.[i]||tr(navLabels[id])}
  function photo(key){
    const x=importExampleFiles[key];
    return '<button type="button" class="photo" data-zoom="'+key+'" aria-haspopup="dialog" aria-label="'+esc(tr(x.label)+' · '+tr('Appuie pour agrandir'))+'"><img src="'+x.path+'" alt=""><b aria-hidden="true">＋</b></button>';
  }
  function show(b){
    const id=b.dataset.help,i=codes.indexOf(b.lang),task=tips[id];
    trigger=b;
    const steps=task.pics.map((pic,n)=>{
      const key=({reports:'ew',skill:'skills'})[pic]||pic;
      const example=importExampleFiles[key];
      const art=pic==='skills'?photo('ew')+photo('skills'):example?photo(key):sketch(pic);
      const label=pic==='skills'?'EW + '+tr(example.label):example?tr(example.label):labels.diagram[i];
      return '<li><div class="visual">'+art+'<span class="num">'+(n+1)+'</span></div><div class="caption"><small>'+esc(label)+'</small>'+esc(task.rows[i][n])+'</div></li>';
    });
    modal.lang=b.lang;
    const pose=id==='spend'?'100% 100%':
      ['history','report','wall','inventory','gear','heroes','drone'].includes(id)?'0 100%':
      ['dashboard','squads','rules'].includes(id)?'0 0':'100% 0';
    modal.innerHTML='<div class="sheet"><div class="top"><span class="owl" aria-hidden="true" style="background-position:'+pose+'"></span><div><small>'+titles[b.lang]+'</small><h2 id="taskTitle">'+esc(title(id,i))+'</h2></div><button type="button" class="exit" aria-label="'+esc(tr('Fermer'))+'" autofocus>×</button></div><ol tabindex="0">'+steps.join('')+'</ol></div>';
    modal.showModal();
    modal.querySelector('.exit').focus();
  }
  window.addEventListener('click',e=>{
    const b=e.target.closest('button.lwHelp');
    if(!b&&!modal.contains(e.target))return;
    e.stopPropagation();
    const zoom=e.target.closest('[data-zoom]');
    if(b)show(b);
    else if(zoom)openImportExample(zoom.dataset.zoom,zoom);
    else if(e.target.closest('.exit'))modal.close();
  },true);
  function helpButton(id,lang){
    const b=document.createElement('button');
    b.type='button';b.className='lwHelp';b.dataset.help=id;b.lang=lang;
    b.innerHTML='<span aria-hidden="true">?</span>';
    b.setAttribute('aria-label',titles[lang]+' · '+title(id,codes.indexOf(lang)));
    b.setAttribute('aria-haspopup','dialog');
    return b;
  }
  document.addEventListener('beforetoggle',e=>{
    if(e.newState!=='open'||!e.target.matches('dialog.spend-dialog'))return;
    const legend=e.target.querySelector('fieldset legend');
    if(legend&&!legend.querySelector('.lwHelp'))legend.append(helpButton('spend',document.documentElement.lang));
  },true);
  // render() calls us before replacing the page. Only annotate the final DOM.
  let revision=0;
  return (tab,lang)=>{
    const current=++revision;
    queueMicrotask(()=>{
      if(current!==revision)return;
      const view=document.querySelector('#view');
      const used=new Set();
      function add(id,targets){
        if(!tips[id]||used.has(id))return;
        const el=targets.map(s=>view.querySelector(s)).find(x=>x&&!x.closest('[hidden]'));
        if(!el)return;
        const b=helpButton(id,lang);
        (el.closest('label,button,a,summary')||el).insertAdjacentElement(el.matches('h2,h3')&&!el.closest('button,summary')?'beforeend':'afterend',b);
        used.add(id);
      }
      add('report',['#brGuide','#brStart']);
      if(view.querySelector('#brScan,#brApply,#brFile')){
        add(brGearOnly?'gear':brSecondary?'heroes':'report',['#brScan','#brApply','#brFile']);
      }
      add('wall',['#wallGuide','#wallStart','#wallApply','#wallFile']);
      add('inventory',['#invStart','#invConfirm','#invFile']);
      add('heroes',['#brSecondaryStart']);
      add('gear',['#brGearStart']);
      add('history',['[data-power-action="wall"]','[data-power-action="apply"]']);
      add('rules',['#export']);
      add('vs',['[data-vs-max="all"]','#vsCalcAlready','#openVSCalculator']);
      add('gorilla',['#overlordToVS','#overlordKind']);
      add('drone',['#droneComponentOCR','#droneChipOCR']);
      add(tab,['h2.module-heading','h2','h3']);
    });
  };
})();
