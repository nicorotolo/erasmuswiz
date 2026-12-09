// ==========================================================
// METE ERASMUS - SAPIENZA - POLO DI LATINA
// ----------------------------------------------------------
// Fonte: database ufficiale Go Erasmus+ Sapienza (ambito=POLAT).
// Export ufficiale /goerasmus/export. Bando Erasmus+ 2026/27.
// Seed automatico (2026-07-04): 33 destinazioni con posti L/LM.
// Righe riservate SOLO a Phd/Specializzandi escluse (0).
// codiceErasmus = codice Erasmus UFFICIALE dall'export.
// citta = derivata dal token del codice Erasmus (da rifinire in futuro).
// Campi DA ARRICCHIRE col bot: requisitoLingua, scadenzeOspitante (vuoti;
// il riuso in setup-dipartimento.mjs puo' pre-compilarli da altri dipartimenti).
// ==========================================================

var METE = [
  {
    id: "sap-polat-zagreb",
    universita: "SVEUCILIŠTE U ZAGREBU - UNIVERSITY OF ZAGREB",
    citta: "Zagreb",
    paese: "Croazia",
    codiceErasmus: "HR ZAGREB01",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Maurizio ORLANDI",
    posti: [
      { numero: 6, mesi: 5, livello: "L", note: "" },
      { numero: 6, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B2", condizione: "per corsi in inglese" },
        { lingua: "Croato", livello: "B2", condizione: "per corsi in croato" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 1 maggio" },
        { cosa: "Application (autunno)", periodo: "entro 15 maggio" },
        { cosa: "Nomination (primavera)", periodo: "entro 1 novembre" },
        { cosa: "Application (primavera)", periodo: "entro 15 novembre" }
      ],
    linkSito: "http://international.unizg.hr/relations",
    notePratiche: "Posti totali dell'accordo: 6 (condivisi tra i livelli). Accordo ERA69658."
  },
  {
    id: "sap-polat-brest",
    universita: "BREST BUSINESS SCHOOL/ECOLE SUPERIEURE DE COMMERCE DE BREST",
    citta: "Brest",
    paese: "Francia",
    codiceErasmus: "F  BREST29",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Maurizio ORLANDI",
    posti: [
      { numero: 2, mesi: 6, livello: "L", note: "" },
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [],
    linkSito: "https://brest-bs.com/",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA69657. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-polat-munster",
    universita: "UNIVERSITÄT MÜNSTER",
    citta: "Munster",
    paese: "Germania",
    codiceErasmus: "D  MUNSTER01",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "CRISTINA SIMONE",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" },
      { numero: 2, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Tedesco", livello: "B1", condizione: "minimo per corsi in tedesco; alcune facolta, es. German Philology, possono avere requisiti superiori" },
        { lingua: "Inglese", livello: "B2", condizione: "minimo per corsi in inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno)", periodo: "entro 1 giugno" },
        { cosa: "Application (primavera)", periodo: "entro 1 dicembre" }
      ],
    linkSito: "http://www.uni-muenster.de/",
    linkCatalogo: "https://studium.uni-muenster.de/qisserver/rds?state=wtree&search=1&category=veranstaltung.browse&navigationPosition=lectures%2Clectureindex&breadcrumb=lectureindex&topitem=lectures&subitem=lectureindex&noDBAction=y&init=y",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA69640. || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-polat-nurnber",
    universita: "TECHNISCHE HOCHSCHULE NURNBERG GEORG SIMON OHM",
    citta: "Nurnber",
    paese: "Germania",
    codiceErasmus: "D  NURNBER02",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Bernardino QUATTROCIOCCHI",
    posti: [
      { numero: 3, mesi: 5, livello: "L", note: "" },
      { numero: 3, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Bewerbungsfristen: Wintersemester 2026/27", periodo: "15. Mai 2026" },
        { cosa: "Bewerbungsfristen: Sommersemester 2027", periodo: "15. November 2026" }
      ],
    linkSito: "https://www.th-nuernberg.de/",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    linkCatalogo: "https://www.th-nuernberg.de/fileadmin/zentrale-einrichtungen/ois/ias_dokumente/Course_Catalogue_WiSe_2026_27.pdf",
    notePratiche: "Posti totali dell'accordo: 3 (condivisi tra i livelli). Accordo ERA69641. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-polat-nurnber-2",
    universita: "TECHNISCHE HOCHSCHULE NURNBERG GEORG SIMON OHM",
    citta: "Nurnber",
    paese: "Germania",
    codiceErasmus: "D  NURNBER02",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Bernardino QUATTROCIOCCHI",
    posti: [
      { numero: 2, mesi: 6, livello: "L", note: "" },
      { numero: 2, mesi: 6, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Bewerbungsfristen: Wintersemester 2026/27", periodo: "15. Mai 2026" },
        { cosa: "Bewerbungsfristen: Sommersemester 2027", periodo: "15. November 2026" }
      ],
    linkSito: "https://www.th-nuernberg.de/",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    linkCatalogo: "https://www.th-nuernberg.de/fileadmin/zentrale-einrichtungen/ois/ias_dokumente/Course_Catalogue_WiSe_2026_27.pdf",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA69642. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-polat-clausth",
    universita: "TECHNISCHE UNIVERSITAT CLAUSTHAL",
    citta: "Clausth",
    paese: "Germania",
    codiceErasmus: "D  CLAUSTH01",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0710", nome: "Engineering and engineering trades, not further defined" }],
    coordinatoreCf: "Alberto Budoni",
    posti: [
      { numero: 1, mesi: 3, livello: "L", note: "" },
      { numero: 1, mesi: 3, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [],
    linkSito: "https://www.tu-clausthal.de/",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA69639. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-polat-warszaw",
    universita: "Wyzsza Szkola Ekologii i Zarzadzania w Warszawie",
    citta: "Warszaw",
    paese: "Polonia",
    codiceErasmus: "PL WARSZAW41",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "FRANCESCO MERCURI",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" },
      { numero: 2, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [],
    linkSito: "http://eng.wseiz.pl/",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA69664. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-polat-katowic",
    universita: "UNIWERSYTET EKONOMICZNY W KATOWICACH",
    citta: "Katowic",
    paese: "Polonia",
    codiceErasmus: "PL KATOWIC02",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "FRANCESCO MERCURI",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" },
      { numero: 2, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B2", condizione: "per tutti i corsi in inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 14 maggio" },
        { cosa: "Application (autunno)", periodo: "entro 31 maggio" },
        { cosa: "Nomination (primavera)", periodo: "entro 14 ottobre" },
        { cosa: "Application (primavera)", periodo: "entro 31 ottobre" }
      ],
    linkSito: "http://www.ue.katowice.pl",
    linkCatalogo: "https://www.ue.katowice.pl/en/exchange-students/study-offer.html",

    notaDisponibilita: "I candidati devono scegliere materie corrispondenti al proprio ciclo di studio (Bachelor o Master).",

    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA69663."
  },
  {
    id: "sap-polat-warszaw-2",
    universita: "Wyzsza Szkola Ekologii i Zarzadzania w Warszawie",
    citta: "Warszaw",
    paese: "Polonia",
    codiceErasmus: "PL WARSZAW41",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0710", nome: "Engineering and engineering trades, not further defined" }],
    coordinatoreCf: "Giuseppe BONIFAZI",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" },
      { numero: 2, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [],
    linkSito: "http://eng.wseiz.pl/",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA69665. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-polat-wroclaw",
    universita: "UNIWERSYTET EKONOMICZNY WE WROCLAWIU",
    citta: "Wroclaw",
    paese: "Polonia",
    codiceErasmus: "PL WROCLAW03",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Annamaria Tarola",
    posti: [
      { numero: 4, mesi: 5, livello: "L", note: "" },
      { numero: 4, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [],
    linkSito: "https://www.ue.wroc.pl/",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    linkCatalogo: "https://ue.e-sylabus.pl/ForStudents",
    notaDisponibilita: "Participation is limited to free slots in existing groups for regular WUEB students.",
    notePratiche: "Posti totali dell'accordo: 4 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA69666. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-polat-porto",
    universita: "INSTITUTO POLITECNICO DO PORTO",
    citta: "Porto",
    paese: "Portogallo",
    codiceErasmus: "P  PORTO05",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "MARCO TEMPERINI",
    posti: [
      { numero: 1, mesi: 6, livello: "L", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Portoghese", livello: "B2", condizione: "per studiare in portoghese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (1° semestre / intero anno) presso ISEP", periodo: "dal 1 aprile al 15 maggio" },
        { cosa: "Application (1° semestre / intero anno) presso ISEP", periodo: "entro 15 giugno" },
        { cosa: "Nomination (2° semestre) presso ISEP", periodo: "dal 1 settembre al 15 ottobre" },
        { cosa: "Application (2° semestre) presso ISEP", periodo: "entro 15 novembre" }
      ],
    linkSito: "https://www.ipp.pt/",
    linkCatalogo: "http://www.isep.ipp.pt/Page/ViewPage/MOBILITYSTUDENTSACADEMICOFFER",

    notaDisponibilita: "Se si desidera studiare in portoghese, è richiesta la conoscenza nativa o un livello minimo B2.",

    notePratiche: "Posti dell'accordo: 1. Accordo ERA69662."
  },
  {
    id: "sap-polat-skopje",
    universita: "Univerzitet za Turizam i Menagment vo Skopje",
    citta: "Skopje",
    paese: "Macedonia del Nord",
    codiceErasmus: "MK SKOPJE15",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Giulia ROTUNDO",
    posti: [
      { numero: 4, mesi: 5, livello: "L", note: "" },
      { numero: 4, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Students submit the application to the Erasmus+ coordinator of UTMS", periodo: "15/03/2026" }
      ],
    linkSito: "http://www.utms.edu.mk/en/",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notePratiche: "Posti totali dell'accordo: 4 (condivisi tra i livelli). Accordo ERA69660. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-polat-hradec",
    universita: "UNIVERZITA HRADEC KRALOVE",
    citta: "Hradec",
    paese: "Repubblica Ceca",
    codiceErasmus: "CZ HRADEC01",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Annamaria Tarola",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" },
      { numero: 2, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [],
    linkSito: "https://www.uhk.cz/",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA69638. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-polat-bucures",
    universita: "UNIVERSITATEA ROMANO AMERICANA",
    citta: "Bucures",
    paese: "Romania",
    codiceErasmus: "RO BUCURES18",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Paola CAMPANA",
    posti: [
      { numero: 1, mesi: 9, livello: "L", note: "" },
      { numero: 1, mesi: 9, livello: "LM", note: "" }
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

    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA69672."
  },
  {
    id: "sap-polat-bucures-2",
    universita: "UNIVERSITATEA DIN BUCURESTI",
    citta: "Bucures",
    paese: "Romania",
    codiceErasmus: "RO BUCURES09",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Paola CAMPANA",
    posti: [
      { numero: 1, mesi: 9, livello: "L", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B2", condizione: "per programmi della Faculty of Journalism and Communication Science e della Faculty of Sociology and Social Work" },
        { lingua: "Francese", livello: "B2", condizione: "per il programma Medias, Developpement, Societe" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application/registration (autunno/anno)", periodo: "entro 30 giugno" },
        { cosa: "Application/registration (primavera)", periodo: "entro 30 ottobre" }
      ],
    linkSito: "http://www.unibuc.ro",
    notePratiche: "Posti dell'accordo: 1. Accordo ERA69670. || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-polat-bucures-3",
    universita: "UNIVERSITATEA DIN BUCURESTI",
    citta: "Bucures",
    paese: "Romania",
    codiceErasmus: "RO BUCURES09",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Paola CAMPANA",
    posti: [
      { numero: 1, mesi: 9, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Inglese", livello: "B2", condizione: "per programmi della Faculty of Journalism and Communication Science e della Faculty of Sociology and Social Work" },
        { lingua: "Francese", livello: "B2", condizione: "per il programma Medias, Developpement, Societe" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application/registration (autunno/anno)", periodo: "entro 30 giugno" },
        { cosa: "Application/registration (primavera)", periodo: "entro 30 ottobre" }
      ],
    linkSito: "http://www.unibuc.ro",
    notePratiche: "Posti dell'accordo: 1. Accordo ERA69671. || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-polat-craiova",
    universita: "UNIVERSITATEA DIN CRAIOVA",
    citta: "Craiova",
    paese: "Romania",
    codiceErasmus: "RO CRAIOVA01",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "MARCO TEMPERINI",
    posti: [
      { numero: 1, mesi: 6, livello: "L", note: "" }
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

    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notaDisponibilita: "Richiesta la nomination dell'università di provenienza per lo scambio Erasmus con UCV.",
    notePratiche: "Posti dell'accordo: 1. Accordo ERA69674. || Lingua: CEFR non trovato dopo ricerca approfondita || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-polat-bucures-4",
    universita: "UNIVERSITATEA ROMANO AMERICANA",
    citta: "Bucures",
    paese: "Romania",
    codiceErasmus: "RO BUCURES18",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "MARCO TEMPERINI",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" }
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

    notePratiche: "Posti dell'accordo: 2. Accordo ERA69673."
  },
  {
    id: "sap-polat-brasov",
    universita: "UNIVERSITATEA TRANSILVANIA DIN BRASOV",
    citta: "Brasov",
    paese: "Romania",
    codiceErasmus: "RO BRASOV01",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0710", nome: "Engineering and engineering trades, not further defined" }],
    coordinatoreCf: "Silvia SERRANTI",
    posti: [
      { numero: 1, mesi: 10, livello: "L", note: "" },
      { numero: 1, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination & Application (semestre invernale)", periodo: "entro 15 giugno" },
        { cosa: "Nomination & Application (semestre estivo)", periodo: "entro 15 dicembre" }
      ],
    linkSito: "http://unitbv.ro",
    linkCatalogo: "https://www.unitbv.ro/en/prospective-students/academic-programmes.html",

    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notaDisponibilita: "Mobilitatea de practică proaspăt absolvent nu sunt eligibile în cadrul proiectelor KA107.",
    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA69667. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-polat-bratisl",
    universita: "COMENIUS UNIVERSITY IN BRATISLAVA",
    citta: "Bratisl",
    paese: "Slovacchia",
    codiceErasmus: "SK BRATISL02",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "MARCO TEMPERINI",
    posti: [
      { numero: 2, mesi: 6, livello: "L", note: "" },
      { numero: 2, mesi: 6, livello: "LM", note: "" }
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

    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notaDisponibilita: "Alloggio universitario estremamente limitato; non è assegnato automaticamente agli studenti Erasmus+.",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA69675. || Lingua: CEFR non trovato dopo ricerca approfondita || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-polat-madrid",
    universita: "UNIVERSIDAD COMPLUTENSE DE MADRID",
    citta: "Madrid",
    paese: "Spagna",
    codiceErasmus: "E  MADRID03",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "LAURA MARIOTTINI",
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
    notePratiche: "Posti dell'accordo: 1. Accordo ERA69648."
  },
  {
    id: "sap-polat-vallado",
    universita: "UNIVERSIDAD DE VALLADOLID",
    citta: "Vallado",
    paese: "Spagna",
    codiceErasmus: "E  VALLADO01",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "LAURA MARIOTTINI",
    posti: [
      { numero: 2, mesi: 10, livello: "L", note: "" },
      { numero: 2, mesi: 10, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Spagnolo", livello: "B1", condizione: "per corsi in spagnolo se non madrelingua" },
        { lingua: "Inglese", livello: "B1", condizione: "per corsi in inglese se non madrelingua" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno/anno)", periodo: "entro 30 aprile" },
        { cosa: "Nomination (primavera)", periodo: "entro 30 ottobre" },
        { cosa: "Application (autunno/anno)", periodo: "entro 30 maggio" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "http://www.uva.es",
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA69656."
  },
  {
    id: "sap-polat-sevilla",
    universita: "UNIVERSIDAD PABLO DE OLAVIDE",
    citta: "Sevilla",
    paese: "Spagna",
    codiceErasmus: "E  SEVILLA03",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "FRANCESCO MERCURI",
    posti: [
      { numero: 3, mesi: 9, livello: "L", note: "" },
      { numero: 3, mesi: 9, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Spagnolo", livello: "B1", condizione: "raccomandato per seguire lezioni ed esami" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno)", periodo: "entro 29 maggio 2026" }
      ],
    linkSito: "https://www.upo.es",
    notePratiche: "Posti totali dell'accordo: 3 (condivisi tra i livelli). Accordo ERA69655. || Lingua: CEFR non pubblicato ufficialmente || Scadenze: basate su 2025/26"
  },
  {
    id: "sap-polat-murcia",
    universita: "UNIVERSIDAD POLITECNICA DE CARTAGENA",
    citta: "Murcia",
    paese: "Spagna",
    codiceErasmus: "E  MURCIA04",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "FRANCESCO MERCURI",
    posti: [
      { numero: 1, mesi: 5, livello: "L", note: "" },
      { numero: 1, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination deadlines: First semester and full academic year", periodo: "15 May" },
        { cosa: "Nomination deadlines: Second semester", periodo: "15 October" }
      ],
    linkSito: "https://www.upct.es/",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notePratiche: "Posti totali dell'accordo: 1 (condivisi tra i livelli). Accordo ERA69650. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-polat-huelva",
    universita: "UNIVERSIDAD DE HUELVA",
    citta: "Huelva",
    paese: "Spagna",
    codiceErasmus: "E  HUELVA01",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Paola CAMPANA",
    posti: [
      { numero: 4, mesi: 9, livello: "L", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Spagnolo", livello: "B2", condizione: "raccomandato per successo accademico" },
        { lingua: "Inglese", livello: "B2", condizione: "raccomandato per successo accademico" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 15 giugno" },
        { cosa: "Application (autunno)", periodo: "entro 1 luglio" },
        { cosa: "Nomination (primavera)", periodo: "entro 15 novembre" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "https://www.uhu.es/",
    notePratiche: "Posti dell'accordo: 4. Accordo ERA69646. || Scadenze: basate su 2025/26"
  },
  {
    id: "sap-polat-huelva-2",
    universita: "UNIVERSIDAD DE HUELVA",
    citta: "Huelva",
    paese: "Spagna",
    codiceErasmus: "E  HUELVA01",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Paola CAMPANA",
    posti: [
      { numero: 1, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Spagnolo", livello: "B2", condizione: "raccomandato per successo accademico" },
        { lingua: "Inglese", livello: "B2", condizione: "raccomandato per successo accademico" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination (autunno)", periodo: "entro 15 giugno" },
        { cosa: "Application (autunno)", periodo: "entro 1 luglio" },
        { cosa: "Nomination (primavera)", periodo: "entro 15 novembre" },
        { cosa: "Application (primavera)", periodo: "entro 30 novembre" }
      ],
    linkSito: "https://www.uhu.es/",
    notePratiche: "Posti dell'accordo: 1. Accordo ERA69647. || Scadenze: basate su 2025/26"
  },
  {
    id: "sap-polat-oviedo",
    universita: "UNIVERSIDAD DE OVIEDO",
    citta: "Oviedo",
    paese: "Spagna",
    codiceErasmus: "E  OVIEDO01",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Maurizio ORLANDI",
    posti: [
      { numero: 2, mesi: 10, livello: "L", note: "" },
      { numero: 2, mesi: 10, livello: "LM", note: "" }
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
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA69653. || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-polat-oviedo-2",
    universita: "UNIVERSIDAD DE OVIEDO",
    citta: "Oviedo",
    paese: "Spagna",
    codiceErasmus: "E  OVIEDO01",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "Maurizio ORLANDI",
    posti: [
      { numero: 2, mesi: 10, livello: "L", note: "" },
      { numero: 2, mesi: 10, livello: "LM", note: "" }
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
    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA69654. || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-polat-murcia-2",
    universita: "UNIVERSIDAD POLITECNICA DE CARTAGENA",
    citta: "Murcia",
    paese: "Spagna",
    codiceErasmus: "E  MURCIA04",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "MARCO TEMPERINI",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Nomination deadlines: First semester and full academic year", periodo: "15 May" },
        { cosa: "Nomination deadlines: Second semester", periodo: "15 October" }
      ],
    linkSito: "https://www.upct.es/",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notePratiche: "Posti dell'accordo: 2. Accordo ERA69651. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-polat-murcia-3",
    universita: "UNIVERSIDAD DE MURCIA",
    citta: "Murcia",
    paese: "Spagna",
    codiceErasmus: "E  MURCIA01",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0610", nome: "Information and Communication Technologies (ICTs), not further defined" }],
    coordinatoreCf: "MARCO TEMPERINI",
    posti: [
      { numero: 1, mesi: 9, livello: "L", note: "" }
    ],
    requisitoLingua: [
        { lingua: "Spagnolo", livello: "B2", condizione: "raccomandato per corsi regolari in spagnolo" },
        { lingua: "Inglese", livello: "B2", condizione: "raccomandato per corsi regolari in inglese" }
      ],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Application (autunno/anno)", periodo: "1 aprile - 15 giugno" },
        { cosa: "Application (primavera)", periodo: "1 ottobre - 30 novembre" }
      ],
    linkSito: "http://www.um.es/internacionales",
    linkCatalogo: "https://erasmusmi.um.es/erasmusmi/erasmusmi.public.academicoffer.do?i_p=clear&t_m=clear",
    notaDisponibilita: "Interested applicants must apply for one of the offers included in the Academic Catalogue , according to their profile (Bachelor's, Master's, PhD, administrative staff, or academic staff.",
    notePratiche: "Posti dell'accordo: 1. Accordo ERA69649. || Lingua: CEFR non pubblicato ufficialmente"
  },
  {
    id: "sap-polat-canakka",
    universita: "CANAKKALE ONSEKIZ MART ÜNIVERSITESI",
    citta: "Canakka",
    paese: "Turchia",
    codiceErasmus: "TR CANAKKA01",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "FRANCESCO MERCURI",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" },
      { numero: 2, mesi: 5, livello: "LM", note: "" }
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

    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). L'accordo include anche posti Phd/Specializzandi (non gestiti dal sito). Accordo ERA69677. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-polat-erzurum",
    universita: "ATATÜRK ÜNIVERSITESI - Ataturk University",
    citta: "Erzurum",
    paese: "Turchia",
    codiceErasmus: "TR ERZURUM01",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0410", nome: "Business and administration, not further defined" }],
    coordinatoreCf: "FRANCESCO MERCURI",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" },
      { numero: 2, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Başvuruların Açılması", periodo: "25 Mart 2026" },
        { cosa: "Başvuruların Son günü", periodo: "13 Nisan 2026" }
      ],
    linkSito: "https://www.atauni.edu.tr/",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA69678. || Lingua: CEFR non trovato dopo ricerca approfondita"
  },
  {
    id: "sap-polat-erzurum-2",
    universita: "ATATÜRK ÜNIVERSITESI - Ataturk University",
    citta: "Erzurum",
    paese: "Turchia",
    codiceErasmus: "TR ERZURUM01",
    dipartimentoCf: "Polo di Latina",
    areeDisciplinari: [{ codice: "0710", nome: "Engineering and engineering trades, not further defined" }],
    coordinatoreCf: "Giuseppe BONIFAZI",
    posti: [
      { numero: 2, mesi: 5, livello: "L", note: "" },
      { numero: 2, mesi: 5, livello: "LM", note: "" }
    ],
    requisitoLingua: [],
    prerequisiti: "Da verificare sulla scheda ufficiale della destinazione.",
    scadenzeOspitante: [
        { cosa: "Başvuruların Açılması", periodo: "25 Mart 2026" },
        { cosa: "Başvuruların Son günü", periodo: "13 Nisan 2026" }
      ],
    linkSito: "https://www.atauni.edu.tr/",
    nonTrovabile: { requisitoLingua: { origine: "pipeline V1", nota: "cercato senza esito, fonte e data non registrate" } },

    notePratiche: "Posti totali dell'accordo: 2 (condivisi tra i livelli). Accordo ERA69679. || Lingua: CEFR non trovato dopo ricerca approfondita"
  }
];
