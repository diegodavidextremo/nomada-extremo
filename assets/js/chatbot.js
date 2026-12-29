/* Asistente editorial local: sin IA generativa; no envía ni almacena conversaciones. */
(() => {
  'use strict';
  if (document.getElementById('chatBtn')) return;
  const logo = 'assets/images/optimized/emblema-web-192.webp';
  const supported = ['es', 'en', 'fr', 'de', 'it', 'pt', 'nl'];

  const ui = {
    es: {
      fab: '¿Dudas?',
      fabAria: 'Abrir asistente Nómada',
      title: 'Asistente Nómada',
      status: 'Guía de la web · en español',
      close: 'Cerrar asistente',
      inputLabel: 'Escribe tu pregunta',
      placeholder: 'Ej.: material para kayak, mapa, meteo…',
      send: 'Enviar',
      clear: 'Reiniciar',
      contact: 'Contacto',
      faq: 'FAQ',
      privacy: 'Respuestas locales de la web, sin IA generativa. La conversación no se envía ni se guarda.',
      welcome: 'Hola. Te ayudo a encontrar actividades, material, el mapa de zonas, meteorología de referencia y el proyecto de 2.º GMN. Esta web es un proyecto académico: no gestiona reservas ni pagos. ¿Qué quieres consultar?',
      defaults: ['¿Qué actividad me encaja?', 'Mapa de zonas', 'Meteorología y seguridad', 'Proyecto intermodular', 'Contactar'],
      searchIntro: 'He encontrado estas páginas relacionadas en la web:',
      notFound: 'No he encontrado una respuesta fiable en la web. Prueba con una actividad (kayak, buceo, ferrata, parapente), "mapa", "meteo" o consulta los canales de contacto.'
    },
    en: {
      fab: 'Questions?',
      fabAria: 'Open Nómada assistant',
      title: 'Nómada Assistant',
      status: 'Site guide · in English',
      close: 'Close assistant',
      inputLabel: 'Write your question',
      placeholder: 'E.g. kayak gear, map, weather…',
      send: 'Send',
      clear: 'Reset',
      contact: 'Contact',
      faq: 'FAQ',
      privacy: 'Local site guide, no generative AI. Your chat is neither sent nor stored.',
      welcome: 'Hi! I can help you find activities, gear, the zone map, weather references, and the 2nd GMN academic project. This site is non-operational: no real bookings or payments. What would you like to check?',
      defaults: ['Which activity suits me?', 'Zone map', 'Weather and safety', 'Intermodular project', 'Contact'],
      searchIntro: 'I found these related pages on the site:',
      notFound: 'I could not find a reliable match. Try an activity (kayak, diving, via ferrata, paragliding), "map", "weather", or use the contact channels.'
    },
    fr: {
      fab: 'Questions ?',
      fabAria: 'Ouvrir l’assistant Nómada',
      title: 'Assistant Nómada',
      status: 'Guide du site · en français',
      close: 'Fermer l’assistant',
      inputLabel: 'Écrivez votre question',
      placeholder: 'Ex. : matériel kayak, carte, météo…',
      send: 'Envoyer',
      clear: 'Réinitialiser',
      contact: 'Contact',
      faq: 'FAQ',
      privacy: 'Guide local du site, sans IA générative. La conversation n’est ni envoyée ni enregistrée.',
      welcome: 'Bonjour ! Je vous aide à trouver des activités, du matériel, la carte des zones, la météo de référence et le projet académique 2.º GMN. Site non opérationnel : pas de réservations ni de paiements réels.',
      defaults: ['Quelle activité me convient ?', 'Carte des zones', 'Météo et sécurité', 'Projet intermodulaire', 'Contact'],
      searchIntro: 'Voici des pages liées trouvées sur le site :',
      notFound: 'Aucune réponse fiable trouvée. Essayez une activité (kayak, plongée, via ferrata, parapente), « carte », « météo » ou les canaux de contact.'
    },
    de: {
      fab: 'Fragen?',
      fabAria: 'Nómada-Assistent öffnen',
      title: 'Nómada-Assistent',
      status: 'Website-Guide · auf Deutsch',
      close: 'Assistent schließen',
      inputLabel: 'Stelle deine Frage',
      placeholder: 'Z. B.: Kajak-Ausrüstung, Karte, Wetter…',
      send: 'Senden',
      clear: 'Neu starten',
      contact: 'Kontakt',
      faq: 'FAQ',
      privacy: 'Lokaler Website-Guide ohne generative KI. Der Chat wird weder gesendet noch gespeichert.',
      welcome: 'Hallo! Ich helfe dir bei Aktivitäten, Ausrüstung, der Gebietskarte, Wetterquellen und dem Studienprojekt 2.º GMN. Diese Website ist nicht kommerziell: keine echten Buchungen oder Zahlungen.',
      defaults: ['Welche Aktivität passt zu mir?', 'Gebietskarte', 'Wetter und Sicherheit', 'Intermodulares Projekt', 'Kontakt'],
      searchIntro: 'Ich habe diese passenden Seiten gefunden:',
      notFound: 'Kein verlässlicher Treffer gefunden. Versuche eine Aktivität (Kajak, Tauchen, Klettersteig, Gleitschirm), „Karte“, „Wetter“ oder die Kontaktkanäle.'
    },
    it: {
      fab: 'Domande?',
      fabAria: 'Apri assistente Nómada',
      title: 'Assistente Nómada',
      status: 'Guida del sito · in italiano',
      close: 'Chiudi assistente',
      inputLabel: 'Scrivi la tua domanda',
      placeholder: 'Es.: attrezzatura kayak, mappa, meteo…',
      send: 'Invia',
      clear: 'Ricomincia',
      contact: 'Contatto',
      faq: 'FAQ',
      privacy: 'Guida locale del sito, senza IA generativa. La conversazione non viene inviata né salvata.',
      welcome: 'Ciao! Ti aiuto a trovare attività, attrezzatura, mappa delle zone, riferimenti meteo e il progetto accademico 2.º GMN. Sito non operativo: niente prenotazioni né pagamenti reali.',
      defaults: ['Quale attività fa per me?', 'Mappa delle zone', 'Meteo e sicurezza', 'Progetto intermodulare', 'Contatto'],
      searchIntro: 'Ho trovato queste pagine correlate:',
      notFound: 'Nessuna risposta affidabile trovata. Prova con un’attività (kayak, immersione, ferrata, parapendio), "mappa", "meteo" o i canali di contatto.'
    },
    pt: {
      fab: 'Dúvidas?',
      fabAria: 'Abrir assistente Nómada',
      title: 'Assistente Nómada',
      status: 'Guia do site · em português',
      close: 'Fechar assistente',
      inputLabel: 'Escreva a sua pergunta',
      placeholder: 'Ex.: material de caiaque, mapa, meteo…',
      send: 'Enviar',
      clear: 'Reiniciar',
      contact: 'Contacto',
      faq: 'FAQ',
      privacy: 'Guia local do site, sem IA generativa. A conversa não é enviada nem guardada.',
      welcome: 'Olá! Ajudo a encontrar atividades, material, mapa de zonas, meteorologia de referência e o projeto académico 2.º GMN. Site não operacional: sem reservas nem pagamentos reais.',
      defaults: ['Que atividade me encaixa?', 'Mapa de zonas', 'Meteorologia e segurança', 'Projeto intermodular', 'Contacto'],
      searchIntro: 'Encontrei estas páginas relacionadas:',
      notFound: 'Não encontrei uma resposta fiável. Experimente uma atividade (caiaque, mergulho, ferrata, parapente), "mapa", "meteo" ou os canais de contacto.'
    },
    nl: {
      fab: 'Vragen?',
      fabAria: 'Nómada-assistent openen',
      title: 'Nómada-assistent',
      status: 'Websitegids · in het Nederlands',
      close: 'Assistent sluiten',
      inputLabel: 'Stel je vraag',
      placeholder: 'Bijv.: kajak-uitrusting, kaart, weer…',
      send: 'Versturen',
      clear: 'Opnieuw beginnen',
      contact: 'Contact',
      faq: 'FAQ',
      privacy: 'Lokale websitegids zonder generatieve AI. Het gesprek wordt niet verzonden of opgeslagen.',
      welcome: 'Hallo! Ik help je met activiteiten, uitrusting, de gebiedenkaart, weersreferenties en het studieproject 2.º GMN. Deze site is niet operationeel: geen echte boekingen of betalingen.',
      defaults: ['Welke activiteit past bij mij?', 'Gebiedenkaart', 'Weer en veiligheid', 'Intermodulair project', 'Contact'],
      searchIntro: 'Ik vond deze gerelateerde pagina’s:',
      notFound: 'Geen betrouwbaar antwoord gevonden. Probeer een activiteit (kajak, duiken, klettersteig, paragliding), "kaart", "weer" of neem contact op.'
    }
  };

  // Multi-language curated reply texts (falls back cleanly to ES if a specific key isn't localized)
  const replies = {
    emergency: {
      es: 'Si hay una emergencia real, llama al 112. Este asistente no contacta con emergencias ni puede evaluar la situación.',
      en: 'In a real emergency, call 112 immediately. This assistant cannot contact emergency services or assess situations.',
      fr: 'En cas d’urgence réelle, appelez le 112. Cet assistant ne contacte pas les secours.',
      de: 'Bei einem echten Notfall rufe sofort 112 an. Dieser Assistent kann keinen Notruf absetzen.',
      it: 'In caso di vera emergenza chiama subito il 112. Questo assistente non può contattare i soccorsi.',
      pt: 'Em caso de emergência real, ligue 112. Este assistente não contacta serviços de emergência.',
      nl: 'Bel bij een echte noodsituatie direct 112. Deze assistent kan geen hulpdiensten bereiken.'
    },
    divingFly: {
      es: 'La combinación de buceo y vuelo necesita valoración de un centro autorizado según tu perfil. No calculo intervalos ni confirmo si puedes volar.',
      en: 'Combining diving and flying requires assessment by an authorised centre based on your dive profile. I do not calculate no-fly intervals.',
      fr: 'Combiner plongée et vol nécessite l’avis d’un centre agréé selon votre profil. Je ne calcule pas les intervalles avant le vol.',
      de: 'Tauchen und Fliegen zu kombinieren muss ein autorisiertes Zentrum bewerten. Ich berechne keine Flugverbotszeiten.',
      it: 'Combinare immersione e volo richiede la valutazione di un centro autorizzato. Non calcolo gli intervalli di sicurezza.',
      pt: 'Combinar mergulho e voo requer avaliação de um centro autorizado. Não calculo intervalos de voo.',
      nl: 'Duiken en vliegen combineren vereist beoordeling door een erkend centrum. Ik bereken geen wachttijden.'
    },
    booking: {
      es: 'No hay reservas, cobros ni disponibilidad real: formularios y precios son demostraciones académicas. Para hablar sobre el proyecto, usa los canales reales de contacto.',
      en: 'There are no real bookings, payments or availability: forms and prices are academic demos. Use the real contact channels to reach Diego.',
      fr: 'Aucune réservation ni paiement réel : les formulaires et tarifs sont des démonstrations académiques.',
      de: 'Keine echten Buchungen oder Zahlungen: Formulare und Preise sind akademische Demos.',
      it: 'Nessuna prenotazione o pagamento reale: moduli e prezzi sono dimostrazioni accademiche.',
      pt: 'Não existem reservas nem pagamentos reais: formulários e preços são demonstrações académicas.',
      nl: 'Er zijn geen echte boekingen of betalingen: formulieren en prijzen zijn academische demo’s.'
    },
    weather: {
      es: 'En Seguridad tienes enlaces directos a AEMET (Águilas), Windy y Puertos del Estado para revisar viento, oleaje y alertas. La web no valida condiciones reales.',
      en: 'On the Safety page you have direct links to AEMET (Águilas), Windy and Puertos del Estado for wind, waves and alerts. This site does not validate live conditions.',
      fr: 'Dans Sécurité, retrouvez des liens vers AEMET (Águilas), Windy et Puertos del Estado. Ce site ne valide pas les conditions en temps réel.',
      de: 'Auf der Sicherheitsseite findest du direkte Links zu AEMET (Águilas), Windy und Puertos del Estado. Keine Live-Freigabe durch diese Website.',
      it: 'Nella pagina Sicurezza trovi link diretti a AEMET (Águilas), Windy e Puertos del Estado. Il sito non valida condizioni reali.',
      pt: 'Em Segurança encontras ligações diretas para AEMET (Águilas), Windy e Puertos del Estado. O site não valida condições reais.',
      nl: 'Op de veiligheidspagina staan links naar AEMET (Águilas), Windy en Puertos del Estado. Deze site keurt geen actuele omstandigheden goed.'
    },
    map: {
      es: 'En Zonas tienes el mapa esquemático interactivo de Águilas y la Región de Murcia (Cabo Cope, Cuatro Calas, Almenara, Sierra Espuña, Almadenes, Mar Menor y más).',
      en: 'On the Areas page you can explore the interactive map of Águilas and the Region of Murcia (Cabo Cope, Cuatro Calas, Almenara, Sierra Espuña, Almadenes, Mar Menor and more).',
      fr: 'Dans Zones, explorez la carte interactive d’Águilas et de la région de Murcie (Cabo Cope, Sierra Espuña, Almadenes, Mar Menor…).',
      de: 'Unter Gebiete findest du die interaktive Karte von Águilas und Murcia (Cabo Cope, Sierra Espuña, Almadenes, Mar Menor u. a.).',
      it: 'In Zone trovi la mappa interattiva di Águilas e della Murcia (Cabo Cope, Sierra Espuña, Almadenes, Mar Menor e altro).',
      pt: 'Em Zonas tens o mapa interativo de Águilas e da Região de Múrcia (Cabo Cope, Sierra Espuña, Almadenes, Mar Menor, etc.).',
      nl: 'Op Gebieden vind je de interactieve kaart van Águilas en Murcia (Cabo Cope, Sierra Espuña, Almadenes, Mar Menor en meer).'
    },
    recommender: {
      es: 'En Actividades tienes el recomendador de 3 clics (entorno, nivel y tiempo) para encontrar 2–3 fichas que encajen contigo.',
      en: 'On the Activities page you will find the 3-step recommender (environment, level and time) to shortlist matching activities.',
      fr: 'Dans Activités, utilisez le sélecteur en 3 clics (milieu, niveau, durée) pour trouver des fiches adaptées.',
      de: 'Auf der Aktivitätenseite hilft dir die 3-Klick-Auswahl (Umgebung, Niveau, Dauer) bei der Orientierung.',
      it: 'In Attività trovi il selettore in 3 clic (ambiente, livello e tempo) per scoprire le schede più adatte.',
      pt: 'Em Atividades tens o recomendador em 3 cliques (meio, nível e tempo) para escolher fichas adequadas.',
      nl: 'Op Activiteiten helpt de 3-stappen keuzehulp (omgeving, niveau, tijd) je snel geschikte activiteiten vinden.'
    },
    contact: {
      es: 'WhatsApp: +34 623 17 96 18 · Correo: nomadaextremoaguilas@gmail.com. En Contacto están los enlaces directos; el formulario web es solo de demostración.',
      en: 'WhatsApp: +34 623 17 96 18 · Email: nomadaextremoaguilas@gmail.com. Direct links are on the Contact page; the web form is a demo.',
      fr: 'WhatsApp : +34 623 17 96 18 · E-mail : nomadaextremoaguilas@gmail.com. Liens directs sur la page Contact.',
      de: 'WhatsApp: +34 623 17 96 18 · E-Mail: nomadaextremoaguilas@gmail.com. Direkte Links auf der Kontaktseite.',
      it: 'WhatsApp: +34 623 17 96 18 · Email: nomadaextremoaguilas@gmail.com. Link diretti nella pagina Contatto.',
      pt: 'WhatsApp: +34 623 17 96 18 · Email: nomadaextremoaguilas@gmail.com. Ligações diretas em Contacto.',
      nl: 'WhatsApp: +34 623 17 96 18 · E-mail: nomadaextremoaguilas@gmail.com. Directe links staan op de contactpagina.'
    },
    project: {
      es: 'El Proyecto Intermodular de 2.º GMN incluye un resumen ejecutivo en 60 segundos, el trabajo de los lunes, las 10 áreas y el piloto de 6 salidas.',
      en: 'The 2nd GMN Intermodular Project includes a 60-second executive summary, Monday class work, the 10 module areas, and the 6-outing pilot.',
      fr: 'Le Projet Intermodulaire 2.º GMN présente un résumé exécutif en 60 secondes, les 10 domaines et le pilote de 6 sorties.',
      de: 'Das intermodulare Projekt (2.º GMN) enthält eine 60-Sekunden-Übersicht, die 10 Lernbereiche und das Pilotprojekt mit 6 Ausflügen.',
      it: 'Il Progetto Intermodulare 2.º GMN include un riassunto esecutivo in 60 secondi, le 10 aree e il pilota di 6 uscite.',
      pt: 'O Projeto Intermodular 2.º GMN inclui um resumo executivo de 60 segundos, as 10 áreas e o piloto de 6 saídas.',
      nl: 'Het intermodulair project (2.º GMN) bevat een samenvatting in 60 seconden, de 10 vakgebieden en de pilot van 6 tochten.'
    },
    gear: {
      es: 'Cada ficha individual incluye una checklist interactiva e imprimible de «Qué llevar». Aquí tienes además la página general de Material y las guías editoriales.',
      en: 'Each activity card includes an interactive, printable "What to bring" checklist. You can also browse the Equipment page and editorial guides.',
      fr: 'Chaque fiche propose une checklist interactive et imprimable. Consultez aussi la page Matériel et les guides éditoriaux.',
      de: 'Jede Aktivitätsseite hat eine interaktive, druckbare Packliste. Sieh dir auch die Ausrüstungsseite und Ratgeber an.',
      it: 'Ogni scheda include una checklist interattiva e stampabile. Consulta anche Materiale e le guide editoriali.',
      pt: 'Cada ficha tem uma checklist interativa e imprimível. Consulta também Material e os guias editoriais.',
      nl: 'Elke activiteitsfiche heeft een interactieve, afdrukbare paklijst. Bekijk ook Uitrusting en de redactiegidsen.'
    },
    blog: {
      es: 'En el Blog encontrarás 4 guías completas de Material y destinos (barranquismo, escalada, espeleología y vía ferrata), 5 notas técnicas y 3 lecturas destacadas.',
      en: 'In the Blog you will find 4 complete Equipment & Destinations guides (canyoning, climbing, caving, via ferrata), 5 technical notes and 3 featured reads.',
      fr: 'Le Blog regroupe 4 guides complets (canyonisme, escalade, spéléologie, via ferrata), 5 notes techniques et 3 articles.',
      de: 'Im Blog findest du 4 Ratgeber zu Ausrüstung & Zielen (Canyoning, Klettern, Höhlen, Klettersteig), 5 Fachnotizen und 3 Artikel.',
      it: 'Nel Blog trovi 4 guide complete (canyoning, arrampicata, speleologia, ferrata), 5 note tecniche e 3 letture.',
      pt: 'No Blog tens 4 guias completos (canyoning, escalada, espeleologia, ferrata), 5 notas técnicas e 3 leituras.',
      nl: 'Op de Blog vind je 4 complete gidsen (canyoning, klimmen, speleologie, klettersteig), 5 notities en 3 artikelen.'
    },
    logbook: {
      es: 'El Logbook es un prototipo de cuaderno de experiencias, aprendizaje e insignias (sin cuenta ni validez oficial).',
      en: 'The Logbook is a prototype experience journal with learning badges (no real account or official certification).',
      fr: 'Le Logbook est un prototype de carnet d’expériences et de badges (sans compte ni valeur officielle).',
      de: 'Das Logbook ist ein Prototyp für ein Erlebnisbuch mit Abzeichen (ohne Konto oder offizielle Gültigkeit).',
      it: 'Il Logbook è un prototipo di diario delle esperienze e badge (senza account né validità ufficiale).',
      pt: 'O Logbook é um protótipo de caderno de experiências e distintivos (sem conta nem validade oficial).',
      nl: 'Het Logbook is een prototype logboek met badges (zonder account of officiële geldigheid).'
    },
    founder: {
      es: 'En Fundador y Equipo puedes ver la trayectoria de Diego David Gómez García y la estructura con Nuria P. F.',
      en: 'On Founder and Team you can explore Diego David Gómez García’s journey and the structure with Nuria P. F.',
      fr: 'Dans Fondateur et Équipe, découvrez le parcours de Diego David Gómez García et le rôle de Nuria P. F.',
      de: 'Unter Gründer und Team findest du Diego David Gómez Garcías Werdegang und die Struktur mit Nuria P. F.',
      it: 'In Fondatore e Team trovi il percorso di Diego David Gómez García e il ruolo di Nuria P. F.',
      pt: 'Em Fundador e Equipa podes ver o percurso de Diego David Gómez García e o papel de Nuria P. F.',
      nl: 'Op Oprichter en Team zie je de achtergrond van Diego David Gómez García en de rol van Nuria P. F.'
    },
    groups: {
      es: 'Hay propuestas académicas para familias, centros educativos y grupos. Las edades y condiciones reales deben confirmarse siempre con el operador autorizado.',
      en: 'There are academic proposals for families, schools and groups. Real age limits and conditions must always be confirmed with the authorised operator.',
      fr: 'Des propositions existent pour familles, écoles et groupes (âges et conditions à confirmer avec un opérateur agréé).',
      de: 'Es gibt Konzepte für Familien, Schulen und Gruppen (Alter und Bedingungen stets beim Anbieter bestätigen).',
      it: 'Sono presenti proposte accademiche per famiglie, scuole e gruppi (requisiti da confermare con l’operatore).',
      pt: 'Há propostas académicas para famílias, escolas e grupos (idades e condições a confirmar com o operador).',
      nl: 'Er zijn voorstellen voor gezinnen, scholen en groepen (leeftijd en voorwaarden altijd bevestigen bij de aanbieder).'
    },
    safety: {
      es: 'No puedo valorar tu aptitud ni las condiciones reales. Revisa requisitos, meteorología y seguros con un profesional habilitado.',
      en: 'I cannot assess personal fitness or live conditions. Always check requirements, weather and insurance with a qualified professional.',
      fr: 'Je ne peux pas évaluer votre aptitude ni les conditions réelles. Vérifiez avec un professionnel qualifié.',
      de: 'Ich kann weder deine Eignung noch Live-Bedingungen prüfen. Kläre dies immer mit qualifizierten Fachleuten.',
      it: 'Non posso valutare l’idoneità personale né le condizioni reali. Verifica sempre con professionisti qualificati.',
      pt: 'Não posso avaliar a aptidão pessoal nem condições reais. Verifica sempre com profissionais qualificados.',
      nl: 'Ik kan geschiktheid of actuele omstandigheden niet beoordelen. Raadpleeg altijd een gekwalificeerde professional.'
    },
    greet: {
      es: 'Puedo ayudarte con actividades, material, el mapa de zonas, meteorología, el blog o el proyecto de 2.º GMN. ¿Qué quieres consultar?',
      en: 'I can help you with activities, gear, the zone map, weather references, the blog, or the 2nd GMN project. What would you like to explore?',
      fr: 'Je peux vous guider vers les activités, le matériel, la carte, la météo, le blog ou le projet 2.º GMN.',
      de: 'Ich helfe dir bei Aktivitäten, Ausrüstung, Karte, Wetter, Blog oder dem Projekt 2.º GMN.',
      it: 'Posso aiutarti con attività, attrezzatura, mappa, meteo, blog o il progetto 2.º GMN.',
      pt: 'Posso ajudar com atividades, material, mapa, meteorologia, blog ou o projeto 2.º GMN.',
      nl: 'Ik help je met activiteiten, uitrusting, kaart, weer, blog of het project 2.º GMN.'
    },
    prices: {
      es: 'Los importes son orientativos y forman parte del prototipo académico (no son presupuestos ni productos a la venta).',
      en: 'Prices shown are indicative estimates for the academic prototype (not quotes or products for sale).',
      fr: 'Les tarifs sont indicatifs dans le cadre du prototype académique (aucune vente réelle).',
      de: 'Die Preise sind unverbindliche Richtwerte des akademischen Prototyps (kein Verkauf).',
      it: 'I prezzi sono indicativi per il prototipo accademico (non sono preventivi né prodotti in vendita).',
      pt: 'Os valores são orientativos no protótipo académico (não são orçamentos nem venda real).',
      nl: 'Prijzen zijn indicatief voor het academische prototype (geen echte verkoop).'
    }
  };

  // Normalize non-Spanish keywords so one intent engine serves all 7 languages smoothly
  const synonyms = {
    // EN
    diving: 'buceo', dive: 'buceo', scuba: 'buceo', flying: 'vuelo', fly: 'vuelo', flight: 'vuelo',
    paragliding: 'parapente', skydiving: 'paracaidismo', hiking: 'senderismo', hike: 'senderismo',
    climbing: 'escalada', caving: 'espeleologia', canyoning: 'barranquismo', gear: 'material',
    equipment: 'material', checklist: 'material', packlist: 'material', bring: 'material',
    safety: 'seguridad', insurance: 'seguridad', weather: 'meteo', wind: 'meteo', waves: 'meteo',
    map: 'mapa', zones: 'mapa', areas: 'mapa', booking: 'reservar', book: 'reservar',
    pay: 'pagar', price: 'precio', prices: 'precio', family: 'familia', kids: 'nino',
    school: 'escuela', project: 'intermodular', summary: 'resumen', founder: 'diego',
    team: 'nuria', help: 'ayuda', hello: 'hola', hi: 'hola', thanks: 'gracias',
    emergency: 'emergencia', guide: 'blog', guides: 'blog', articles: 'blog',
    recommend: 'recomienda', suits: 'encaja', contact: 'contacto', email: 'email',
    // FR
    plongee: 'buceo', vol: 'vuelo', voler: 'vuelo', randonnee: 'senderismo', escalade: 'escalada',
    materiel: 'material', equipement: 'material', securite: 'seguridad', assurance: 'seguridad',
    carte: 'mapa', reserver: 'reservar', prix: 'precio', famille: 'familia', projet: 'intermodular',
    urgence: 'emergencia', bonjour: 'hola', merci: 'gracias', aide: 'ayuda', activite: 'actividad',
    // DE
    tauchen: 'buceo', fliegen: 'vuelo', flug: 'vuelo', gleitschirm: 'parapente', wandern: 'senderismo',
    klettersteig: 'ferrata', klettern: 'escalada', ausrustung: 'material', packliste: 'material',
    sicherheit: 'seguridad', wetter: 'meteo', karte: 'mapa', gebiete: 'mapa', buchen: 'reservar',
    preis: 'precio', preise: 'precio', familie: 'familia', projekt: 'intermodular',
    notfall: 'emergencia', hallo: 'hola', danke: 'gracias', hilfe: 'ayuda', kajak: 'kayak',
    // IT
    immersione: 'buceo', volo: 'vuelo', volare: 'vuelo', parapendio: 'parapente', trekking: 'senderismo',
    attrezzatura: 'material', sicurezza: 'seguridad', mappa: 'mapa', prenotare: 'reservar',
    prezzi: 'precio', progetto: 'intermodular', emergenza: 'emergencia', ciao: 'hola', grazie: 'gracias',
    // PT
    mergulho: 'buceo', voo: 'vuelo', voar: 'vuelo', caiaque: 'kayak', seguranca: 'seguridad',
    reservar: 'reservar', preco: 'precio', precos: 'precio', projeto: 'intermodular',
    emergencia: 'emergencia', ola: 'hola', obrigado: 'gracias', ajuda: 'ayuda',
    // NL
    duiken: 'buceo', duik: 'buceo', vliegen: 'vuelo', vlucht: 'vuelo', wandelen: 'senderismo',
    wandeltocht: 'senderismo', uitrusting: 'material', paklijst: 'material', kleding: 'ropa',
    veiligheid: 'seguridad', verzekering: 'seguridad', weer: 'meteo', kaart: 'mapa',
    reserveren: 'reservar', boeking: 'reserva', betalen: 'pagar', boeken: 'reservar',
    gezin: 'familia', kinderen: 'nino', groep: 'grupo', opleiding: 'formacion', docenten: 'profesores',
    prijzen: 'precio', prijs: 'precio', cadeaubon: 'bono', noodgeval: 'emergencia', hulp: 'ayuda',
    hallo: 'hola', dank: 'gracias', mountainbike: 'btt', kajakken: 'kayak', project: 'intermodular',
    welke: 'recomienda', activiteit: 'actividad', gids: 'blog'
  };

  const getLang = () => {
    const raw = (document.documentElement.lang || 'es').slice(0, 2).toLowerCase();
    return supported.includes(raw) ? raw : 'es';
  };
  const t = () => ui[getLang()] || ui.es;
  const r = key => replies[key]?.[getLang()] || replies[key]?.es || '';
  const normalize = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  const linkLabels = {
    'Requisitos y seguridad': { en: 'Requirements and safety', fr: 'Conditions et sécurité', de: 'Anforderungen und Sicherheit', it: 'Requisiti e sicurezza', pt: 'Requisitos e segurança', nl: 'Vereisten en veiligheid' },
    'Canales de contacto': { en: 'Contact channels', fr: 'Canaux de contact', de: 'Kontaktkanäle', it: 'Canali di contatto', pt: 'Canais de contacto', nl: 'Contactkanalen' },
    'Qué es este proyecto': { en: 'About this project', fr: 'À propos du projet', de: 'Über dieses Projekt', it: 'Cos’è questo progetto', pt: 'Sobre este projeto', nl: 'Over dit project' },
    'Meteorología y seguridad': { en: 'Weather and safety', fr: 'Météo et sécurité', de: 'Wetter und Sicherheit', it: 'Meteo e sicurezza', pt: 'Meteorologia e segurança', nl: 'Weer en veiligheid' },
    'Mapa interactivo de zonas': { en: 'Interactive zone map', fr: 'Carte interactive des zones', de: 'Interaktive Gebietskarte', it: 'Mappa interattiva delle zone', pt: 'Mapa interativo de zonas', nl: 'Interactieve gebiedenkaart' },
    'Recomendador de actividades': { en: 'Activity recommender', fr: 'Sélecteur d’activités', de: 'Aktivitäts-Auswahl', it: 'Selettore di attività', pt: 'Recomendador de atividades', nl: 'Activiteitenkeuzehulp' },
    'Packs y bonos': { en: 'Packs and gift vouchers', fr: 'Packs et bons cadeaux', de: 'Pakete und Gutscheine', it: 'Pacchetti e buoni', pt: 'Packs e vales', nl: 'Pakketten en cadeaubonnen' },
    'Resumen en 60 segundos': { en: '60-second summary', fr: 'Résumé en 60 secondes', de: '60-Sekunden-Überblick', it: 'Riassunto in 60 secondi', pt: 'Resumo em 60 segundos', nl: 'Samenvatting in 60 seconden' },
    'Memoria intermodular': { en: 'Intermodular report', fr: 'Mémoire intermodulaire', de: 'Intermodularer Bericht', it: 'Memoria intermodulare', pt: 'Memória intermodular', nl: 'Intermodulair verslag' },
    'Curso y profesorado': { en: 'Course and teaching team', fr: 'Année et enseignants', de: 'Kurs und Lehrteam', it: 'Corso e docenti', pt: 'Curso e docentes', nl: 'Opleiding en docenten' },
    'Fundador': { en: 'Founder', fr: 'Fondateur', de: 'Gründer', it: 'Fondatore', pt: 'Fundador', nl: 'Oprichter' },
    'Equipo': { en: 'Team', fr: 'Équipe', de: 'Team', it: 'Team', pt: 'Equipa', nl: 'Team' },
    'Blog y guías': { en: 'Blog and guides', fr: 'Blog et guides', de: 'Blog und Ratgeber', it: 'Blog e guide', pt: 'Blog e guias', nl: 'Blog en gidsen' },
    'Vía ferrata en España': { en: 'Via ferrata in Spain', fr: 'Via ferrata en Espagne', de: 'Klettersteige in Spanien', it: 'Via ferrata in Spagna', pt: 'Via ferrata em Espanha', nl: 'Klettersteig in Spanje' },
    'Material y marcas': { en: 'Equipment and brands', fr: 'Matériel et marques', de: 'Ausrüstung und Marken', it: 'Attrezzatura e marchi', pt: 'Material e marcas', nl: 'Uitrusting en merken' },
    'Economía del proyecto': { en: 'Project finances', fr: 'Économie du projet', de: 'Projektfinanzen', it: 'Economia del progetto', pt: 'Economia do projeto', nl: 'Projectfinanciën' },
    'Propuestas para grupos': { en: 'Group proposals', fr: 'Propositions pour groupes', de: 'Gruppenangebote', it: 'Proposte per gruppi', pt: 'Propostas para grupos', nl: 'Groepsvoorstellen' },
    'Naturaleza y educación': { en: 'Nature and education', fr: 'Nature et éducation', de: 'Natur und Bildung', it: 'Natura ed educazione', pt: 'Natureza e educação', nl: 'Natuur en educatie' },
    'Explorar Logbook': { en: 'Explore Logbook', fr: 'Explorer le Logbook', de: 'Logbook erkunden', it: 'Esplora Logbook', pt: 'Explorar Logbook', nl: 'Logbook bekijken' },
    'Credenciales y alcance': { en: 'Credentials and scope', fr: 'Certificats et portée', de: 'Nachweise und Umfang', it: 'Credenziali e portata', pt: 'Credenciais e alcance', nl: 'Certificaten en reikwijdte' },
    'Preguntas frecuentes': { en: 'Frequently asked questions', fr: 'Questions fréquentes', de: 'Häufige Fragen', it: 'Domande frequenti', pt: 'Perguntas frequentes', nl: 'Veelgestelde vragen' },
    'Ficha': { en: 'Activity card', fr: 'Fiche', de: 'Aktivität', it: 'Scheda', pt: 'Ficha', nl: 'Fiche' }
  };

  const translateLabel = text => {
    const l = getLang();
    if (l === 'es') return text;
    if (linkLabels[text]?.[l]) return linkLabels[text][l];
    return typeof window.noextTranslate === 'function' ? window.noextTranslate(text) : text;
  };

  (document.getElementById('contactDock') || document.body).insertAdjacentHTML(
    'afterbegin',
    `<button id="chatBtn" type="button" title="Asistente Nómada" aria-label="Abrir asistente Nómada" aria-expanded="false" aria-controls="chatPanel"><img src="${logo}" alt="" width="44" height="44"><span class="chat-btn-label">¿Dudas?</span></button>`
  );
  document.body.insertAdjacentHTML(
    'beforeend',
    `<section id="chatPanel" role="dialog" aria-modal="false" aria-labelledby="chatTitle" hidden lang="es" translate="no"><header class="chat-header"><img class="chat-avatar-logo" src="${logo}" alt="" width="44" height="44"><div><h2 class="chat-nombre" id="chatTitle">Asistente Nómada</h2><p class="chat-estado">Guía de la web · en español</p></div><button class="chat-close" id="chatClose" type="button" aria-label="Cerrar asistente">×</button></header><div class="chat-body" id="chatBody" role="log" aria-label="Conversación" aria-live="polite" aria-relevant="additions"></div><div class="chat-controls"><div class="chat-quick-btns" id="chatQuick" aria-label="Sugerencias"></div><form class="chat-input-row" id="chatForm"><label class="sr-only" for="chatInput">Escribe tu pregunta</label><input id="chatInput" autocomplete="off" placeholder="Ej.: material para kayak" maxlength="400"><button type="submit">Enviar</button></form><div class="chat-tools"><button type="button" id="chatClear">Reiniciar</button><a href="contacto.html">Contacto</a><a href="faq.html">FAQ</a></div><p class="chat-privacy">Respuestas locales de la web, sin IA generativa. La conversación no se envía ni se guarda.</p></div></section>`
  );

  const $ = id => document.getElementById(id);
  const panel = $('chatPanel');
  const button = $('chatBtn');
  const body = $('chatBody');
  const input = $('chatInput');

  let started = false;
  let context = null;
  let pages = [];
  let generation = 0;
  let indexRequest;

  function updateUI() {
    const lang = getLang();
    const copy = t();
    panel.lang = lang;
    button.setAttribute('aria-label', copy.fabAria);
    button.setAttribute('title', copy.title);
    const lbl = button.querySelector('.chat-btn-label');
    if (lbl) lbl.textContent = copy.fab;
    $('chatTitle').textContent = copy.title;
    panel.querySelector('.chat-estado').textContent = copy.status;
    $('chatClose').setAttribute('aria-label', copy.close);
    panel.querySelector('label[for="chatInput"]').textContent = copy.inputLabel;
    input.placeholder = copy.placeholder;
    $('chatForm').querySelector('button').textContent = copy.send;
    $('chatClear').textContent = copy.clear;
    const contactLink = panel.querySelector('.chat-tools a[href="contacto.html"]');
    if (contactLink) contactLink.textContent = copy.contact;
    const faqLink = panel.querySelector('.chat-tools a[href="faq.html"]');
    if (faqLink) faqLink.textContent = copy.faq;
    panel.querySelector('.chat-privacy').textContent = copy.privacy;
  }

  window.addEventListener('noext:languagechange', () => {
    updateUI();
    if (started && body.children.length <= 1) {
      suggestions(t().defaults);
    }
  });

  function loadIndex() {
    if (!indexRequest) {
      indexRequest = fetch('assets/data/assistant-index.json?v=20261229')
        .then(response => {
          if (!response.ok) throw new Error('No se pudo cargar el índice');
          return response.json();
        })
        .then(data => { pages = data.pages || []; })
        .catch(() => { indexRequest = undefined; });
    }
    return indexRequest;
  }

  function suggestions(items) {
    const list = items || t().defaults;
    const host = $('chatQuick');
    host.replaceChildren();
    list.forEach(text => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chat-quick';
      b.textContent = text;
      b.onclick = () => ask(text, text);
      host.append(b);
    });
  }

  function message(text, links = [], user = false) {
    const row = document.createElement('div');
    const bubble = document.createElement('div');
    const p = document.createElement('p');
    row.className = `chat-msg ${user ? 'user' : 'bot'}`;
    bubble.className = 'chat-burbuja';
    p.textContent = text;
    bubble.append(p);
    if (links.length) {
      const list = document.createElement('ul');
      list.className = 'chat-result-links';
      links.forEach(([label, href]) => {
        if (!/^[a-z0-9-]+\.html(?:#[a-z0-9-]+)?$/i.test(href)) return;
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = href;
        a.textContent = translateLabel(label);
        li.append(a);
        list.append(li);
      });
      bubble.append(list);
    }
    row.append(bubble);
    body.append(row);
    while (body.children.length > 80) body.firstElementChild.remove();
    body.scrollTop = body.scrollHeight;
  }

  function welcome() {
    message(t().welcome);
    suggestions(t().defaults);
  }

  function open(value) {
    updateUI();
    panel.hidden = !value;
    panel.classList.toggle('open', value);
    button.setAttribute('aria-expanded', String(value));
    document.body.classList.toggle('chat-is-open', value);
    if (value) {
      if (!started) { welcome(); started = true; }
      input.focus();
    } else {
      button.focus();
    }
  }

  const activities = [
    ['kayak', /kayak|caiaque|kajak/, 'kayak-mar.html'],
    ['snorkel', /snorkel/, 'snorkel-aventura.html'],
    ['Open Water', /open water|ssi/, 'open-water.html'],
    ['buceo', /buceo|inmersion/, 'bautismo-buceo.html'],
    ['parapente', /parapente|paraglid|parapend|gleitschirm/, 'parapente.html'],
    ['paramotor / paratrike', /paratrike|paramotor/, 'paramotor.html'],
    ['senderismo', /senderismo|caminar|trekking/, 'senderismo-guiado.html'],
    ['vía ferrata', /ferrata|klettersteig/, 'via-ferrata.html'],
    ['rápel', /rapel|abseil|rappel/, 'rapel.html'],
    ['BTT', /\bbtt\b|bici|ciclismo|mtb/, 'btt-costera.html'],
    ['coasteering', /coasteering/, 'coasteering.html'],
    ['espeleología', /espeleo|cueva|caving|speleo/, 'articulo-destinos-espeleologia.html'],
    ['escalada', /escalada|climbing|klettern/, 'articulo-destinos-escalada.html'],
    ['barranquismo', /barranco|barranquismo|canyon/, 'articulo-destinos-barranquismo.html'],
    ['puenting / rope jumping / paracaidismo', /puenting|rope jumping|paracaid/, 'actividades.html']
  ];

  function curated(q) {
    const selected = activities.find(a => a[1].test(q));
    if (selected) context = selected;
    const safety = ['Requisitos y seguridad', 'seguridad.html'];
    const contact = ['Canales de contacto', 'contacto.html'];

    if (/emergencia|accidente ahora|socorro|me ahogo|112/.test(q)) return [r('emergency'), [safety]];
    if (/buce|inmersi/.test(q) && /volar|vuelo|avion|altitud/.test(q)) return [r('divingFly'), [safety]];
    if (/reserv|pagar|comprar|contratar|disponibilidad/.test(q)) return [r('booking'), [contact, ['Qué es este proyecto', 'proyecto-academico.html']]];
    if (/meteo|aemet|windy|oleaje|viento|lluvia|tormenta|tiempo/.test(q)) return [r('weather'), [['Meteorología y seguridad', 'seguridad.html#referencia-meteo'], ...(context ? [[context[0], context[2]]] : [])]];
    if (/mapa|zonas|donde|cabo cope|almenara|espuna|almadenes|mar menor|cuatro calas/.test(q)) return [r('map'), [['Mapa interactivo de zonas', 'zonas.html#mapa-interactivo']]];
    if (/encaja|recomienda|empezar|principiante|elegir|suit/.test(q)) return [r('recommender'), [['Recomendador de actividades', 'actividades.html#activity-recommender'], ['Packs y bonos', 'packs.html']]];
    if (/intermodular|resumen|presentacion|modulos|profesores|profesorado|segundo|2 gmn/.test(q)) return [r('project'), [['Resumen en 60 segundos', 'proyecto-intermodular.html#resumen-ejecutivo'], ['Memoria intermodular', 'proyecto-intermodular.html'], ['Curso y profesorado', 'segundo-gmn.html']]];
    if (/nuria|diego|fundador|trayectoria|cronologia|equipo/.test(q)) return [r('founder'), [['Fundador', 'fundador.html#cronologia-aventuras'], ['Equipo', 'equipo.html#direccion-principal']]];
    if (/contact|whatsapp|correo|email|telefono|telegram/.test(q)) return [r('contact'), [contact]];
    if (/blog|guia|articulo|destino/.test(q)) return [r('blog'), [['Blog y guías', 'blog.html#guias-de-aventura'], ['Vía ferrata en España', 'articulo-destinos-via-ferrata.html']]];
    if (/material|checklist|llevar|ropa|calzado|equipamiento/.test(q)) return [r('gear'), [...(context ? [[context[0], context[2]]] : []), ['Material y marcas', 'material.html'], ['Blog y guías', 'blog.html#guias-de-aventura']]];
    if (/precio|cuanto|coste|regal|bono|pack/.test(q)) return [r('prices'), [['Packs y bonos', 'packs.html'], ['Economía del proyecto', 'proyecto-intermodular.html#viabilidad']]];
    if (/familia|nino|hijo|colegio|grupo/.test(q)) return [r('groups'), [['Propuestas para grupos', 'grupos.html'], ['Naturaleza y educación', 'naturaleza.html']]];
    if (/logbook|insignia|credencial/.test(q)) return [r('logbook'), [['Explorar Logbook', 'logbook.html'], ['Credenciales y alcance', 'certificaciones.html']]];
    if (/no se nadar|vertigo|miedo|edad|embaraz|lesion|medic|segur/.test(q)) return [r('safety'), [safety, ...(context ? [[context[0], context[2]]] : [])]];
    if (selected) return [`${translateLabel('Ficha')}: ${selected[0]}`, [[selected[0], selected[2]], ['Material y marcas', 'material.html'], safety]];
    if (/^(hola|buenas|ayuda|gracias|muchas gracias)$/.test(q)) return [r('greet'), [], t().defaults];
    return null;
  }

  async function ask(raw, display = raw) {
    raw = raw.trim().slice(0, 400);
    if (!raw) return;
    const version = generation;
    message(display, [], true);
    input.value = '';
    const mapped = normalize(raw).split(' ').map(w => synonyms[w] || w).join(' ');
    const answer = curated(mapped);
    if (answer) {
      message(answer[0], answer[1] || []);
      suggestions(answer[2]);
      return;
    }
    await loadIndex();
    if (version !== generation) return;
    const stop = new Set('a al de del el en la las los un una y o que es hay para por con como donde quiero saber sobre me puedes mostrar tiene the and for with what how about les des pour que der die das und mit von per con il gli dei van het een voor hoe'.split(' '));
    const tokens = mapped.split(' ').filter(w => w.length > 2 && !stop.has(w));
    const matches = pages
      .map(p => {
        const title = normalize(p.title);
        const all = title + ' ' + normalize(p.keywords);
        const matched = tokens.filter(w => all.includes(w));
        const score = matched.reduce((n, w) => n + (title.includes(w) ? 8 : 2), 0) + (matched.length === tokens.length && tokens.length > 0 ? 10 : 0);
        return { ...p, score: matched.length ? score : 0 };
      })
      .filter(p => p.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);

    if (matches.length) message(t().searchIntro, matches.map(p => [p.title, p.href]));
    else message(t().notFound, [['Preguntas frecuentes', 'faq.html'], ['Canales de contacto', 'contacto.html']]);
    suggestions(t().defaults);
  }

  updateUI();
  button.onclick = () => open(panel.hidden);
  $('chatClose').onclick = () => open(false);
  $('chatClear').onclick = () => { generation++; context = null; body.replaceChildren(); welcome(); input.focus(); };
  $('chatForm').onsubmit = e => { e.preventDefault(); ask(input.value); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { e.preventDefault(); open(false); } });
})();
