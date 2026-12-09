// ==========================================================
// METE ERASMUS - SAPIENZA - INGEGNERIA DELL'INFORMAZIONE - Dip. Ingegneria informatica, automatica e gestionale (DIAG)
// ----------------------------------------------------------
// Fonte: database ufficiale Go Erasmus+ Sapienza (ambito=IIIS1).
// Export ufficiale /goerasmus/export. Bando Erasmus+ 2026/27.
// Seed automatico (2026-07-04): 58 destinazioni con posti L/LM.
// Righe riservate SOLO a Phd/Specializzandi escluse (1).
// codiceErasmus = codice Erasmus UFFICIALE dall'export.
// citta = derivata dal token del codice Erasmus (da rifinire in futuro).
// Campi DA ARRICCHIRE col bot: requisitoLingua, scadenzeOspitante (vuoti;
// il riuso in setup-dipartimento.mjs puo' pre-compilarli da altri dipartimenti).
// ==========================================================

var METE = [
  {
    id: "sap-diag-innsbru",
    universita: "MCI - MANAGEMENT CENTER INNSBRUCK G.M.B.H",
    citta: "Innsbru",
    paese: "Austria",
    codiceErasmus: "A  INNSBRU08",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "Christian Napoli",
    posti: [
      { numero: 3, mesi: 6, livello: "L", note: "" },
      { numero: 3, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B2", condizione: "per studenti incoming di livello Bachelor; accettati test standard o test online MCI" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (sem. autunnale)", periodo: "entro 1 aprile" },
        { cosa: "Application (sem. autunnale)", periodo: "entro 1 maggio" },
        { cosa: "Nomination (sem. primaverile)", periodo: "entro 1 ottobre" },
        { cosa: "Application (sem. primaverile)", periodo: "entro 1 novembre" }
      ],
    linkSito: "https://www.mci.edu/de/",
    notePratiche: "Posti totali dell'accordo: 3 (condivisi tra i livelli). Accordo ERA68107. || Lingua: MCI richiede prova di inglese per incoming exchange; per Bachelor il livello e CEFR B2 (TOEFL iBT 75, IELTS 5.5 o equivalenti/test online MCI). Corso di lingua MCI ~100 EUR. [Fonti: scheda destinazione; MCI Incoming Exchange]"
  },
  {
    id: "sap-diag-stpolt",
    universita: "USTP - University of Applied Sciences St. Pölten",
    citta: "St-polt",
    paese: "Austria",
    codiceErasmus: "A  ST-POLT03",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "Christian Napoli",
    posti: [
      { numero: 2, mesi: 6, livello: "L", note: "" },
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Tedesco", livello: "B1", condizione: "per corsi in tedesco" },
        { lingua: "Inglese", livello: "B1", condizione: "per corsi in inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 30 aprile" },
        { cosa: "Nomination (anno accademico)", periodo: "entro 30 aprile" },
        { cosa: "Nomination (primavera)", periodo: "entro 31 ottobre" },
        { cosa: "Application (autunno)", periodo: "entro 15 maggio" },
        { cosa: "Application (anno accademico)", periodo: "entro 15 maggio" },
        { cosa: "Application (primavera)", periodo: "entro 15 novembre" }
      ],
    linkSito: "https://www.ustp.at/de",
    linkCatalogo: "https://www.ustp.at/de/international/incoming-students/kursangebot-fuer-gaststudierende",
    notaDisponibilita: "Access to classes taught in study programmes of USTP might be restricted for incoming exchange students.",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68111."
  },
  {
    id: "sap-diag-innsbru-2",
    universita: "MCI - MANAGEMENT CENTER INNSBRUCK G.M.B.H",
    citta: "Innsbru",
    paese: "Austria",
    codiceErasmus: "A  INNSBRU08",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Tiziana D'Alfonso",
    posti: [
      { numero: 2, mesi: 6, livello: "L", note: "" },
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B2", condizione: "per studenti incoming di livello Bachelor; accettati test standard o test online MCI" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (sem. autunnale)", periodo: "entro 1 aprile" },
        { cosa: "Application (sem. autunnale)", periodo: "entro 1 maggio" },
        { cosa: "Nomination (sem. primaverile)", periodo: "entro 1 ottobre" },
        { cosa: "Application (sem. primaverile)", periodo: "entro 1 novembre" }
      ],
    linkSito: "https://www.mci.edu/de/",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA68106. || Lingua: MCI richiede prova di inglese per incoming exchange; per Bachelor il livello e CEFR B2 (TOEFL iBT 75, IELTS 5.5 o equivalenti/test online MCI). Corso di lingua MCI ~100 EUR. [Fonti: scheda destinazione; MCI Incoming Exchange]"
  },
  {
    id: "sap-diag-namur",
    universita: "UNIVERSITY OF NAMUR",
    citta: "Namur",
    paese: "Belgio",
    codiceErasmus: "B  NAMUR01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0710", nome: "Engineering and engineering trades, not further defined" }],
    coordinatoreCf: "FRANCISCO FACCHINEI",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" },
      { numero: 2, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Francese", livello: "B1", condizione: "per corsi in francese" },
        { lingua: "Inglese", livello: "B1", condizione: "per corsi in inglese" }
      ], fonte: "https://www.unamur.be/sites/default/files/2024-11/factsheet_2024-2025_vf_1.pdf", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autumn term or throughout the academic year)", periodo: "April 30" },
        { cosa: "Nomination (spring term)", periodo: "October 15" },
        { cosa: "Admission application (autumn term or throughout the academic year)", periodo: "May 15" },
        { cosa: "Admission application (spring term)", periodo: "October 31" }
      ],
    linkSito: "https://www.unamur.be/en",
    notaDisponibilita: "In general, all courses are open to exchange students, with the exception of first-year courses, Master's thesis-related courses and some laboratories.",

    linkCatalogo: "https://www.unamur.be/en/international/mobility/in/students-exchange/courses-learning-agreement",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA68120."
  },
  {
    id: "sap-diag-varna",
    universita: "University of Economics - Varna - IKONOMICHESKI UNIVERSITET - VARNA",
    citta: "Varna",
    paese: "Bulgaria",
    codiceErasmus: "BG VARNA04",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "CINZIA DARAIO",
    posti: [
      { numero: 1, mesi: 6, livello: "L", note: "" },
      { numero: 1, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Winter Semester", periodo: "by June 15th 2026" },
        { cosa: "Summer Semester", periodo: "by November 10th 2026" }
      ],
    linkSito: "http://www.ue-varna.bg/en/",
    linkCatalogo: "https://ue-varna.bg/en/p/8629/exchange-opportunities/erasmus/incoming-students",

    notaDisponibilita: "I corsi si svolgono solo se il numero di studenti iscritti è superiore a 6.",

    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA68125. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-diag-tartu",
    universita: "TARTU ULIKOOL",
    citta: "Tartu",
    paese: "Estonia",
    codiceErasmus: "EE TARTU02",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "061", nome: "Information and Communication Technologies (ICTs)" }],
    coordinatoreCf: "GIUSEPPE DE GIACOMO",
    posti: [
      { numero: 1, mesi: 5, livello: "L", note: "" },
      { numero: 1, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B2", condizione: "per studenti non madrelingua inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro fine marzo" },
        { cosa: "Nomination (primavera)", periodo: "entro meta ottobre" },
        { cosa: "Application (autunno)", periodo: "15 marzo - 15 aprile" },
        { cosa: "Application (primavera)", periodo: "1 ottobre - 1 novembre" }
      ],
    linkSito: "https://ut.ee/en",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68232."
  },
  {
    id: "sap-diag-marseil",
    universita: "AIX-MARSEILLE UNIVERSITY (AMU)",
    citta: "Marseil",
    paese: "Francia",
    codiceErasmus: "F  MARSEIL84",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0613", nome: "Software and applications development and analysis" }],
    coordinatoreCf: "DANIELE GORLA",
    posti: [
      { numero: 4, mesi: 9, livello: "L", note: "" },
      { numero: 4, mesi: 9, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Francese", livello: "B1", condizione: "per i corsi in francese" },
        { lingua: "Inglese", livello: "B2", condizione: "per i corsi in inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno/anno intero)", periodo: "1 marzo - 1 aprile" },
        { cosa: "Application (autunno/anno intero)", periodo: "entro 15 aprile" },
        { cosa: "Nomination (primavera)", periodo: "1 settembre - 1 ottobre" },
        { cosa: "Application (primavera)", periodo: "entro 15 ottobre" }
      ],
    linkSito: "https://www.univ-amu.fr/",
    notePratiche: "Posti totali dell'accordo: 4 (condivisi tra i livelli). Accordo ERA68409."
  },
  {
    id: "sap-diag-marseil-2",
    universita: "AIX-MARSEILLE UNIVERSITY (AMU)",
    citta: "Marseil",
    paese: "Francia",
    codiceErasmus: "F  MARSEIL84",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0413", nome: "Management and administration" }],
    coordinatoreCf: "DANIELE GORLA",
    posti: [
      { numero: 2, mesi: 9, livello: "L", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Francese", livello: "B1", condizione: "per i corsi in francese" },
        { lingua: "Inglese", livello: "B2", condizione: "per i corsi in inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno/anno intero)", periodo: "1 marzo - 1 aprile" },
        { cosa: "Application (autunno/anno intero)", periodo: "entro 15 aprile" },
        { cosa: "Nomination (primavera)", periodo: "1 settembre - 1 ottobre" },
        { cosa: "Application (primavera)", periodo: "entro 15 ottobre" }
      ],
    linkSito: "https://www.univ-amu.fr/",
    notePratiche: "Posti dell'accordo: 2. Accordo ERA68404."
  },
  {
    id: "sap-diag-marseil-3",
    universita: "AIX-MARSEILLE UNIVERSITY (AMU)",
    citta: "Marseil",
    paese: "Francia",
    codiceErasmus: "F  MARSEIL84",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "DANIELE GORLA",
    posti: [
      { numero: 2, mesi: 9, livello: "L", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Francese", livello: "B1", condizione: "per i corsi in francese" },
        { lingua: "Inglese", livello: "B2", condizione: "per i corsi in inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno/anno intero)", periodo: "1 marzo - 1 aprile" },
        { cosa: "Application (autunno/anno intero)", periodo: "entro 15 aprile" },
        { cosa: "Nomination (primavera)", periodo: "1 settembre - 1 ottobre" },
        { cosa: "Application (primavera)", periodo: "entro 15 ottobre" }
      ],
    linkSito: "https://www.univ-amu.fr/",
    notePratiche: "Posti dell'accordo: 2. Accordo ERA68403."
  },
  {
    id: "sap-diag-marseil-4",
    universita: "AIX-MARSEILLE UNIVERSITY (AMU)",
    citta: "Marseil",
    paese: "Francia",
    codiceErasmus: "F  MARSEIL84",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0714", nome: "Electronics and automation" }],
    coordinatoreCf: "DANIELE GORLA",
    posti: [
      { numero: 4, mesi: 9, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Francese", livello: "B1", condizione: "per i corsi in francese" },
        { lingua: "Inglese", livello: "B2", condizione: "per i corsi in inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno/anno intero)", periodo: "1 marzo - 1 aprile" },
        { cosa: "Application (autunno/anno intero)", periodo: "entro 15 aprile" },
        { cosa: "Nomination (primavera)", periodo: "1 settembre - 1 ottobre" },
        { cosa: "Application (primavera)", periodo: "entro 15 ottobre" }
      ],
    linkSito: "https://www.univ-amu.fr/",
    notePratiche: "Posti dell'accordo: 4. Accordo ERA68412."
  },
  {
    id: "sap-diag-cergy",
    universita: "ECOLE NATIONALE SUPERIEURE DE L`ELECTRONIQUE ET DE SES APPLICATIONS",
    citta: "Cergy",
    paese: "Francia",
    codiceErasmus: "F  CERGY01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0710", nome: "Engineering and engineering trades, not further defined" }],
    coordinatoreCf: "MARILENA VENDITTELLI",
    posti: [
      { numero: 5, mesi: 12, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Francese", livello: "B1", condizione: "per corsi in francese" },
        { lingua: "Inglese", livello: "B2", condizione: "per corsi in inglese" }
      ], fonte: "https://www.etsit.upm.es/fileadmin/documentos/servicios/internacionales/alumnosETSIT/universidades/Francia/ENSEA_Institutional_Factsheet_2025-2026.pdf", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 1 giugno" },
        { cosa: "Application (autunno)", periodo: "entro 15 giugno" },
        { cosa: "Nomination (primavera)", periodo: "entro 15 ottobre" },
        { cosa: "Application (primavera)", periodo: "entro 31 ottobre" }
      ],
    linkSito: "https://www.ensea.fr/",
    linkCatalogo: "https://www.ensea.fr/sites/default/files/content/pages/documents/2026-08/FAME_Course%20Description_2027.pdf",
    notaDisponibilita: "Corsi in inglese disponibili a livello Master (2° e 3° anno ENSEA); l'insegnamento è principalmente in francese.",
    notePratiche: "Posti dell'accordo: 5. Accordo ERA68241. || Scadenze: basate su 2025/26"
  },
  {
    id: "sap-diag-cergy-2",
    universita: "ECOLE NATIONALE SUPERIEURE DE L`ELECTRONIQUE ET DE SES APPLICATIONS",
    citta: "Cergy",
    paese: "Francia",
    codiceErasmus: "F  CERGY01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0713", nome: "Electricity and energy" }],
    coordinatoreCf: "MARILENA VENDITTELLI",
    posti: [
      { numero: 2, mesi: 12, livello: "L", note: "" },
      { numero: 2, mesi: 12, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Francese", livello: "B1", condizione: "per corsi in francese" },
        { lingua: "Inglese", livello: "B2", condizione: "per corsi in inglese" }
      ], fonte: "https://www.etsit.upm.es/fileadmin/documentos/servicios/internacionales/alumnosETSIT/universidades/Francia/ENSEA_Institutional_Factsheet_2025-2026.pdf", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 1 giugno" },
        { cosa: "Application (autunno)", periodo: "entro 15 giugno" },
        { cosa: "Nomination (primavera)", periodo: "entro 15 ottobre" },
        { cosa: "Application (primavera)", periodo: "entro 31 ottobre" }
      ],
    linkSito: "https://www.ensea.fr/",
    linkCatalogo: "https://www.ensea.fr/sites/default/files/content/pages/documents/2026-08/FAME_Course%20Description_2027.pdf",
    notaDisponibilita: "Corsi in inglese disponibili a livello Master (2° e 3° anno ENSEA); l'insegnamento è principalmente in francese.",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA68242. || Scadenze: basate su 2025/26"
  },
  {
    id: "sap-diag-noisy",
    universita: "ESIEE PARIS [former ECOLE SUPERIEURE D'INGENIEURS EN ELECTROTECHNIQUE ET ELECTRONIQUE]",
    citta: "Noisy",
    paese: "Francia",
    codiceErasmus: "F  NOISY02",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0713", nome: "Electricity and energy" }],
    coordinatoreCf: "MARILENA VENDITTELLI",
    posti: [
      { numero: 1, mesi: 9, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B1", condizione: "richiesto o TOEIC 720 (TOEFL, IELTS accettati)" },
        { lingua: "Francese", livello: "B1", condizione: "opzionale, solo per corsi scelti in francese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (1° semestre / anno intero)", periodo: "1-30 aprile" },
        { cosa: "Application (1° semestre / anno intero)", periodo: "1-31 maggio" },
        { cosa: "Nomination (2° semestre)", periodo: "1-15 ottobre" },
        { cosa: "Application (2° semestre)", periodo: "1-15 novembre" }
      ],
    linkSito: "http://www.esiee.fr",
    linkCatalogo: "https://www.esiee.fr/en/international/exchange-students",
    notaDisponibilita: "La nomina dell'università di origine è obbligatoria prima della registrazione; i programmi e i corsi disponibili vanno confermati con ESIEE Paris.",
    notePratiche: "Posti dell'accordo: 1. Accordo ERA68258."
  },
  {
    id: "sap-diag-nice",
    universita: "UNIVERSITÉ DE CÔTE D'AZUR [former UNIVERSITE DE NICE - SOPHIA ANTIPOLIS - F NICE01]",
    citta: "Nice",
    paese: "Francia",
    codiceErasmus: "F  NICE42",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0714", nome: "Electronics and automation" }],
    coordinatoreCf: "MARILENA VENDITTELLI",
    posti: [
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
    notePratiche: "Posti dell'accordo: 2. Accordo ERA68255. || Scadenze: basate su 2025/26"
  },
  {
    id: "sap-diag-toulous",
    universita: "INSTITUT SUPÉRIEUR DE L'AÉRONAUTIQUE ET DE L'ESPACE [ECOLE NATIONALE SUPERIEURE DE L`AERONAUTIQUE ET DE L`ESPACE] -ISAE",
    citta: "Toulous",
    paese: "Francia",
    codiceErasmus: "F  TOULOUS16",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0716", nome: "Motor vehicles, ships and aircraft" }],
    coordinatoreCf: "MARILENA VENDITTELLI",
    posti: [
      { numero: 2, mesi: 9, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Francese", livello: "B1", condizione: "richiesto" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno)", periodo: "entro aprile" },
        { cosa: "Application (primavera)", periodo: "entro il 15 ottobre" }
      ],
    linkSito: "http://www.supaero.fr",
    notaDisponibilita: "Il programma di ingegneria è interamente insegnato in lingua francese.",

    linkCatalogo: "https://www.isae-supaero.fr/wp-content/uploads/2026/11/2026-27_Offre-de-formation_ISAE-SUPAERO.pdf",
    notePratiche: "Posti dell'accordo: 2. Accordo ERA68279."
  },
  {
    id: "sap-diag-grenobl",
    universita: "Université Grenoble Alpes",
    citta: "Grenobl",
    paese: "Francia",
    codiceErasmus: "F  GRENOBL55",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0714", nome: "Electronics and automation" }],
    coordinatoreCf: "MARILENA VENDITTELLI",
    posti: [
      { numero: 2, mesi: 10, livello: "L", note: "" },
      { numero: 2, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Francese", livello: "B1/B2", condizione: "per mobilita di scambio presso UFR Arts et Sciences Humaines" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno/anno)", periodo: "dal 15 marzo al 30 aprile" },
        { cosa: "Nomination (primavera)", periodo: "dal 30 agosto al 30 settembre" },
        { cosa: "Application (autunno/anno)", periodo: "dal 15 marzo al 30 maggio" },
        { cosa: "Application (primavera)", periodo: "dal 30 agosto al 18 ottobre" }
      ],
    linkSito: "http://www.univ-grenoble-alpes.fr/",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA68246. || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-diag-antony",
    universita: "ENSAE PARIS TECH - ECOLE NATIONALE DE LA STATISTIQUE ET DE L'ADMINISTRATION ECONOMIQUE",
    citta: "Antony",
    paese: "Francia",
    codiceErasmus: "F  ANTONY03",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0710", nome: "Engineering and engineering trades, not further defined" }],
    coordinatoreCf: "CINZIA DARAIO",
    posti: [
      { numero: 2, mesi: 10, livello: "LM", note: "" }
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
    notePratiche: "Posti dell'accordo: 2. Accordo ERA68237."
  },
  {
    id: "sap-diag-grenobl-2",
    universita: "INSTITUT NATIONAL POLYTECHNIQUE DE GRENOBLE",
    citta: "Grenobl",
    paese: "Francia",
    codiceErasmus: "F  GRENOBL22",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0540", nome: "Mathematics and statistics, not further defined" }],
    coordinatoreCf: "ARISTIDIIS ANAGNOSTOPOULOS",
    posti: [
      { numero: 2, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Francese", livello: "B1", condizione: "per corsi in francese" },
        { lingua: "Inglese", livello: "B1", condizione: "per corsi in inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno o intero anno)", periodo: "dal 1 marzo al 1 aprile 2026" }
      ],
    linkSito: "http://www.inpg.fr",
    notaDisponibilita: "Non è possibile seguire corsi presso altre scuole del gruppo Grenoble INP.",

    linkCatalogo: "https://formations.univ-grenoble-alpes.fr/fr/catalogue-de-cours.html",
    notePratiche: "Posti dell'accordo: 2. Accordo ERA68244."
  },
  {
    id: "sap-diag-noisy-2",
    universita: "ESIEE PARIS [former ECOLE SUPERIEURE D'INGENIEURS EN ELECTROTECHNIQUE ET ELECTRONIQUE]",
    citta: "Noisy",
    paese: "Francia",
    codiceErasmus: "F  NOISY02",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0540", nome: "Mathematics and statistics, not further defined" }],
    coordinatoreCf: "ARISTIDIIS ANAGNOSTOPOULOS",
    posti: [
      { numero: 2, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B1", condizione: "richiesto o TOEIC 720 (TOEFL, IELTS accettati)" },
        { lingua: "Francese", livello: "B1", condizione: "opzionale, solo per corsi scelti in francese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (1° semestre / anno intero)", periodo: "1-30 aprile" },
        { cosa: "Application (1° semestre / anno intero)", periodo: "1-31 maggio" },
        { cosa: "Nomination (2° semestre)", periodo: "1-15 ottobre" },
        { cosa: "Application (2° semestre)", periodo: "1-15 novembre" }
      ],
    linkSito: "http://www.esiee.fr",
    linkCatalogo: "https://www.esiee.fr/en/international/exchange-students",
    notaDisponibilita: "La nomina dell'università di origine è obbligatoria prima della registrazione; i programmi e i corsi disponibili vanno confermati con ESIEE Paris.",
    notePratiche: "Posti dell'accordo: 2. L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68256."
  },
  {
    id: "sap-diag-antony-2",
    universita: "ENSAE PARIS TECH - ECOLE NATIONALE DE LA STATISTIQUE ET DE L'ADMINISTRATION ECONOMIQUE",
    citta: "Antony",
    paese: "Francia",
    codiceErasmus: "F  ANTONY03",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0542", nome: "Statistics" }],
    coordinatoreCf: "ARISTIDIIS ANAGNOSTOPOULOS",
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
    notePratiche: "Posti dell'accordo: 1. Accordo ERA68236."
  },
  {
    id: "sap-diag-rennes",
    universita: "ECOLE NATIONALE DE LA STATISTIQUE ET DE L'ANALYSE DE L'INFORMATION",
    citta: "Rennes",
    paese: "Francia",
    codiceErasmus: "F  RENNES32",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0542", nome: "Statistics" }],
    coordinatoreCf: "ARISTIDIIS ANAGNOSTOPOULOS",
    posti: [
      { numero: 3, mesi: 10, livello: "LM", note: "" }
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
    notePratiche: "Posti dell'accordo: 3. Accordo ERA68273."
  },
  {
    id: "sap-diag-paris",
    universita: "Institut Mines Telecom - Telecom Paris Tech",
    citta: "Paris",
    paese: "Francia",
    codiceErasmus: "F  PARIS083",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "ARISTIDIIS ANAGNOSTOPOULOS",
    posti: [
      { numero: 2, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ALL", figli: [
        { lingua: "Francese", livello: "B1", condizione: "minimo per iniziare le lezioni di un programma insegnato in tutto o in parte in francese; B2 fortemente raccomandato" }
      ], fonte: "https://www.telecom-paris.fr/en/international/students/before-your-arrival", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno)", periodo: "da gennaio al 15 aprile" },
        { cosa: "Application (primavera)", periodo: "da aprile al 1 novembre" }
      ],
    linkSito: "https://www.telecom-paris.fr/",
    linkCatalogo: "https://synapses.telecom-paris.fr/catalogue",
    notaDisponibilita: "L'iscrizione ai corsi dipende dalla disponibilità dei posti; alcuni corsi possono non aprire per numero insufficiente di iscritti.",
    notePratiche: "Posti dell'accordo: 2. Accordo ERA68264."
  },
  {
    id: "sap-diag-nantes",
    universita: "Ecole Centrale de Nantes",
    citta: "Nantes",
    paese: "Francia",
    codiceErasmus: "F  NANTES07",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "071", nome: "Engineering and engineering trades" }],
    coordinatoreCf: "CLAUDIA CALIFANO",
    posti: [
      { numero: 4, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Francese", livello: "B1", condizione: "per programma di ingegneria" },
        { lingua: "Inglese", livello: "B2", condizione: "per BSc/MSc" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (intero anno o autunno)", periodo: "entro il 15 maggio" },
        { cosa: "Application (primavera)", periodo: "entro il 31 ottobre" }
      ],
    linkSito: "http://www.ec-nantes.fr",
    notePratiche: "Posti dell'accordo: 4. L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68252."
  },
  {
    id: "sap-diag-lubeck",
    universita: "UNIVERSITAET ZU LUEBECK",
    citta: "Lubeck",
    paese: "Germania",
    codiceErasmus: "D  LUBECK01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "ANDREA VITALETTI",
    posti: [
      { numero: 2, mesi: 6, livello: "L", note: "" },
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (semestre invernale)", periodo: "entro 15 maggio" },
        { cosa: "Application (semestre estivo)", periodo: "entro 15 novembre" }
      ],
    linkSito: "https://www.uni-luebeck.de/universitaet/universitaet.html",
    linkCatalogo: "https://univis.uni-luebeck.de/",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA68162. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-diag-braunsc",
    universita: "TECHNISCHE UNIVERSITÄT CAROLO-WILHELMINA ZU BRAUNSCHWEIG",
    citta: "Braunsc",
    paese: "Germania",
    codiceErasmus: "D  BRAUNSC01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "ANDREA VITALETTI",
    posti: [
      { numero: 3, mesi: 6, livello: "L", note: "" },
      { numero: 3, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Tedesco", livello: "B1", condizione: "livello minimo raccomandato per seguire con profitto" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno)", periodo: "entro 31 maggio" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "https://www.tu-braunschweig.de/",
    linkCatalogo: "https://www.tu-braunschweig.de/studium-lehre/im-studium/lehrveranstaltungen",
    notePratiche: "Posti totali dell'accordo: 3 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68144."
  },
  {
    id: "sap-diag-freibur",
    universita: "ALBERT- LUDWIGS UNIVERSITÄT FREIBURG",
    citta: "Freibur",
    paese: "Germania",
    codiceErasmus: "D  FREIBUR01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "DANIELE NARDI",
    posti: [
      { numero: 1, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Tedesco", livello: "B1", condizione: "raccomandato per studenti Erasmus della Facolta di Giurisprudenza; prova del tedesco puo essere richiesta" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 10 giugno" },
        { cosa: "Application (autunno)", periodo: "entro 15 giugno" },
        { cosa: "Nomination (primavera)", periodo: "entro 25 novembre" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "https://www.uni-freiburg.de/go/erasmus",
    linkCatalogo: "https://uni-freiburg.link/vvz",
    notePratiche: "Posti dell'accordo: 1. L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68154. || Lingua: CEFR non pubblicato ufficialmente || Scadenze: basate su 2025/26"
  },
  {
    id: "sap-diag-staugu",
    universita: "HOCHSCHULE BONN-RHEIN-SIEG",
    citta: "St-augu",
    paese: "Germania",
    codiceErasmus: "D  ST-AUGU02",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "DANIELE NARDI",
    posti: [
      { numero: 2, mesi: 10, livello: "L", note: "" },
      { numero: 2, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 15 maggio" },
        { cosa: "Application (autunno)", periodo: "entro 30 maggio" },
        { cosa: "Nomination (primavera)", periodo: "entro 15 ottobre" },
        { cosa: "Application (primavera)", periodo: "entro 30 ottobre" }
      ],
    linkSito: "https://www.h-brs.de/de",
    linkCatalogo: "https://www.h-brs.de/en/inf/english-study-program",
    notaDisponibilita: "Gli exchange possono scegliere corsi dell'area disciplinare coperta dall'accordo; alcuni corsi possono variare. Per Informatica sono disponibili corsi in inglese, ma l'offerta viene finalizzata a metà luglio (inverno) e a fine gennaio (estate).",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68167. || Lingua: CEFR non pubblicato ufficialmente || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-diag-aachen",
    universita: "RWTH Aachen University [RHEINISCH-WESTFÄLISCHE TECHNISCHE HOCHSCHULE AACHEN]",
    citta: "Aachen",
    paese: "Germania",
    codiceErasmus: "D  AACHEN01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0710", nome: "Engineering and engineering trades, not further defined" }],
    coordinatoreCf: "CINZIA DARAIO",
    posti: [
      { numero: 2, mesi: 10, livello: "L", note: "" },
      { numero: 2, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Tedesco", livello: "B1.1", condizione: "in base alla scelta dei corsi e alla facolta" },
        { lingua: "Inglese", livello: "B2.1", condizione: "in base alla scelta dei corsi e alla facolta" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 31 marzo" },
        { cosa: "Application (autunno)", periodo: "entro 31 maggio" },
        { cosa: "Nomination (primavera)", periodo: "entro 31 ottobre" },
        { cosa: "Application (primavera)", periodo: "entro 31 dicembre" }
      ],
    linkSito: "http://www.rwth-aachen.de",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA68137."
  },
  {
    id: "sap-diag-karlsru",
    universita: "KARLSRUHE INSTITUTE OF TECHNOLOGY (KIT)",
    citta: "Karlsru",
    paese: "Germania",
    codiceErasmus: "D  KARLSRU01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0710", nome: "Engineering and engineering trades, not further defined" }],
    coordinatoreCf: "CINZIA DARAIO",
    posti: [
      { numero: 1, mesi: 5, livello: "L", note: "" },
      { numero: 1, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [],
    linkSito: "http://www.uni-karlsruhe.de",
    linkCatalogo: "https://campus.studium.kit.edu/events/catalog.php",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA68158. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-diag-aachen-2",
    universita: "RWTH Aachen University [RHEINISCH-WESTFÄLISCHE TECHNISCHE HOCHSCHULE AACHEN]",
    citta: "Aachen",
    paese: "Germania",
    codiceErasmus: "D  AACHEN01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "CINZIA DARAIO",
    posti: [
      { numero: 1, mesi: 5, livello: "L", note: "" },
      { numero: 1, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Tedesco", livello: "B1.1", condizione: "in base alla scelta dei corsi e alla facolta" },
        { lingua: "Inglese", livello: "B2.1", condizione: "in base alla scelta dei corsi e alla facolta" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 31 marzo" },
        { cosa: "Application (autunno)", periodo: "entro 31 maggio" },
        { cosa: "Nomination (primavera)", periodo: "entro 31 ottobre" },
        { cosa: "Application (primavera)", periodo: "entro 31 dicembre" }
      ],
    linkSito: "http://www.rwth-aachen.de",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA68135."
  },
  {
    id: "sap-diag-karlsru-2",
    universita: "KARLSRUHE INSTITUTE OF TECHNOLOGY (KIT)",
    citta: "Karlsru",
    paese: "Germania",
    codiceErasmus: "D  KARLSRU01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0542", nome: "Statistics" }],
    coordinatoreCf: "ARISTIDIIS ANAGNOSTOPOULOS",
    posti: [
      { numero: 1, mesi: 6, livello: "L", note: "" },
      { numero: 1, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [],
    linkSito: "http://www.uni-karlsruhe.de",
    linkCatalogo: "https://campus.studium.kit.edu/events/catalog.php",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA68157. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-diag-koln",
    universita: "FACHHOCHSCHULE KÖLN  UNIVERSITY OF APPLIED SCIENCES COLOGNE",
    citta: "Koln",
    paese: "Germania",
    codiceErasmus: "D  KOLN04",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "ARISTIDIIS ANAGNOSTOPOULOS",
    posti: [
      { numero: 2, mesi: 10, livello: "L", note: "" },
      { numero: 2, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Inglese", livello: "B1", condizione: "per corsi in inglese" },
        { lingua: "Tedesco", livello: "B1", condizione: "per corsi in tedesco" }
      ], fonte: "https://www.th-koeln.de/en/international_office/information-for-partners_136227.php", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno)", periodo: "entro 1 maggio" },
        { cosa: "Application (primavera)", periodo: "entro 1 novembre" }
      ],
    linkSito: "http://www.fh-koeln.de",
    notaDisponibilita: "La lingua richiesta deve essere già raggiunta al momento della domanda; alcuni corsi richiedono un livello superiore.",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA68159."
  },
  {
    id: "sap-diag-dortmun",
    universita: "Technische Universität Dortmund",
    citta: "Dortmun",
    paese: "Germania",
    codiceErasmus: "D  DORTMUN01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0710", nome: "Engineering and engineering trades, not further defined" }],
    coordinatoreCf: "ALESSANDRO DE LUCA",
    posti: [
      { numero: 2, mesi: 6, livello: "L", note: "" },
      { numero: 2, mesi: 6, livello: "LM", note: "" }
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
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68148."
  },
  {
    id: "sap-diag-paderbo",
    universita: "UNIVERSITAT PADERBORN",
    citta: "Paderbo",
    paese: "Germania",
    codiceErasmus: "D  PADERBO01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "Christian Napoli",
    posti: [
      { numero: 4, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [],
    linkSito: "https://www.uni-paderborn.de/",
    linkCatalogo: "https://paul.uni-paderborn.de",
    notaDisponibilita: "In generale gli exchange possono scegliere tutti i corsi; l'offerta del semestre successivo viene pubblicata circa due mesi prima dell'inizio delle lezioni (metà gennaio per estate, metà luglio per inverno).",
    notePratiche: "Posti dell'accordo: 4. L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68164. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-diag-wildau",
    universita: "TECHNISCHE HOCHSCHULE WILDAU",
    citta: "Wildau",
    paese: "Germania",
    codiceErasmus: "D  WILDAU01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Riccardo MARZANO",
    posti: [
      { numero: 1, mesi: 5, livello: "L", note: "" },
      { numero: 1, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Tedesco/Inglese", livello: "B1", condizione: "per studenti di livello Bachelor" },
        { lingua: "Tedesco/Inglese", livello: "B2", condizione: "per studenti di livello Master" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (semestre invernale)", periodo: "entro 15 maggio" },
        { cosa: "Application (semestre invernale)", periodo: "entro 1 giugno" },
        { cosa: "Nomination (semestre estivo)", periodo: "entro 15 novembre" },
        { cosa: "Application (semestre estivo)", periodo: "entro 1 dicembre" }
      ],
    linkSito: "https://www.th-wildau.de/",
    linkCatalogo: "https://en.th-wildau.de/study/programmes/",

    notaDisponibilita: "Disponibilità limitata.",

    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA68169."
  },
  {
    id: "sap-diag-ioannin",
    universita: "PANEPISTIMIO IOANNINON",
    citta: "Ioannin",
    paese: "Grecia",
    codiceErasmus: "G  IOANNIN01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0540", nome: "Mathematics and statistics, not further defined" }],
    coordinatoreCf: "ARISTIDIIS ANAGNOSTOPOULOS",
    posti: [
      { numero: 2, mesi: 6, livello: "L", note: "" },
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Inglese", livello: "B2" },
        { lingua: "Greco", livello: "B1" }
      ], fonte: "https://piro.uoi.gr/erasmus/foitites/eiserchomeni-kinitikotita/", verificatoIl: "2026-09-02" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Autumn Semester or Full Year nomination", periodo: "15 June" },
        { cosa: "Spring Semester nomination", periodo: "30 November" },
        { cosa: "Autumn Semester or Full Year application", periodo: "15 July" },
        { cosa: "Spring Semester application", periodo: "31 December" }
      ],
    linkSito: "https://uoi.gr/",
    notaDisponibilita: "Only officially nominated study or placement mobility students may apply for university housing. Cross-department course selection is allowed in exceptional cases and must be approved by the departments involved.",
    linkCatalogo: "https://uoi.gr/featured/idrymatikos-katalogos-mathimaton/",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68287."
  },
  {
    id: "sap-diag-athine",
    universita: "IONIO PANEPISTIMIO",
    citta: "Athine",
    paese: "Grecia",
    codiceErasmus: "G  ATHINE42",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0540", nome: "Mathematics and statistics, not further defined" }],
    coordinatoreCf: "ARISTIDIIS ANAGNOSTOPOULOS",
    posti: [
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Greco", livello: "B1", condizione: "lingua principale di insegnamento ed esame, livello raccomandato" },
        { lingua: "Inglese", livello: "B2", condizione: "seconda lingua, livello richiesto" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 30 maggio" },
        { cosa: "Nomination (primavera)", periodo: "entro 30 ottobre" },
        { cosa: "Application (autunno)", periodo: "entro 30 giugno" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "https://ionio.gr/rc/",
    notePratiche: "Posti dell'accordo: 2. L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68284."
  },
  {
    id: "sap-diag-athine-2",
    universita: "IONIO PANEPISTIMIO",
    citta: "Athine",
    paese: "Grecia",
    codiceErasmus: "G  ATHINE42",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "Ioannis Chatzigiannakis",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" },
      { numero: 2, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Greco", livello: "B1", condizione: "lingua principale di insegnamento ed esame, livello raccomandato" },
        { lingua: "Inglese", livello: "B2", condizione: "seconda lingua, livello richiesto" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 30 maggio" },
        { cosa: "Nomination (primavera)", periodo: "entro 30 ottobre" },
        { cosa: "Application (autunno)", periodo: "entro 30 giugno" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "https://ionio.gr/rc/",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68285."
  },
  {
    id: "sap-diag-ensched",
    universita: "UNIVERSITEIT TWENTE",
    citta: "Ensched",
    paese: "Olanda",
    codiceErasmus: "NL ENSCHED01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0714", nome: "Electronics and automation" }],
    coordinatoreCf: "MARILENA VENDITTELLI",
    posti: [
      { numero: 1, mesi: 5, livello: "L", note: "" },
      { numero: 1, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "1 febbraio - 1 aprile" },
        { cosa: "Application (autunno, studenti EEA)", periodo: "entro 15 maggio" },
        { cosa: "Nomination (primavera)", periodo: "1 luglio - 1 settembre" },
        { cosa: "Application (primavera, studenti EEA)", periodo: "entro 15 ottobre" }
      ],
    linkSito: "http://www.utwente.nl",
    linkCatalogo: "https://www.utwente.nl/en/education/exchange-students/programmes/",

    notaDisponibilita: "È possibile scegliere al massimo un modulo presso una facoltà diversa da quella dello scambio.",

    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA68308. || Lingua: CEFR non pubblicato ufficialmente || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-diag-warszaw",
    universita: "UNIVERSITY OF WARSAW",
    citta: "Warszaw",
    paese: "Polonia",
    codiceErasmus: "PL WARSZAW01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0619", nome: "Information and Communication Technologies (ICTs), not elsewhere classified" }],
    coordinatoreCf: "STEFANO LEONARDI",
    posti: [
      { numero: 1, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese o Polacco", livello: "B2", condizione: "per studenti exchange/incoming" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno/anno)", periodo: "entro 15 maggio" },
        { cosa: "Application (primavera)", periodo: "entro 15 novembre" }
      ],
    linkSito: "http://www.bwz.uw.edu.pl",
    notaDisponibilita: "Bachelor level (3 years) Master level (2 years; 5 years - only in case of Psychology and Law) Doctoral level (3 or 4 years)",
    linkCatalogo: "http://informatorects.uw.edu.pl/en/",
    notePratiche: "Posti dell'accordo: 1. Accordo ERA68342."
  },
  {
    id: "sap-diag-targu",
    universita: "UNIVERSITATEA DE MEDICINA, FARMACIE, STIINTE SI TEHNOLOGIE \"GEORGE EMIL PALADE\" DIN TARGU MURES",
    citta: "Targu",
    paese: "Romania",
    codiceErasmus: "RO TARGU02",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "061", nome: "Information and Communication Technologies (ICTs)" }],
    coordinatoreCf: "DANIELE NARDI",
    posti: [
      { numero: 2, mesi: 6, livello: "L", note: "" },
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B1", condizione: "richiesto per corsi in inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (semestre autunnale)", periodo: "entro 1 giugno" },
        { cosa: "Application (semestre autunnale)", periodo: "entro 15 giugno" },
        { cosa: "Nomination (semestre primaverile)", periodo: "entro 1 novembre" },
        { cosa: "Application (semestre primaverile)", periodo: "entro 15 novembre" }
      ],
    linkSito: "https://umfst.ro/",
    linkCatalogo: "https://www.umfst.ro/home.html",

    notaDisponibilita: "Per il catalogo corsi consultare l'università/facoltà.",

    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68384."
  },
  {
    id: "sap-diag-craiova",
    universita: "UNIVERSITATEA DIN CRAIOVA",
    citta: "Craiova",
    paese: "Romania",
    codiceErasmus: "RO CRAIOVA01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "061", nome: "Information and Communication Technologies (ICTs)" }],
    coordinatoreCf: "MARCO TEMPERINI",
    posti: [
      { numero: 1, mesi: 6, livello: "L", note: "" },
      { numero: 1, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 10 agosto" },
        { cosa: "Application (autunno)", periodo: "entro 10 settembre" },
        { cosa: "Nomination (primavera)", periodo: "entro 10 novembre" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "https://www.ucv.ro/",
    linkCatalogo: "http://www.ucv.ro/international/programe/programe_europene/studenti_incoming.php",

    notaDisponibilita: "Richiesta la nomination dell'università di provenienza per lo scambio Erasmus con UCV.",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA68350. || Lingua: CEFR non pubblicato ufficialmente || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-diag-bucures",
    universita: "UNIVERSITATEA ROMANO AMERICANA",
    citta: "Bucures",
    paese: "Romania",
    codiceErasmus: "RO BUCURES18",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "MARCO TEMPERINI",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" },
      { numero: 2, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B1", condizione: "Livello minimo richiesto per studenti UE/SEE" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (Fall - studenti UE/SEE)", periodo: "entro 15 giugno" },
        { cosa: "Nomination (Spring - studenti UE/SEE)", periodo: "entro 15 novembre" },
        { cosa: "Application (Fall - studenti UE/SEE)", periodo: "entro 1 luglio" },
        { cosa: "Application (Spring - studenti UE/SEE)", periodo: "entro 1 dicembre" }
      ],
    linkSito: "https://www.rau.ro/",
    linkCatalogo: "https://www.rau.ro/wp-content/mydocuments/erasmus/INCOMING%20students/Course%20Catalogue%202021-22%20FINAL.pdf",

    notaDisponibilita: "Students may choose ONLY courses for their cycle (Bachelor / Master)",

    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA68346."
  },
  {
    id: "sap-diag-craiova-2",
    universita: "UNIVERSITATEA DIN CRAIOVA",
    citta: "Craiova",
    paese: "Romania",
    codiceErasmus: "RO CRAIOVA01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "CINZIA DARAIO",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" },
      { numero: 2, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 10 agosto" },
        { cosa: "Application (autunno)", periodo: "entro 10 settembre" },
        { cosa: "Nomination (primavera)", periodo: "entro 10 novembre" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "https://www.ucv.ro/",
    linkCatalogo: "http://www.ucv.ro/international/programe/programe_europene/studenti_incoming.php",

    notaDisponibilita: "Richiesta la nomination dell'università di provenienza per lo scambio Erasmus con UCV.",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA68349. || Lingua: CEFR non pubblicato ufficialmente || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-diag-craiova-3",
    universita: "UNIVERSITATEA DIN CRAIOVA",
    citta: "Craiova",
    paese: "Romania",
    codiceErasmus: "RO CRAIOVA01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0710", nome: "Engineering and engineering trades, not further defined" }],
    coordinatoreCf: "CINZIA DARAIO",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" },
      { numero: 2, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 10 agosto" },
        { cosa: "Application (autunno)", periodo: "entro 10 settembre" },
        { cosa: "Nomination (primavera)", periodo: "entro 10 novembre" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "https://www.ucv.ro/",
    linkCatalogo: "http://www.ucv.ro/international/programe/programe_europene/studenti_incoming.php",

    notaDisponibilita: "Richiesta la nomination dell'università di provenienza per lo scambio Erasmus con UCV.",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA68351. || Lingua: CEFR non pubblicato ufficialmente || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-diag-targu-2",
    universita: "UNIVERSITATEA DE MEDICINA, FARMACIE, STIINTE SI TEHNOLOGIE \"GEORGE EMIL PALADE\" DIN TARGU MURES",
    citta: "Targu",
    paese: "Romania",
    codiceErasmus: "RO TARGU02",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "071", nome: "Engineering and engineering trades" }],
    coordinatoreCf: "CINZIA DARAIO",
    posti: [
      { numero: 1, mesi: 6, livello: "L", note: "" },
      { numero: 1, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B1", condizione: "richiesto per corsi in inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (semestre autunnale)", periodo: "entro 1 giugno" },
        { cosa: "Application (semestre autunnale)", periodo: "entro 15 giugno" },
        { cosa: "Nomination (semestre primaverile)", periodo: "entro 1 novembre" },
        { cosa: "Application (semestre primaverile)", periodo: "entro 15 novembre" }
      ],
    linkSito: "https://umfst.ro/",
    linkCatalogo: "https://www.umfst.ro/home.html",

    notaDisponibilita: "Per il catalogo corsi consultare l'università/facoltà.",

    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68385."
  },
  {
    id: "sap-diag-bucures-2",
    universita: "ACADEMIA DE STUDII ECONOMICE DIN BUCURESTI",
    citta: "Bucures",
    paese: "Romania",
    codiceErasmus: "RO BUCURES04",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0710", nome: "Engineering and engineering trades, not further defined" }],
    coordinatoreCf: "CINZIA DARAIO",
    posti: [
      { numero: 1, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B2", condizione: "consigliato (B1 minimo accettato)" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (semestre autunnale)", periodo: "entro 15 luglio" },
        { cosa: "Application (semestre autunnale)", periodo: "entro 30 luglio" },
        { cosa: "Nomination (semestre primaverile)", periodo: "entro 1 dicembre" },
        { cosa: "Application (semestre primaverile)", periodo: "entro 15 dicembre" }
      ],
    linkSito: "HTTP://WWW.ASE.RO",
    notaDisponibilita: "From our perspective you can choose any courses, from any faculty, year and cycle of studies",

    notePratiche: "Posti dell'accordo: 1. Accordo ERA68345."
  },
  {
    id: "sap-diag-bratisl",
    universita: "COMENIUS UNIVERSITY IN BRATISLAVA",
    citta: "Bratisl",
    paese: "Slovacchia",
    codiceErasmus: "SK BRATISL02",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "061", nome: "Information and Communication Technologies (ICTs)" }],
    coordinatoreCf: "MARCO TEMPERINI",
    posti: [
      { numero: 1, mesi: 6, livello: "L", note: "" },
      { numero: 1, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (semestre autunnale)", periodo: "entro 15 maggio" },
        { cosa: "Application (semestre autunnale)", periodo: "entro 15 giugno" },
        { cosa: "Nomination (semestre primaverile)", periodo: "entro 15 novembre" },
        { cosa: "Application (semestre primaverile)", periodo: "entro 15 dicembre" }
      ],
    linkSito: "http://www..uniba.sk",
    linkCatalogo: "https://uniba.sk/en/international-relations/eninternational-relationserasmus/incoming-students/",

    notaDisponibilita: "Alloggio universitario estremamente limitato; non è assegnato automaticamente agli studenti Erasmus+.",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68357. || Lingua: CEFR non pubblicato ufficialmente || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-diag-malaga",
    universita: "UNIVERSIDAD DE MÁLAGA",
    citta: "Malaga",
    paese: "Spagna",
    codiceErasmus: "E  MALAGA01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "TIZIANA CATARCI",
    posti: [
      { numero: 1, mesi: 10, livello: "L", note: "" },
      { numero: 1, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Spagnolo", livello: "B1", condizione: "raccomandato per seguire i corsi; certificato non richiesto" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "da meta aprile a meta giugno" },
        { cosa: "Application (autunno)", periodo: "selezione insegnamenti da meta luglio a meta settembre" },
        { cosa: "Nomination (primavera)", periodo: "da meta aprile a fine ottobre" },
        { cosa: "Application (primavera)", periodo: "selezione insegnamenti da meta dicembre a meta febbraio" }
      ],
    linkSito: "http://www.uma.es",
    notaDisponibilita: "50% de tus asignaturas deben ser del centro en el que te nominaron",
    linkCatalogo: "https://u.uma.es/h8t/oferta/",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA68203. || Scadenze: UMA fact sheet 2025/26, nomination via Algoria; application operativa tramite selezione insegnamenti in Algoria || Lingua: spagnolo B1 raccomandato, certificato non richiesto || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-diag-malaga-2",
    universita: "UNIVERSIDAD DE MÁLAGA",
    citta: "Malaga",
    paese: "Spagna",
    codiceErasmus: "E  MALAGA01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0714", nome: "Electronics and automation" }],
    coordinatoreCf: "TIZIANA CATARCI",
    posti: [
      { numero: 1, mesi: 10, livello: "L", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Spagnolo", livello: "B1", condizione: "raccomandato per seguire i corsi; certificato non richiesto" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "da meta aprile a meta giugno" },
        { cosa: "Application (autunno)", periodo: "selezione insegnamenti da meta luglio a meta settembre" },
        { cosa: "Nomination (primavera)", periodo: "da meta aprile a fine ottobre" },
        { cosa: "Application (primavera)", periodo: "selezione insegnamenti da meta dicembre a meta febbraio" }
      ],
    linkSito: "http://www.uma.es",
    notaDisponibilita: "50% de tus asignaturas deben ser del centro en el que te nominaron",
    linkCatalogo: "https://u.uma.es/h8t/oferta/",
    notePratiche: "Posti dell'accordo: 1. Accordo ERA68205. || Scadenze: UMA fact sheet 2025/26, nomination via Algoria; application operativa tramite selezione insegnamenti in Algoria || Lingua: spagnolo B1 raccomandato, certificato non richiesto || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-diag-vallado",
    universita: "UNIVERSIDAD EUROPEA MIGUEL DE CERVANTES (U.E.M.C.)",
    citta: "Vallado",
    paese: "Spagna",
    codiceErasmus: "E  VALLADO03",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "ANDREA VITALETTI",
    posti: [
      { numero: 2, mesi: 9, livello: "L", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno)", periodo: "entro 20 giugno" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "http://www.uemc.edu",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notePratiche: "Posti dell'accordo: 2. Accordo ERA68223. || Lingua: CEFR non pubblicato ufficialmente || Lingua: CEFR non trovato in mappature precedenti"
  },
  {
    id: "sap-diag-laspal",
    universita: "UNIVERSIDAD DE LAS PALMAS DE GRAN CANARIA",
    citta: "Las-pal",
    paese: "Spagna",
    codiceErasmus: "E  LAS-PAL01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "ANDREA VITALETTI",
    posti: [
      { numero: 2, mesi: 9, livello: "L", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Spagnolo", livello: "B1", condizione: "richiesto solo per il Degree in Spanish Philology" },
        { lingua: "Spagnolo", livello: "B2", condizione: "richiesto per il corso 44006 Standard Spanish: Techniques of Expression and Comprehension" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno/anno)", periodo: "dal 24 febbraio al 15 maggio 2026" },
        { cosa: "Nomination (primavera)", periodo: "dal 2 ottobre al 10 novembre 2026" },
        { cosa: "Application/documenti (autunno/anno)", periodo: "entro 31 luglio" },
        { cosa: "Application/documenti (primavera)", periodo: "entro 30 gennaio" }
      ],
    linkSito: "http://www.ulpgc.es",
    linkCatalogo: "https://internacional.ulpgc.es/wp-content/uploads/2026/06/Courses-taught-in-English_022026-.pdf",
    notePratiche: "Posti dell'accordo: 2. Accordo ERA68188. || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-diag-zaragoz",
    universita: "UNIVERSIDAD DE ZARAGOZA",
    citta: "Zaragoz",
    paese: "Spagna",
    codiceErasmus: "E  ZARAGOZ01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "DANIELE NARDI",
    posti: [
      { numero: 1, mesi: 10, livello: "L", note: "" },
      { numero: 1, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Spagnolo", livello: "B1", condizione: "livello minimo consigliato/richiesto per seguire le lezioni alla Facolta di Economia e Impresa" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 30 maggio" },
        { cosa: "Application (autunno)", periodo: "entro 16 giugno" },
        { cosa: "Nomination (primavera)", periodo: "entro 20 ottobre" },
        { cosa: "Application (primavera)", periodo: "entro 7 novembre" }
      ],
    linkSito: "HTTP://WWW.UNIZAR.ES",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA68226. || Scadenze: UNIZAR Erasmus incoming 2025/26, nomination 30/5 e 20/10, application 16/6 e 7/11 || Lingua: Facolta di Economia e Impresa indica spagnolo non inferiore a B1 CEFR"
  },
  {
    id: "sap-diag-vallado-2",
    universita: "UNIVERSIDAD EUROPEA MIGUEL DE CERVANTES (U.E.M.C.)",
    citta: "Vallado",
    paese: "Spagna",
    codiceErasmus: "E  VALLADO03",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0719", nome: "Engineering and engineering trades, not elsewhere classified" }],
    coordinatoreCf: "CINZIA DARAIO",
    posti: [
      { numero: 1, mesi: 9, livello: "L", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno)", periodo: "entro 20 giugno" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "http://www.uemc.edu",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notePratiche: "Posti dell'accordo: 1. Accordo ERA68224. || Lingua: CEFR non pubblicato ufficialmente || Lingua: CEFR non trovato in mappature precedenti"
  },
  {
    id: "sap-diag-orebro",
    universita: "ÖREBRO UNIVERSITY",
    citta: "Orebro",
    paese: "Svezia",
    codiceErasmus: "S  OREBRO01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "061", nome: "Information and Communication Technologies (ICTs)" }],
    coordinatoreCf: "ANDREA VITALETTI",
    posti: [
      { numero: 2, mesi: 10, livello: "L", note: "" }
    ],
    requisitoLingua: { op: "ALL", figli: [
        { lingua: "Inglese", livello: "B2", condizione: "per gli studi di scambio" }
      ], fonte: "https://www.oru.se/english/study/exchange-studies/faq-exchange-studies/", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "application window", periodo: "mid-March to mid-April and mid-September to mid-October" }
      ],
    linkSito: "http://www.oru.se/exchange",
    linkCatalogo: "https://www.oru.se/english/study/exchange-studies/courses-for-exchange-students/course-catalogue-for-exchange-students/",
    notaDisponibilita: "Alloggio nel campus garantito agli studenti exchange se la domanda è presentata correttamente entro la scadenza.",
    notePratiche: "Posti dell'accordo: 2. Accordo ERA68354."
  },
  {
    id: "sap-diag-kocaeli",
    universita: "KOCAELI UNIVERSITESI",
    citta: "Kocaeli",
    paese: "Turchia",
    codiceErasmus: "TR KOCAELI02",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "061", nome: "Information and Communication Technologies (ICTs)" }],
    coordinatoreCf: "TIZIANA CATARCI",
    posti: [
      { numero: 2, mesi: 6, livello: "L", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Inglese", livello: "B1", condizione: "lingua di insegnamento" },
        { lingua: "Turco", livello: "B1", condizione: "lingua di insegnamento" }
      ], fonte: "https://api.kocaeli.edu.tr/api/FileOperation?filePath=1031%2FNews%2FFiles%2F2024%2F10%2F20241004_72a53_iiap-leiria01-887.pdf", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 30 giugno" },
        { cosa: "Candidatura (autunno)", periodo: "entro 31 luglio" },
        { cosa: "Nomination (primavera)", periodo: "entro 30 novembre" },
        { cosa: "Candidatura (primavera)", periodo: "entro 31 dicembre" }
      ],
    linkSito: "http://www.kocaeli.edu.tr/",
    notePratiche: "Posti dell'accordo: 2. Accordo ERA68367."
  },
  {
    id: "sap-diag-canakka",
    universita: "CANAKKALE ONSEKIZ MART ÜNIVERSITESI",
    citta: "Canakka",
    paese: "Turchia",
    codiceErasmus: "TR CANAKKA01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0710", nome: "Engineering and engineering trades, not further defined" }],
    coordinatoreCf: "CINZIA DARAIO",
    posti: [
      { numero: 2, mesi: 6, livello: "L", note: "" },
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Inglese", livello: "B2", condizione: "per corsi in inglese" },
        { lingua: "Turco", livello: "B2", condizione: "per corsi in turco" }
      ], fonte: "https://isbirligi.comu.edu.tr/infopack-for-incoming-students/application-first-steps-student-r37.html", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Candidatura (autunno)", periodo: "entro 15 luglio" },
        { cosa: "Candidatura (primavera)", periodo: "entro 15 dicembre" }
      ],
    linkSito: "http://www.comu.edu.tr/en/",
    linkCatalogo: "https://courses.comu.edu.tr/",

    notaDisponibilita: "Gli studenti Erasmus incoming possono scegliere corsi di qualsiasi dipartimento, purché approvati dall'università di provenienza.",

    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68362."
  },
  {
    id: "sap-diag-canakka-2",
    universita: "CANAKKALE ONSEKIZ MART ÜNIVERSITESI",
    citta: "Canakka",
    paese: "Turchia",
    codiceErasmus: "TR CANAKKA01",
    dipartimentoCf: "Ingegneria informatica, automatica e gestionale (DIAG)",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "CINZIA DARAIO",
    posti: [
      { numero: 2, mesi: 6, livello: "L", note: "" },
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: { op: "ANY", figli: [
        { lingua: "Inglese", livello: "B2", condizione: "per corsi in inglese" },
        { lingua: "Turco", livello: "B2", condizione: "per corsi in turco" }
      ], fonte: "https://isbirligi.comu.edu.tr/infopack-for-incoming-students/application-first-steps-student-r37.html", verificatoIl: "2026-12-09" },
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Candidatura (autunno)", periodo: "entro 15 luglio" },
        { cosa: "Candidatura (primavera)", periodo: "entro 15 dicembre" }
      ],
    linkSito: "http://www.comu.edu.tr/en/",
    linkCatalogo: "https://courses.comu.edu.tr/",

    notaDisponibilita: "Gli studenti Erasmus incoming possono scegliere corsi di qualsiasi dipartimento, purché approvati dall'università di provenienza.",

    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA68361."
  }
];
