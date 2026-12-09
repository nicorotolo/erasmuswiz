// ==========================================================
// METE ERASMUS - SAPIENZA - INGEGNERIA DELL'INFORMAZIONE - Dip. di Scienze statistiche
// ----------------------------------------------------------
// Fonte: database ufficiale Go Erasmus+ Sapienza (ambito=STATIS).
// Export ufficiale /goerasmus/export. Bando Erasmus+ 2026/27.
// Seed automatico (2026-07-04): 38 destinazioni con posti L/LM.
// Righe riservate SOLO a Phd/Specializzandi escluse (0).
// codiceErasmus = codice Erasmus UFFICIALE dall'export.
// citta = derivata dal token del codice Erasmus (da rifinire in futuro).
// Campi DA ARRICCHIRE col bot: requisitoLingua, scadenzeOspitante (vuoti;
// il riuso in setup-dipartimento.mjs puo' pre-compilarli da altri dipartimenti).
// ==========================================================

var METE = [
  {
    id: "sap-stat-salzbur",
    universita: "PARIS LODRON UNIVERSITÄT SALZBURG",
    citta: "Salzbur",
    paese: "Austria",
    codiceErasmus: "A  SALZBUR01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0541", nome: "Mathematics" }],
    coordinatoreCf: "DANIELE GORLA",
    posti: [
      { numero: 3, mesi: 8, livello: "L", note: "" },
      { numero: 3, mesi: 8, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Tedesco", livello: "B2", condizione: "per corsi in tedesco" },
        { lingua: "Inglese", livello: "B2", condizione: "per corsi in inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 30 maggio" },
        { cosa: "Nomination (primavera)", periodo: "entro 31 ottobre" },
        { cosa: "Application (autunno)", periodo: "entro 30 giugno" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "https://www.uni-salzburg.at",
    notePratiche: "Posti totali dell'accordo: 3 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68387."
  },
  {
    id: "sap-stat-klagenf",
    universita: "UNIVERSITAT KLAGENFURT",
    citta: "Klagenf",
    paese: "Austria",
    codiceErasmus: "A  KLAGENF01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0541", nome: "Mathematics" }],
    coordinatoreCf: "LUCA TARDELLA",
    posti: [
      { numero: 2, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 31 gennaio" },
        { cosa: "Application (autunno)", periodo: "entro 15 febbraio" },
        { cosa: "Nomination (primavera)", periodo: "entro 15 luglio" },
        { cosa: "Application (primavera)", periodo: "entro 31 luglio" }
      ],
    linkSito: "https://www.aau.at/",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    linkCatalogo: "https://www.aau.at/en/study/courses/",
    notePratiche: "Posti dell'accordo: 2. L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68108. || Scadenze: fact sheet AAU 2026/27 || Lingua: CEFR generale non pubblicato ufficialmente per exchange; verificare requisiti dei singoli corsi || Lingua: CEFR non pubblicato ufficialmente || Lingua: CEFR non trovato in mappature precedenti"
  },
  {
    id: "sap-stat-graz",
    universita: "KARL-FRANZENS UNIVERSITÄT GRAZ",
    citta: "Graz",
    paese: "Austria",
    codiceErasmus: "A  GRAZ01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0311", nome: "Economics" }],
    coordinatoreCf: "CARLO D'IPPOLITI",
    posti: [
      { numero: 1, mesi: 5, livello: "L", note: "" },
      { numero: 1, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Tedesco", livello: "B2", condizione: "raccomandato per seguire pienamente la mobilita" },
        { lingua: "Inglese", livello: "B2", condizione: "per studenti che seguono solo corsi in inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno/anno)", periodo: "entro 15 maggio" },
        { cosa: "Nomination (primavera)", periodo: "entro 15 ottobre" },
        { cosa: "Application (autunno/anno)", periodo: "entro 1 giugno" },
        { cosa: "Application (primavera)", periodo: "entro 1 novembre" }
      ],
    linkSito: "https://INTERNATIONAL.UNI-GRAZ.AT/",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA68105."
  },
  {
    id: "sap-stat-louvain",
    universita: "UNIVERSITE CATHOLIQUE DE LOUVAIN",
    citta: "Louvain",
    paese: "Belgio",
    codiceErasmus: "B  LOUVAIN01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0710", nome: "Engineering and engineering trades, not further defined" }],
    coordinatoreCf: "MARIA BRIGIDA FERRARO",
    posti: [
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B2", condizione: "per seguire i corsi di Economics in inglese; ammessi test o transcript con almeno 3 corsi di economics in inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno/anno intero)", periodo: "entro 30 aprile" },
        { cosa: "Nomination (primavera)", periodo: "entro 31 ottobre" },
        { cosa: "Application (autunno/anno intero)", periodo: "entro 30 maggio" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "https://uclouvain.be/fr/index.html",
    notePratiche: "Posti dell'accordo: 2. Accordo ERA68119. || Lingua: per i Master in Economics e' richiesta prova di capacita di seguire lezioni in inglese, con test almeno CEFR B2 oppure transcript con almeno 3 corsi di economics in inglese. [Fonti: UCLouvain ESL; pagina nomination/application UCLouvain] || Scadenze: LSM fact sheet 2025/26, da confermare per 2026/27 || Lingua: LSM indica CEFR B2 raccomandato in francese o inglese || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-stat-leuven",
    universita: "KATHOLIEKE UNIVERSITEIT LEUVEN",
    citta: "Leuven",
    paese: "Belgio",
    codiceErasmus: "B  LEUVEN01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0542", nome: "Statistics" }],
    coordinatoreCf: "MARIA BRIGIDA FERRARO",
    posti: [
      { numero: 1, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "C1", condizione: "per corsi master/graduate della Faculty of Economics and Business" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (1 sem./anno intero)", periodo: "entro 15 aprile" },
        { cosa: "Nomination (2 semestre)", periodo: "entro 15 settembre" },
        { cosa: "Application (1 sem./anno intero)", periodo: "entro 30 aprile" },
        { cosa: "Application (2 semestre)", periodo: "entro 1 ottobre" }
      ],
    linkSito: "https://www.kuleuven.be/",
    notePratiche: "Posti dell'accordo: 1. Accordo ERA71480. || Lingua: nessun certificato di inglese richiesto, ma e attesa piena padronanza (garantita dall'universita di provenienza). ATTENZIONE: la scheda collegata da Ca' Foscari e della Faculty of Science - verificare i requisiti della facolta di destinazione. Costo vita stimato 1.000-1.350 EUR/mese. [Fonte: scheda destinazione] || Lingua: KU Leuven FEB richiede inglese B2 per corsi bachelor e C1 per corsi master; per questa meta Ca' Foscari il livello indicato e LM. [Fonti: KU Leuven FEB nomination/application; KU Leuven FEB courses]"
  },
  {
    id: "sap-stat-sofia",
    universita: "UNIVERSITY OF NATIONAL AND WORLD ECONOMY",
    citta: "Sofia",
    paese: "Bulgaria",
    codiceErasmus: "BG SOFIA03",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "FIORENZA DERIU",
    posti: [
      { numero: 3, mesi: 5, livello: "L", note: "" },
      { numero: 3, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno/intero anno)", periodo: "entro 30 giugno" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "http://www.unwe.acad.bg",
    linkCatalogo: "https://www.unwe.bg/mobility/en/pages/10639/courses-taught-in-english.html",

    notaDisponibilita: "Alcuni corsi potrebbero subire variazioni all'arrivo essendo opzionali; l'elenco definitivo dei corsi attivi viene fornito 1-2 settimane prima dell'inizio delle lezioni.",

    notePratiche: "Posti totali dell'accordo: 3 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68124. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-stat-sofia-2",
    universita: "UNIVERSITY OF NATIONAL AND WORLD ECONOMY",
    citta: "Sofia",
    paese: "Bulgaria",
    codiceErasmus: "BG SOFIA03",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0311", nome: "Economics" }],
    coordinatoreCf: "FIORENZA DERIU",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" },
      { numero: 2, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno/intero anno)", periodo: "entro 30 giugno" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "http://www.unwe.acad.bg",
    linkCatalogo: "https://www.unwe.bg/mobility/en/pages/10639/courses-taught-in-english.html",

    notaDisponibilita: "Alcuni corsi potrebbero subire variazioni all'arrivo essendo opzionali; l'elenco definitivo dei corsi attivi viene fornito 1-2 settimane prima dell'inizio delle lezioni.",

    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68121. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-stat-sofia-3",
    universita: "UNIVERSITY OF NATIONAL AND WORLD ECONOMY",
    citta: "Sofia",
    paese: "Bulgaria",
    codiceErasmus: "BG SOFIA03",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "FIORENZA DERIU",
    posti: [
      { numero: 3, mesi: 5, livello: "L", note: "" },
      { numero: 3, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno/intero anno)", periodo: "entro 30 giugno" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "http://www.unwe.acad.bg",
    linkCatalogo: "https://www.unwe.bg/mobility/en/pages/10639/courses-taught-in-english.html",

    notaDisponibilita: "Alcuni corsi potrebbero subire variazioni all'arrivo essendo opzionali; l'elenco definitivo dei corsi attivi viene fornito 1-2 settimane prima dell'inizio delle lezioni.",

    notePratiche: "Posti totali dell'accordo: 3 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68122. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-stat-sofia-4",
    universita: "UNIVERSITY OF NATIONAL AND WORLD ECONOMY",
    citta: "Sofia",
    paese: "Bulgaria",
    codiceErasmus: "BG SOFIA03",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0412", nome: "Finance, banking and insurance" }],
    coordinatoreCf: "FIORENZA DERIU",
    posti: [
      { numero: 3, mesi: 5, livello: "L", note: "" },
      { numero: 3, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno/intero anno)", periodo: "entro 30 giugno" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "http://www.unwe.acad.bg",
    linkCatalogo: "https://www.unwe.bg/mobility/en/pages/10639/courses-taught-in-english.html",

    notaDisponibilita: "Alcuni corsi potrebbero subire variazioni all'arrivo essendo opzionali; l'elenco definitivo dei corsi attivi viene fornito 1-2 settimane prima dell'inizio delle lezioni.",

    notePratiche: "Posti totali dell'accordo: 3 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68123. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-stat-limasso",
    universita: "CYPRUS UNIVERISTY OF TECHNOLOGY- TECHNOLOGIKO PANEPISTIMIO KYPROU",
    citta: "Limasso",
    paese: "Cipro",
    codiceErasmus: "CY LIMASSO02",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0540", nome: "Mathematics and statistics, not further defined" }],
    coordinatoreCf: "MARIA BRIGIDA FERRARO",
    posti: [
      { numero: 2, mesi: 6, livello: "L", note: "" },
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Inglese", livello: "B2", condizione: "per l'ammissione ai corsi in inglese" }
      ], fonte: "https://erasmus.cut.ac.cy/about/data-sheet", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 31 maggio" },
        { cosa: "Application (autunno)", periodo: "entro 15 luglio" },
        { cosa: "Nomination (primavera)", periodo: "entro 31 ottobre" },
        { cosa: "Application (primavera)", periodo: "entro 1 dicembre" }
      ],
    linkSito: "https://www.cut.ac.cy/",
    notaDisponibilita: "Lingua di insegnamento greco, con percorsi di studio in inglese pienamente supportati.",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68133."
  },
  {
    id: "sap-stat-helsink",
    universita: "HELSINGIN YLIOPISTO",
    citta: "Helsink",
    paese: "Finlandia",
    codiceErasmus: "SF HELSINK01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0540", nome: "Mathematics and statistics, not further defined" }],
    coordinatoreCf: "LUCA TARDELLA",
    posti: [
      { numero: 1, mesi: 5, livello: "L", note: "" },
      { numero: 1, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B2", condizione: "per studi principalmente in inglese" },
        { lingua: "Finlandese", livello: "B2", condizione: "per studi principalmente in finlandese" },
        { lingua: "Svedese", livello: "B2", condizione: "per studi principalmente in svedese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno/anno)", periodo: "almeno due settimane prima della scadenza di registrazione" },
        { cosa: "Nomination (primavera)", periodo: "almeno due settimane prima della scadenza di registrazione" },
        { cosa: "Application non UE/SEE (autunno/anno)", periodo: "1-15 aprile" },
        { cosa: "Application UE/SEE/Svizzera (autunno/anno)", periodo: "1-15 maggio" },
        { cosa: "Application non UE/SEE (primavera)", periodo: "16-30 settembre" },
        { cosa: "Application UE/SEE/Svizzera (primavera)", periodo: "1-15 ottobre" }
      ],
    linkSito: "https://www.helsinki.fi/en",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA68386."
  },
  {
    id: "sap-stat-paris",
    universita: "L‘INSTITUT AGRO Rennes Angers -INSTITUT NATIONAL D'ENSEIGNEMENT SUPERIEUR POUR L'AGRICULTURE, L'ALIMENTATION ET L'ENVIRONNEMENT - [former F RENNES47]",
    citta: "Paris",
    paese: "Francia",
    codiceErasmus: "F  PARIS487",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0542", nome: "Statistics" }],
    coordinatoreCf: "LUCA TARDELLA",
    posti: [
      { numero: 1, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Francese", livello: "B1", condizione: "per corsi in francese" },
        { lingua: "Inglese", livello: "B2", condizione: "per corsi in inglese" }
      ], fonte: "https://international.institut-agro-rennes-angers.fr/exchange-students", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 15 aprile" },
        { cosa: "Application (autunno)", periodo: "entro 30 aprile" },
        { cosa: "Nomination (primavera)", periodo: "entro 15 ottobre" },
        { cosa: "Application (primavera)", periodo: "entro 31 ottobre" }
      ],
    linkSito: "https://www.institut-agro-rennes-angers.fr/ecole/decouvrir-linstitut-agro-rennes-angers",
    notaDisponibilita: "Sono disponibili liste di corsi in inglese per l'autunno e in francese per autunno e primavera.",
    notePratiche: "Posti dell'accordo: 1. L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68272."
  },
  {
    id: "sap-stat-antony",
    universita: "ENSAE PARIS TECH - ECOLE NATIONALE DE LA STATISTIQUE ET DE L'ADMINISTRATION ECONOMIQUE",
    citta: "Antony",
    paese: "Francia",
    codiceErasmus: "F  ANTONY03",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0540", nome: "Mathematics and statistics, not further defined" }],
    coordinatoreCf: "LUCA TARDELLA",
    posti: [
      { numero: 1, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Francese", livello: "B2", condizione: "per corsi in francese" },
        { lingua: "Inglese", livello: "B2", condizione: "per corsi in inglese" }
      ], fonte: "https://www.ensae.fr/sites/default/files/pages/documents/2026-02/ENSAE%20Paris%20Fact%20sheet%202026-2027.pdf", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 1 giugno" },
        { cosa: "Application (autunno)", periodo: "entro 15 giugno" },
        { cosa: "Nomination (primavera)", periodo: "entro 1 novembre" },
        { cosa: "Application (primavera)", periodo: "entro 15 novembre" }
      ],
    linkSito: "https://www.ensae.fr/",
    linkCatalogo: "https://www.ensae.fr/sites/default/files/actualites/INTERNATIONAL/ENSAE%20Paris%20Fact%20sheet%202026-2027.pdf",
    notaDisponibilita: "I corsi del curriculum ENSAE sono disponibili agli studenti in scambio; la selezione deve essere coerente con il percorso accademico.",
    notePratiche: "Posti dell'accordo: 1. Accordo ERA68235. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-stat-antony-2",
    universita: "ENSAE PARIS TECH - ECOLE NATIONALE DE LA STATISTIQUE ET DE L'ADMINISTRATION ECONOMIQUE",
    citta: "Antony",
    paese: "Francia",
    codiceErasmus: "F  ANTONY03",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0310", nome: "Social and behavioural sciences, not further defined" }],
    coordinatoreCf: "LUCA TARDELLA",
    posti: [
      { numero: 1, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Francese", livello: "B2", condizione: "per corsi in francese" },
        { lingua: "Inglese", livello: "B2", condizione: "per corsi in inglese" }
      ], fonte: "https://www.ensae.fr/sites/default/files/pages/documents/2026-02/ENSAE%20Paris%20Fact%20sheet%202026-2027.pdf", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 1 giugno" },
        { cosa: "Application (autunno)", periodo: "entro 15 giugno" },
        { cosa: "Nomination (primavera)", periodo: "entro 1 novembre" },
        { cosa: "Application (primavera)", periodo: "entro 15 novembre" }
      ],
    linkSito: "https://www.ensae.fr/",
    linkCatalogo: "https://www.ensae.fr/sites/default/files/actualites/INTERNATIONAL/ENSAE%20Paris%20Fact%20sheet%202026-2027.pdf",
    notaDisponibilita: "I corsi del curriculum ENSAE sono disponibili agli studenti in scambio; la selezione deve essere coerente con il percorso accademico.",
    notePratiche: "Posti dell'accordo: 1. Accordo ERA68233. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-stat-vaulxv",
    universita: "ECOLE NATIONALE DES TRAVAUX PUBLICS DE L`ETAT",
    citta: "Vaulx-v",
    paese: "Francia",
    codiceErasmus: "F  VAULX-V02",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0310", nome: "Social and behavioural sciences, not further defined" }],
    coordinatoreCf: "FIORENZA DERIU",
    posti: [
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Francese", livello: "B1", condizione: "per corsi in francese" },
        { lingua: "Inglese", livello: "B2", condizione: "per corsi in inglese; C1 consigliato" }
      ], fonte: "https://www.entpe.fr/sites/default/files/2023-02/ENTPE%20Erasmus%2B%20Information%20Sheet%202023_2024.pdf", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination deadline Autumn Semester", periodo: "April the 1st" },
        { cosa: "Application deadline Autumn Semester", periodo: "June the 30th" },
        { cosa: "Nomination deadline Spring Semester", periodo: "October the 1st" },
        { cosa: "Application deadline Spring Semester", periodo: "November the 30th" }
      ],
    linkSito: "http://www.entpe.fr",
    notaDisponibilita: "La maggior parte dei corsi è in francese; due percorsi in inglese sono riservati a studenti Master e offerti in autunno.",
    notePratiche: "Posti dell'accordo: 2. L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68280."
  },
  {
    id: "sap-stat-paris-2",
    universita: "UNIVERSITÉ PANTHEON-SORBONNE (PARIS I)",
    citta: "Paris",
    paese: "Francia",
    codiceErasmus: "F  PARIS001",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0311", nome: "Economics" }],
    coordinatoreCf: "CARLO D'IPPOLITI",
    posti: [
      { numero: 1, mesi: 5, livello: "L", note: "" },
      { numero: 1, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Francese", livello: "B2", condizione: "B2 nella lingua dei corsi; certificato o lettera di un docente di lingua" },
        { lingua: "Inglese", livello: "B2", condizione: "alcuni corsi in inglese/spagnolo a seconda di ciclo e area" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno/anno intero)", periodo: "entro 15 aprile 2026" },
        { cosa: "Nomination (primavera)", periodo: "entro 1 ottobre 2026" },
        { cosa: "Application (autunno/anno intero)", periodo: "entro 4 maggio 2026" },
        { cosa: "Application (primavera)", periodo: "entro 15 ottobre 2026" }
      ],
    linkSito: "http:/www.univ-paris1.fr",
    notaDisponibilita: "Il n’est pas possible de vous inscrire à Paris 1 Panthéon-Sorbonne pour un semestre, ni en échange, ni en mobilité individuelle. Les admissions des candidatures en mobilité individuelle ne sont valables que pour une année universitaire entière",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68260. || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-stat-rennes",
    universita: "ECOLE NATIONALE DE LA STATISTIQUE ET DE L'ANALYSE DE L'INFORMATION",
    citta: "Rennes",
    paese: "Francia",
    codiceErasmus: "F  RENNES32",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0542", nome: "Statistics" }],
    coordinatoreCf: "AGOSTINO DI CIACCIO",
    posti: [
      { numero: 2, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese (International Track)", livello: "B1", condizione: "B2 fortemente raccomandato; nessun livello minimo di francese" },
        { lingua: "Francese e Inglese (altri indirizzi)", livello: "B1", condizione: "B2 fortemente raccomandato per entrambi" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 15 giugno" },
        { cosa: "Application (autunno)", periodo: "entro 30 giugno" },
        { cosa: "Nomination (primavera)", periodo: "entro 15 novembre" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "https://www.ensai.fr/",
    notaDisponibilita: "A causa di sovrapposizioni d'orario, è generalmente impossibile combinare corsi di programmi o anni diversi; la selezione è limitata alle classi dello specifico track assegnato.",

    linkCatalogo: "https://ensai.fr/en/exchange-students/",
    notePratiche: "Posti dell'accordo: 2. Accordo ERA68274."
  },
  {
    id: "sap-stat-nice",
    universita: "UNIVERSITÉ DE CÔTE D'AZUR [former UNIVERSITE DE NICE - SOPHIA ANTIPOLIS - F NICE01]",
    citta: "Nice",
    paese: "Francia",
    codiceErasmus: "F  NICE42",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0311", nome: "Economics" }],
    coordinatoreCf: "GIULIA ZACCHIA",
    posti: [
      { numero: 2, mesi: 10, livello: "L", note: "" },
      { numero: 2, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Francese", livello: "B2", condizione: "minimo B2 in francese E/O in inglese (test ufficiale o dichiarazione dell'universita di provenienza)" },
        { lingua: "Inglese", livello: "B2", condizione: "minimo B2 in francese E/O in inglese (test ufficiale o dichiarazione dell'universita di provenienza)" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (sem. autunnale)", periodo: "entro 15 maggio" },
        { cosa: "Nomination (sem. primaverile)", periodo: "entro 30 settembre" },
        { cosa: "Application (sem. autunnale)", periodo: "entro 15 giugno" },
        { cosa: "Application (sem. primaverile)", periodo: "entro 31 ottobre" },
        { cosa: "Richiesta alloggio CROUS", periodo: "15 gennaio - 15 maggio (solo online)" }
      ],
    linkSito: "https://univ-cotedazur.fr/",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68253. || Scadenze: basate su 2025/26"
  },
  {
    id: "sap-stat-trier",
    universita: "UNIVERSITÄT TRIER",
    citta: "Trier",
    paese: "Germania",
    codiceErasmus: "D  TRIER01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0542", nome: "Statistics" }],
    coordinatoreCf: "LUCA TARDELLA",
    posti: [
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno)", periodo: "entro 1 giugno" },
        { cosa: "Application (primavera)", periodo: "entro 15 dicembre" }
      ],
    linkSito: "http://www.auslandsamt.uni-trier.de",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notePratiche: "Posti dell'accordo: 2. L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68168. || Lingua: CEFR non pubblicato ufficialmente || Lingua: CEFR non trovato in mappature precedenti"
  },
  {
    id: "sap-stat-dortmun",
    universita: "Technische Universität Dortmund",
    citta: "Dortmun",
    paese: "Germania",
    codiceErasmus: "D  DORTMUN01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0542", nome: "Statistics" }],
    coordinatoreCf: "LUCA TARDELLA",
    posti: [
      { numero: 3, mesi: 6, livello: "L", note: "" },
      { numero: 3, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Tedesco", livello: "B2", condizione: "per seguire corsi in tedesco" }
      ], fonte: "https://physik.tu-dortmund.de/en/international/international-students/exchange-students-with-erasmus/before-the-exchange/", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Wintersemester (Oktober bis Februar)", periodo: "15. Mai" },
        { cosa: "Sommersemester (April bis Juli)", periodo: "15. November" }
      ],
    linkSito: "http://www.tu-dortmund.de",
    linkCatalogo: "https://international.tu-dortmund.de/incomings/austauschstudierende/erasmus/kurse/kurskatalog/",
    notaDisponibilita: "Sono disponibili corsi Master in inglese; i corsi con titolo tedesco nel catalogo LSF sono erogati in tedesco.",
    notePratiche: "Posti totali dell'accordo: 3 (condivisi tra i livelli). Accordo ERA68147."
  },
  {
    id: "sap-stat-frankfu",
    universita: "JOHANN  WOLFGANG GOETHE UNIVERSITÄT",
    citta: "Frankfu",
    paese: "Germania",
    codiceErasmus: "D  FRANKFU01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0310", nome: "Social and behavioural sciences, not further defined" }],
    coordinatoreCf: "FIORENZA DERIU",
    posti: [
      { numero: 1, mesi: 6, livello: "L", note: "" },
      { numero: 1, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Tedesco", livello: "B1", condizione: "per i programmi in tedesco (la firma dell'universita di provenienza vale come conferma del B1)" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (sem. invernale)", periodo: "entro 15 maggio" },
        { cosa: "Nomination (sem. estivo)", periodo: "entro 15 novembre" },
        { cosa: "Application (sem. invernale)", periodo: "entro 15 giugno" },
        { cosa: "Application (sem. estivo)", periodo: "entro 15 dicembre" }
      ],
    linkSito: "http://www.uni-frankfurt.de/international",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA68152."
  },
  {
    id: "sap-stat-essen",
    universita: "UNIVERSITÄT DUISBURG-ESSEN",
    citta: "Essen",
    paese: "Germania",
    codiceErasmus: "D  ESSEN04",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "CARLO D'IPPOLITI",
    posti: [
      { numero: 2, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (semestre invernale)", periodo: "entro 1 maggio" },
        { cosa: "Application (semestre invernale)", periodo: "entro 1 giugno" },
        { cosa: "Nomination (semestre estivo)", periodo: "entro 1 novembre" },
        { cosa: "Application (semestre estivo)", periodo: "entro 1 dicembre" }
      ],
    linkSito: "http://www.uni-duisburg-essen.de/",
    linkCatalogo: "https://www.uni-due.de/international/exchange_students.php",
    notaDisponibilita: "I requisiti linguistici dipendono da facoltà e corsi scelti; il coordinatore di facoltà li comunica dopo la nomination.",
    notePratiche: "Posti dell'accordo: 2. Accordo ERA68151. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-stat-erfurt",
    universita: "UNIVERSITÄT ERFURT",
    citta: "Erfurt",
    paese: "Germania",
    codiceErasmus: "D  ERFURT05",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0310", nome: "Social and behavioural sciences, not further defined" }],
    coordinatoreCf: "CARLO D'IPPOLITI",
    posti: [
      { numero: 3, mesi: 5, livello: "L", note: "" },
      { numero: 3, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Tedesco", livello: "B1", condizione: "per corsi in tedesco" },
        { lingua: "Inglese", livello: "B2", condizione: "per corsi in inglese" }
      ], fonte: "https://www.uni-erfurt.de/fileadmin/Hauptseiten/International/Incoming/Factsheets_Austauschstudium/FACTSHEET_Exchange_Studies_WS26.pdf", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nominierung Wintersemester", periodo: "01.06.2026" },
        { cosa: "Bewerbung Wintersemester", periodo: "01.04. - 15.06.2026" },
        { cosa: "Nominierung Sommersemester", periodo: "15.11.2026" },
        { cosa: "Bewerbung Sommersemester", periodo: "01.10. - 30.11.2026" }
      ],
    linkSito: "http://www.uni-erfurt.de/foreign",
    linkCatalogo: "https://sulwww.uni-erfurt.de/PublicServices/Veranstaltungsverzeichnis/",
    notaDisponibilita: "Die Bachelorstudiengänge in Art , Sports and Music are generally not open to exchange students. Admission to the Master's programme in Public Policy is excluded .",
    notePratiche: "Posti totali dell'accordo: 3 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68149."
  },
  {
    id: "sap-stat-essen-2",
    universita: "UNIVERSITÄT DUISBURG-ESSEN",
    citta: "Essen",
    paese: "Germania",
    codiceErasmus: "D  ESSEN04",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0310", nome: "Social and behavioural sciences, not further defined" }],
    coordinatoreCf: "CARLO D'IPPOLITI",
    posti: [
      { numero: 2, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (semestre invernale)", periodo: "entro 1 maggio" },
        { cosa: "Application (semestre invernale)", periodo: "entro 1 giugno" },
        { cosa: "Nomination (semestre estivo)", periodo: "entro 1 novembre" },
        { cosa: "Application (semestre estivo)", periodo: "entro 1 dicembre" }
      ],
    linkSito: "http://www.uni-duisburg-essen.de/",
    linkCatalogo: "https://www.uni-due.de/international/exchange_students.php",
    notaDisponibilita: "I requisiti linguistici dipendono da facoltà e corsi scelti; il coordinatore di facoltà li comunica dopo la nomination.",
    notePratiche: "Posti dell'accordo: 2. Accordo ERA68150. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-stat-siegen",
    universita: "UNIVERSITAT-GESAMTHOCHSCHULE SIEGEN",
    citta: "Siegen",
    paese: "Germania",
    codiceErasmus: "D  SIEGEN01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0311", nome: "Economics" }],
    coordinatoreCf: "CARLO D'IPPOLITI",
    posti: [
      { numero: 2, mesi: 6, livello: "L", note: "" },
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Tedesco", livello: "B2", condizione: "per la maggior parte dei programmi" },
        { lingua: "Inglese", livello: "B2", condizione: "per la maggior parte dei programmi" }
      ], fonte: "https://www.uni-siegen.de/incoming/exchange/program/downloads/dokumente/application_guide_%28english%29.pdf", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (semestre invernale)", periodo: "entro 15 aprile" },
        { cosa: "Application (semestre invernale)", periodo: "entro 15 maggio" },
        { cosa: "Nomination (semestre estivo)", periodo: "entro 15 ottobre" },
        { cosa: "Application (semestre estivo)", periodo: "entro 15 novembre" }
      ],
    linkSito: "https://www.uni-siegen.de/start/",
    linkCatalogo: "https://unisono.uni-siegen.de",

    notaDisponibilita: "Il catalogo dei corsi del semestre viene pubblicato circa 10 settimane prima dell'inizio: verificare l'offerta prima della partenza.",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68165."
  },
  {
    id: "sap-stat-bremen",
    universita: "UNIVERSITÄT BREMEN",
    citta: "Bremen",
    paese: "Germania",
    codiceErasmus: "D  BREMEN01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0540", nome: "Mathematics and statistics, not further defined" }],
    coordinatoreCf: "MARIA BRIGIDA FERRARO",
    posti: [
      { numero: 2, mesi: 10, livello: "L", note: "" },
      { numero: 2, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Tedesco/Inglese", livello: "B2", condizione: "raccomandato per la lingua di insegnamento" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 31 maggio" },
        { cosa: "Application (autunno)", periodo: "entro 30 giugno" },
        { cosa: "Nomination (primavera)", periodo: "entro 30 novembre" },
        { cosa: "Application (primavera)", periodo: "entro 31 dicembre" }
      ],
    linkSito: "https://www.uni-bremen.de/",
    linkCatalogo: "https://www.uni-bremen.de/en/studies/starting-your-studies/course-catalog",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA68146."
  },
  {
    id: "sap-stat-athine",
    universita: "ETHNIKÒ KAI KAPODISTRIAKÒ PANEPISTIMIO ATHINÒN -National and Kapodistrian University of Athens -NKUA",
    citta: "Athine",
    paese: "Grecia",
    codiceErasmus: "G  ATHINE01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "DANIELE GORLA",
    posti: [
      { numero: 2, mesi: 10, livello: "L", note: "" },
      { numero: 2, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Greco", livello: "B2", condizione: "requisito minimo in greco o inglese definito negli accordi bilaterali" },
        { lingua: "Inglese", livello: "B2", condizione: "requisito minimo in greco o inglese definito negli accordi bilaterali" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 15 maggio 2026" },
        { cosa: "Nomination (primavera)", periodo: "entro 15 ottobre 2026" },
        { cosa: "Application (autunno)", periodo: "15 aprile-15 giugno 2026" },
        { cosa: "Application (primavera)", periodo: "15 settembre-15 novembre 2026" }
      ],
    linkSito: "http://www.uoa.gr/socrates-erasmus",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68413."
  },
  {
    id: "sap-stat-egaleo",
    universita: "PANEPISTIMIO DYTIKIS ATTIKIS",
    citta: "Egaleo",
    paese: "Grecia",
    codiceErasmus: "G  EGALEO02",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0541", nome: "Mathematics" }],
    coordinatoreCf: "CARLO D'IPPOLITI",
    posti: [
      { numero: 2, mesi: 6, livello: "L", note: "" },
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B2", condizione: "per la mobilita Erasmus+ incoming" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno)", periodo: "15 maggio - 30 giugno 2026" },
        { cosa: "Application (primavera)", periodo: "16 novembre 2026 - 6 gennaio 2027" }
      ],
    linkSito: "https://www.uniwa.gr/en/",
    linkCatalogo: "https://erasmus.uniwa.gr/en/erasmus/course-catalogue/",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA71552."
  },
  {
    id: "sap-stat-opole",
    universita: "Uniwersitet Opolski",
    citta: "Opole",
    paese: "Polonia",
    codiceErasmus: "PL OPOLE01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0311", nome: "Economics" }],
    coordinatoreCf: "FIORENZA DERIU",
    posti: [
      { numero: 1, mesi: 5, livello: "L", note: "" },
      { numero: 1, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Inglese", livello: "B1", condizione: "salvo madrelingua inglesi e studenti dei dipartimenti di lingua inglese" }
      ], fonte: "https://erasmusplus.uni.opole.pl/before-arrival/", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 15 maggio" },
        { cosa: "Nomination (primavera)", periodo: "entro 15 ottobre" }
      ],
    linkSito: "https://uni.opole.pl/",
    linkCatalogo: "https://usosweb.uni.opole.pl/kontroler.php?_action=katalog2%2Fprzedmioty%2FszukajPrzedmiotu&cp_cdydsDisplayLevel=2&cp_showDescriptions=0&cp_showGroupsColumn=0&f_tylkoWRejestracji=0&grupaKod=0000-DWZ&jed_org_kod=00000000&kierujNaPlanyGrupy=0&method=faculty_groups",
    notaDisponibilita: "L'offerta corsi è nel sistema USOS; l'ateneo avverte che l'elenco può cambiare e alcuni corsi potrebbero non essere disponibili.",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA68336."
  },
  {
    id: "sap-stat-opole-2",
    universita: "Uniwersitet Opolski",
    citta: "Opole",
    paese: "Polonia",
    codiceErasmus: "PL OPOLE01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0542", nome: "Statistics" }],
    coordinatoreCf: "FIORENZA DERIU",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" },
      { numero: 2, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Inglese", livello: "B1", condizione: "salvo madrelingua inglesi e studenti dei dipartimenti di lingua inglese" }
      ], fonte: "https://erasmusplus.uni.opole.pl/before-arrival/", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 15 maggio" },
        { cosa: "Nomination (primavera)", periodo: "entro 15 ottobre" }
      ],
    linkSito: "https://uni.opole.pl/",
    linkCatalogo: "https://usosweb.uni.opole.pl/kontroler.php?_action=katalog2%2Fprzedmioty%2FszukajPrzedmiotu&cp_cdydsDisplayLevel=2&cp_showDescriptions=0&cp_showGroupsColumn=0&f_tylkoWRejestracji=0&grupaKod=0000-DWZ&jed_org_kod=00000000&kierujNaPlanyGrupy=0&method=faculty_groups",
    notaDisponibilita: "L'offerta corsi è nel sistema USOS; l'ateneo avverte che l'elenco può cambiare e alcuni corsi potrebbero non essere disponibili.",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA68337."
  },
  {
    id: "sap-stat-sevilla",
    universita: "UNIVERSIDAD DE SEVILLA",
    citta: "Sevilla",
    paese: "Spagna",
    codiceErasmus: "E  SEVILLA01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0542", nome: "Statistics" }],
    coordinatoreCf: "FIORENZA DERIU",
    posti: [
      { numero: 1, mesi: 10, livello: "L", note: "" },
      { numero: 1, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Spagnolo", livello: "B1", condizione: "minimo richiesto; B2 fortemente raccomandato - le lezioni sono in spagnolo" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination/Application (autunno/anno intero)", periodo: "2 marzo - 30 giugno 2026" },
        { cosa: "Nomination/Application (primavera)", periodo: "15 settembre - 29 novembre 2025 (ultimo periodo ufficiale pubblicato nella factsheet generale)" }
      ],
    linkSito: "HTTP://WWW.US.ES",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA68214. || Lingua: CEFR non pubblicato ufficialmente || Scadenze: basate su 2025/26"
  },
  {
    id: "sap-stat-madrid",
    universita: "UNIVERSIDAD COMPLUTENSE DE MADRID",
    citta: "Madrid",
    paese: "Spagna",
    codiceErasmus: "E  MADRID03",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0541", nome: "Mathematics" }],
    coordinatoreCf: "MARIA BRIGIDA FERRARO",
    posti: [
      { numero: 1, mesi: 10, livello: "L", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Spagnolo", livello: "B1", condizione: "per corsi di laurea" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno/anno intero)", periodo: "dal 15 marzo al 15 maggio" },
        { cosa: "Application (autunno/anno intero)", periodo: "dal 1 aprile al 31 maggio" },
        { cosa: "Nomination (primavera)", periodo: "dal 1 settembre al 15 novembre" },
        { cosa: "Application (primavera)", periodo: "dal 15 settembre al 20 novembre" }
      ],
    linkSito: "HTTP://WWW.UCM.ES",
    notePratiche: "Posti dell'accordo: 1. Accordo ERA68191."
  },
  {
    id: "sap-stat-oviedo",
    universita: "UNIVERSIDAD DE OVIEDO",
    citta: "Oviedo",
    paese: "Spagna",
    codiceErasmus: "E  OVIEDO01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0540", nome: "Mathematics and statistics, not further defined" }],
    coordinatoreCf: "MARIA BRIGIDA FERRARO",
    posti: [
      { numero: 5, mesi: 10, livello: "L", note: "" },
      { numero: 5, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Spagnolo", livello: "B2", condizione: "fortemente raccomandato per studenti Erasmus incoming undergraduate" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno/anno)", periodo: "entro 30 maggio" },
        { cosa: "Nomination (primavera)", periodo: "entro 30 novembre" },
        { cosa: "Documentazione/application (autunno/anno)", periodo: "entro 30 giugno" },
        { cosa: "Documentazione/application (primavera)", periodo: "entro 15 dicembre" }
      ],
    linkSito: "http://WWW.UNIOVI.ES/",
    linkCatalogo: "https://www.uniovi.es/estudia/idiomas/asignaturasingles",
    notePratiche: "Posti totali dell'accordo: 5 (condivisi tra i livelli). Accordo ERA68208. || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-stat-lugano",
    universita: "UNIVERSITA DELLA SVIZZERA ITALIANA (USI)",
    citta: "Lugano",
    paese: "Svizzera",
    codiceErasmus: "CH LUGANO01",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0542", nome: "Statistics" }],
    coordinatoreCf: "LUCA TARDELLA",
    posti: [
      { numero: 1, mesi: 6, livello: "L", note: "" },
      { numero: 1, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Italiano", livello: "B2", condizione: "per corsi in italiano" },
        { lingua: "Inglese", livello: "B2", condizione: "per corsi in inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 1 maggio" },
        { cosa: "Application (autunno)", periodo: "entro 15 maggio" },
        { cosa: "Nomination (primavera)", periodo: "entro 31 ottobre" },
        { cosa: "Application (primavera)", periodo: "entro 15 novembre" }
      ],
    linkSito: "http://www.relint.usi.ch",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA68129."
  },
  {
    id: "sap-stat-istanbu",
    universita: "ISTANBUL TICARET UNIVERSITESI (ISTANBUL COMMERCE UNIVERSITY)",
    citta: "Istanbu",
    paese: "Turchia",
    codiceErasmus: "TR ISTANBU10",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0542", nome: "Statistics" }],
    coordinatoreCf: "LUCA TARDELLA",
    posti: [
      { numero: 1, mesi: 6, livello: "L", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Inglese", livello: "B2", condizione: "certificato linguistico richiesto per l'application incoming" }
      ], fonte: "https://erasmusoffice.ticaret.edu.tr/erasmus-2/how-to-apply/", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 1 luglio" },
        { cosa: "Application (autunno)", periodo: "entro 15 luglio" },
        { cosa: "Nomination (primavera)", periodo: "entro 15 novembre" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "http://www.iticu.edu.tr/english/eng_index.htm",
    notePratiche: "Posti dell'accordo: 1. Accordo ERA68365."
  },
  {
    id: "sap-stat-ankara",
    universita: "HACETTEPE ÜNIVERSITESI",
    citta: "Ankara",
    paese: "Turchia",
    codiceErasmus: "TR ANKARA03",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0542", nome: "Statistics" }],
    coordinatoreCf: "LUCA TARDELLA",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B1", condizione: "per mobilita studenti; indicato come B1/2 nel documento" },
        { lingua: "Turco", livello: "B2", condizione: "per mobilita studenti; indicato come B2/C1 nel documento" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 15 luglio" },
        { cosa: "Application (autunno)", periodo: "entro 15 agosto" },
        { cosa: "Nomination (primavera)", periodo: "entro 15 novembre" },
        { cosa: "Application (primavera)", periodo: "entro 15 dicembre" }
      ],
    linkSito: "http://akts.hacettepe.edu.tr/",
    linkCatalogo: "https://bilsis.hacettepe.edu.tr/oibs/bologna/",
    notePratiche: "Posti dell'accordo: 2. Accordo ERA68359. || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-stat-istanbu-2",
    universita: "MIMAR SINAN GUZEL SANATLAR UNIVERSITESI   [MIMAR SINAN FINE ARTS UNIVERSITY]",
    citta: "Istanbu",
    paese: "Turchia",
    codiceErasmus: "TR ISTANBU06",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "0542", nome: "Statistics" }],
    coordinatoreCf: "FIORENZA DERIU",
    posti: [
      { numero: 3, mesi: 6, livello: "L", note: "" },
      { numero: 3, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nominations AUTUMN and Full Year", periodo: "1 April" },
        { cosa: "Nominations SPRING", periodo: "1 November" },
        { cosa: "Application AUTUMN and Full Year", periodo: "15 May" },
        { cosa: "Application SPRING", periodo: "1 December" }
      ],
    linkSito: "https://msgsu.edu.tr/",
    linkCatalogo: "https://msgsuedutr-my.sharepoint.com/%3Ax%3A/g/personal/ebru_bogenc_sasa_msgsu_edu_tr/IQBiDsooNVGJTK8JCpE0pE8dAZP6ltTdeZtoPKJc4lp4YqE?e=JrRLU0",
    notaDisponibilita: "Verificare la lista dei corsi con il coordinatore dipartimentale prima di predisporre l'OLA.",
    notePratiche: "Posti totali dell'accordo: 3 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68364. || Lingua: CEFR non pubblicato ufficialmente || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-stat-istanbu-3",
    universita: "ISTANBUL TEKNIK ÜNIVERSITESI",
    citta: "Istanbu",
    paese: "Turchia",
    codiceErasmus: "TR ISTANBU04",
    dipartimentoCf: "Scienze statistiche",
    areeDisciplinari: [{ codice: "041", nome: "Business and administration" }],
    coordinatoreCf: "MARCELLA CORSI",
    posti: [
      { numero: 3, mesi: 5, livello: "L", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Inglese", livello: "B1", condizione: "per studenti exchange incoming" }
      ], fonte: "https://erasmus.itu.edu.tr/incoming-student-staff/ka131-program-countries/student-mobility-for-studies/application-procedure", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination Deadlines: Fall Semester / Full Year", periodo: "01 May" },
        { cosa: "Nomination Deadlines: Spring Semester", periodo: "01 November" },
        { cosa: "Application Deadlines: Fall Semester / Full Year", periodo: "01 June" },
        { cosa: "Application Deadlines: Spring Semester", periodo: "01 December" }
      ],
    linkSito: "https://www.itu.edu.tr/",
    linkCatalogo: "https://global.itu.edu.tr/students/international-programs/global-exchange-students",

    notaDisponibilita: "Gli studenti Erasmus devono scegliere corsi in inglese; i codici dei corsi in inglese terminano con “E”.",
    notePratiche: "Posti dell'accordo: 3. Accordo ERA68363."
  }
];
