import type { Dictionary } from './types';

export const nl = {
  pages: {
    home: {
      title: 'Verkoop uw verhuurde woning.',
      kicker: 'Directe aankoop van verhuurd vastgoed',
      body: 'Huurbaken koopt verhuurde woningen en woongebouwen in Duitsland. Uw huurders blijven wonen, u hoeft geen bezichtigingsronde te organiseren en we spreken vooraf een planning af.',
      sections: [],
    },
    process: {
      title: 'Van eerste gesprek tot notaris',
      kicker: 'Hoe het werkt',
      body: 'U weet bij iedere stap waar u aan toe bent. De koop begint met een gesprek over het pand, de huur en uw planning.',
      sections: [
        {
          title: 'Deze stukken helpen bij de beoordeling',
          body: 'Houd huurovereenkomsten, een overzicht van de actuele kale huren, plattegronden en documenten over eigendom en onderhoud bij de hand. Voor een eerste gesprek zijn het adres en de hoofdlijnen voldoende. Deel huurdersgegevens pas als we een veilige manier van aanleveren hebben afgesproken.',
        },
        {
          title: 'De huur loopt door',
          body: 'Bij overdracht gaan de bestaande huurovereenkomsten in beginsel mee naar de koper. Ook afspraken over de huurwaarborg horen bij de overdracht. De notaris helpt bepalen welke afspraken in de koopakte moeten staan.',
        },
      ],
    },
    properties: {
      title: 'Verhuurd vastgoed dat bij ons past',
      kicker: 'Wat wij kopen',
      body: 'Van één appartement tot meerdere gebouwen. We bekijken het pand zoals het vandaag wordt gebruikt, met de huurcontracten en het onderhoud dat erbij horen.',
      sections: [
        {
          title: 'Een erfenis of stoppen met verhuren',
          body: 'Wilt u met andere erfgenamen verkopen of uw verhuuractiviteiten afbouwen? We bespreken wie moet tekenen en welke overdrachtsdatum voor u haalbaar is.',
        },
        {
          title: 'Achterstallig onderhoud of een lastige huursituatie',
          body: 'Vertel ons wat er speelt. We kunnen onderhoud, leegstand en een lopend huurgeschil meenemen in de beoordeling. Lopende huurrechten blijven uitgangspunt.',
        },
      ],
    },
    about: {
      title: 'Een directe koper met oog voor huurders',
      kicker: 'Over Huurbaken',
      body: 'Huurbaken is een fictieve vastgoedkoper voor deze ontwerpuitdaging. In dit scenario kopen we verhuurde woningen en gebouwen in Duitsland voor eigen rekening.',
      sections: [
        {
          title: 'Duidelijkheid vóór u beslist',
          body: 'We bespreken hoe een voorstel tot stand komt, welke informatie we nog nodig hebben en wie welke kosten draagt. U krijgt de afspraken op papier en kunt ze rustig laten beoordelen.',
        },
        {
          title: 'Een woning blijft iemands thuis',
          body: 'We houden rekening met bestaande huurovereenkomsten en vragen alleen om toegang als die voor de beoordeling nodig is. Waar een afspraak met een huurder nodig is, stemmen we die vooraf af.',
        },
      ],
    },
    faq: {
      title: 'Uw vragen over verkopen in verhuurde staat',
      kicker: 'Veelgestelde vragen',
      body: 'Over de prijs, uw huurders en wat u kunt verwachten bij de overdracht.',
      sections: [],
    },
    contact: {
      title: 'Vertel ons over uw pand.',
      kicker: 'Kennismaken',
      body: 'Met een paar gegevens kunnen we inschatten of uw pand bij Huurbaken past. U zit nergens aan vast.',
      sections: [],
    },
    thanks: {
      title: 'Bedankt voor uw aanvraag.',
      kicker: 'Aanvraag ontvangen',
      body: 'Uw gegevens zijn verwerkt door het demoformulier. Bewaar uw referentie als u deze aanvraag wilt terugvinden in uw eigen administratie.',
      sections: [
        {
          title: 'Hoe het in de praktijk zou gaan',
          body: 'Een medewerker zou uw gegevens doornemen en via uw voorkeurskanaal contact opnemen om het pand, de huur en de planning te bespreken. Deze fictieve demo stuurt standaard geen aanvraag door.',
        },
      ],
    },
    privacy: {
      title: 'Uw privacy',
      kicker: 'Juridische informatie',
      body: 'Huurbaken is een fictief bedrijf. Dit is een demonstratieformulier. Gebruik uitsluitend testgegevens.',
      sections: [
        {
          title: 'Welke gegevens en waarom',
          body: 'Het formulier verwerkt woninggegevens, uw contactgegevens, voorkeuren en eventuele opmerkingen om een verkoopaanvraag te demonstreren. Het slaat het concept in dit browsertabblad op. Deel geen gegevens van huurders.',
        },
        {
          title: 'Delen en bewaren',
          body: 'De standaarddemo bewaart geen ingediende contactgegevens op de server. De serverlog bevat een referentie en de uitkomst. Als de beheerder een webhook instelt, ontvangt die externe dienst de aanvraag en bepaalt de beheerder de bewaartermijn. Bij succesvolle indiening wordt uw concept gewist.',
        },
        {
          title: 'Uw rechten',
          body: 'Onder de AVG kunt u, waar van toepassing, inzage, correctie, verwijdering, beperking en overdraagbaarheid vragen of bezwaar maken. U kunt toestemming intrekken en een klacht indienen bij uw toezichthouder. Het adres op deze site is een testadres en ontvangt geen berichten.',
        },
      ],
    },
    imprint: {
      title: 'Colofon',
      kicker: 'Juridische informatie',
      body: 'Huurbaken is een fictief bedrijf voor een ontwerpuitdaging. Alle bedrijfs- en contactgegevens zijn testgegevens.',
      sections: [
        {
          title: 'Verantwoordelijk voor deze demonstratie',
          body: 'Huurbaken · Voorbeeldstraat 1 · 00000 Voorbeeldstad, Duitsland. Fictief registratienummer: HRB TEST-0000. E-mail: contact@huurbaken.example.',
        },
        {
          title: 'Algemene informatie',
          body: 'De site beschrijft een mogelijk verkoopproces voor verhuurd vastgoed in Duitsland. De informatie is algemeen. Een notaris of juridisch adviseur kan u adviseren over uw situatie.',
        },
      ],
    },
  },
  nav: {
    home: 'Startpagina',
    process: 'Hoe het werkt',
    properties: 'Wat wij kopen',
    about: 'Over ons',
    faq: 'Veelgestelde vragen',
    contact: 'Contact',
    thanks: 'Bedankt',
    privacy: 'Privacy',
    imprint: 'Colofon',
  },
  ui: {
    main: 'Hoofdnavigatie',
    skip: 'Naar inhoud',
    menu: 'Menu openen',
    close: 'Menu sluiten',
    legal: 'Juridische links',
    demo: 'Fictief bedrijf voor een ontwerpuitdaging. Uitsluitend testgegevens.',
    cta: 'Aanvraag starten',
    process: 'Bekijk het verkoopproces',
    properties: 'Bekijk alle pandtypen',
    backHome: 'Terug naar de startpagina',
    reference: 'Uw referentie',
    contactDetails: 'Contactgegevens',
    notFound: 'Deze pagina bestaat niet.',
    notFoundBody: 'Mogelijk is de pagina verplaatst of klopt het adres niet.',
    heroAction: 'Bespreek uw pand',
    heroAlt:
      'Architectuurtekening van drie aaneengesloten woongebouwen met verschillende gevels.',
    figure: 'Gevelstudie · Verhuurd wonen',
    why: 'Verkopen met de huur erbij',
    answer: 'Antwoorden vóór u beslist',
    faqLink: 'Alle veelgestelde vragen',
    formIntro:
      'Laat uw gegevens achter. Voor een eerste beoordeling zijn het pandtype, de plaats en een manier om u te bereiken voldoende.',
    footerPitch:
      'Directe aankoop van verhuurde woningen en woongebouwen in Duitsland.',
    closing: 'Wat zijn de mogelijkheden voor uw pand?',
    closingBody:
      'Begin met een vrijblijvende aanvraag. Een adres of een volledig dossier hoeft u nog niet te delen.',
    example: 'Fictieve gegevens',
    description:
      'Verkoop uw verhuurde woning of woongebouw in Duitsland rechtstreeks aan Huurbaken. De bestaande huur loopt door.',
  },
  facts: [
    'De huur loopt door',
    'Geen bezichtigingsronde',
    'Planning vooraf afgesproken',
  ],
  steps: [
    {
      title: 'Vertel over uw pand',
      body: 'Deel waar het pand staat, wat u verhuurt en wanneer u wilt verkopen.',
    },
    {
      title: 'Ontvang een voorstel',
      body: 'We bekijken huur, onderhoud en vergelijkbare verkopen. Als het pand past, krijgt u een voorstel met de voorwaarden.',
    },
    {
      title: 'Leg de afspraken vast',
      body: 'We bespreken de stukken en de overdrachtsdatum. Als het dossier compleet is, kan dit doorgaans binnen enkele weken worden voorbereid.',
    },
    {
      title: 'Draag over bij de notaris',
      body: 'U tekent de koopakte bij een Duitse notaris. Daarna volgen betaling en overdracht volgens de afspraken in de akte.',
    },
  ],
  types: [
    {
      title: 'Appartementen',
      body: 'Een verhuurd appartement binnen een vereniging van eigenaars.',
    },
    {
      title: 'Eengezinswoningen',
      body: 'Verhuurde rijwoningen en halfvrijstaande of vrijstaande woningen.',
    },
    {
      title: 'Woongebouwen',
      body: 'Een pand met meerdere zelfstandige woningen, volledig of deels verhuurd.',
    },
    {
      title: 'Gemengd vastgoed',
      body: 'Woningen boven bijvoorbeeld een winkel of praktijkruimte.',
    },
    {
      title: 'Portefeuilles',
      body: 'Meerdere verhuurde woningen of gebouwen in één verkoop.',
    },
  ],
  benefits: [
    {
      title: 'Huurders kunnen blijven',
      body: 'Het bestaande huurcontract vormt het uitgangspunt. U hoeft het pand niet leeg op te leveren.',
    },
    {
      title: 'Eén partij aan tafel',
      body: 'U spreekt rechtstreeks met de koper. Een openbare advertentie of reeks bezichtigingen is niet nodig.',
    },
    {
      title: 'Een planning die u vooraf kent',
      body: 'We bespreken uw gewenste overdrachtsdatum vroeg in het traject en leggen de afspraken vast.',
    },
  ],
  questions: [
    {
      title: 'Moeten mijn huurders vertrekken?',
      body: 'Nee. Bij verkoop van Duits verhuurd vastgoed gaat de bestaande huurovereenkomst in beginsel over op de koper. De verkoop op zich beëindigt de huur niet.',
    },
    {
      title: 'Hoe bepaalt Huurbaken een prijs?',
      body: 'We bekijken de ligging, actuele huren, onderhoud en vergelijkbare verkopen. Aantoonbare onderhoudskosten en bijzondere afspraken in het huurcontract wegen mee.',
    },
    {
      title: 'Hoe lang duurt het verkoopproces?',
      body: 'Een compleet dossier kan doorgaans binnen enkele weken worden beoordeeld en voorbereid. De datum hangt ook af van de notaris en eventueel benodigde toestemmingen.',
    },
    {
      title: 'Welke kosten betaal ik als verkoper?',
      body: 'Een aanvraag kost niets. Wie welke notariskosten en overige kosten draagt, leggen partijen vast in de koopakte. Vraag uw adviseur naar uw fiscale situatie.',
    },
    {
      title: 'Kopen jullie panden met achterstallig onderhoud?',
      body: 'Ja, die kunnen we beoordelen. Beschrijf bekende gebreken, geplande werkzaamheden en eventuele besluiten van de vereniging van eigenaars.',
    },
    {
      title: 'Kan ik me bedenken?',
      body: 'Een aanvraag en eerste gesprek zijn vrijblijvend. Laat u vóór het tekenen van een koopakte adviseren over de verplichtingen die dan ontstaan.',
    },
    {
      title: 'Welke gegevens hebben jullie nodig?',
      body: 'Voor het eerste contact volstaan pandtype, plaats en contactgegevens. Voor een voorstel vragen we later om huur-, eigendoms- en onderhoudsstukken.',
    },
    {
      title: 'Moet ik bezichtigingen organiseren?',
      body: 'U hoeft geen openbare bezichtigingsronde te houden. Als een opname nodig is, plannen we die in overleg en houden we rekening met de huurder.',
    },
    {
      title: 'Wat gebeurt er met de huurwaarborg?',
      body: 'De huurwaarborg hoort bij de overdracht. Het bedrag en de afspraken over de afhandeling staan in het overdrachtsdossier.',
    },
    {
      title: 'Hoe gaan jullie met mijn gegevens om?',
      body: 'Gebruik op deze demosite alleen testgegevens. De privacyverklaring beschrijft wat het formulier verwerkt en wat er bij een ingestelde webhook wordt doorgestuurd.',
    },
    {
      title: 'Kan ik verkopen als een deel leegstaat?',
      body: 'Ja. Geef aan welke woningen verhuurd of leeg zijn. Het verschil speelt mee in de beoordeling en de overdrachtsafspraken.',
    },
  ],
  form: {
    labels: {
      type: 'Pandtype',
      city: 'Plaats',
      postcode: 'Duitse postcode',
      units: 'Aantal eenheden',
      tenancy: 'Verhuursituatie',
      reason: 'Reden voor verkoop',
      timeline: 'Gewenste overdracht',
      notes: 'Toelichting',
      name: 'Volledige naam',
      email: 'E-mailadres',
      phone: 'Telefoonnummer',
      method: 'Contactvoorkeur',
      consent:
        'Ik geef toestemming om mijn gegevens voor deze aanvraag te verwerken.',
      website: 'Website',
    },
    options: {
      type: [
        'Appartement',
        'Eengezinswoning',
        'Woongebouw',
        'Gemengd vastgoed',
        'Portefeuille',
      ],
      tenancy: [
        'Volledig verhuurd',
        'Gedeeltelijk verhuurd',
        'Leegstaand',
        'Weet ik niet',
      ],
      reason: [
        'Erfenis',
        'Stoppen met verhuren',
        'Onderhoud of huursituatie',
        'Andere reden',
      ],
      timeline: [
        'Binnen enkele weken',
        'Binnen enkele maanden',
        'Nog geen voorkeur',
      ],
      method: ['E-mail', 'Telefoon'],
    },
    errors: {
      required: 'Vul dit veld in.',
      postcode: 'Vul een Duitse postcode van vijf cijfers in.',
      units: 'Vul een geheel aantal eenheden tussen 1 en 9999 in.',
      email: 'Vul een geldig e-mailadres in.',
      phone: 'Vul een geldig telefoonnummer in.',
      contact:
        'Vul uw e-mailadres of telefoonnummer in en controleer uw contactvoorkeur.',
      notes: 'Gebruik maximaal 1000 tekens.',
      consent: 'Geef toestemming om de aanvraag te versturen.',
      spam: 'De aanvraag kon niet worden gecontroleerd.',
      fast: 'Wacht een paar seconden en probeer opnieuw.',
      invalid: 'Controleer de ingevoerde gegevens.',
    },
    steps: ['Uw pand', 'Uw situatie', 'Contact'],
    progress: 'Voortgang aanvraag',
    next: 'Volgende stap',
    back: 'Vorige stap',
    submit: 'Verstuur aanvraag',
    sending: 'Bezig met versturen…',
    optional: 'optioneel',
    select: 'Maak een keuze',
    privacy: 'Lees de privacyverklaring',
    network: 'Versturen is niet gelukt. Probeer het opnieuw.',
    rate: 'Er zijn te veel aanvragen gedaan. Probeer het over enkele minuten opnieuw.',
    contactHint: 'Vul minimaal een e-mailadres of telefoonnummer in.',
  },
} satisfies Dictionary;
