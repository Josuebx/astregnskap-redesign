// Innhold hentet fra astregnskap.no – samme språk og tone som kunden bruker i dag.

export type NavItem = { label: string; href?: string };

// Samme menypunkter som originalen. Kun «Om oss» og «Våre tjenester» er bygget i denne versjonen.
export const nav: NavItem[] = [
  { label: 'Om oss', href: '/om-oss/' },
  { label: 'Våre tjenester', href: '/tjenester/' },
  { label: 'Våre kunder' },
  { label: 'Karriereside' },
  { label: 'Ansatte' },
  { label: 'Kontakt oss' },
];

export const contact = {
  company: 'AST Regnskap AS',
  street: 'Olav Tryggvasons gate 40',
  city: '7011 Trondheim',
  email: 'regnskap@astregnskap.no',
  linkedin: 'https://www.linkedin.com/company/ast-regnskap-as/',
  career: 'https://astregnskap.teamtailor.com/',
};

export const facts = [
  { value: 1997, prefix: '', suffix: '', label: 'Røtter tilbake til' },
  { value: 30, prefix: '', suffix: '+', label: 'Engasjerte medarbeidere' },
  { value: 300, prefix: '', suffix: '+', label: 'Selskaper vi har ansvar for' },
];

export const services = [
  {
    slug: 'regnskap',
    title: 'Regnskapstjenester',
    intro: 'Solid grunnmur for god økonomistyring',
    lead: 'Vi tilbyr komplette regnskapstjenester med fokus på kvalitet, effektivitet og oversikt.',
    image: 'svc-regnskap',
    alt: 'To kolleger ved en laptop med kaffekopper',
    items: [
      'Bokføring og løpende regnskap',
      'MVA-rapportering',
      'Avstemming og dokumentasjon',
      'Perioderapporter og resultatgjennomgang',
      'Årsregnskap og skattemelding',
      'Klientansvar og løpende rådgivning',
    ],
  },
  {
    slug: 'lonn-og-personal',
    title: 'Lønn og personal',
    intro: 'Korrekt, effektiv og regelriktig lønnshåndtering',
    lead: 'Vår lønnsavdeling sikrer trygghet og struktur i hele lønnsprosessen.',
    image: 'svc-lonn',
    alt: 'To kolleger ser på en laptop i et åpent kontorlandskap',
    items: [
      'Lønnskjøring og a-meldinger',
      'Refusjoner og rapportering',
      'Ferie, permisjoner og sykefravær',
      'Pensjon, OTP og arbeidsgiveravgift',
      'Rådgivning innen arbeidsforhold og rutiner',
    ],
  },
  {
    slug: 'radgivning-og-innsikt',
    title: 'Rådgivning og innsikt',
    intro: 'Når du trenger mer enn bokføring',
    lead: 'Vi bistår med innsikt og analyse som gir grunnlag for bedre beslutninger.',
    image: 'svc-radgivning',
    alt: 'Rådgiver i telefonsamtale med laptop på fanget',
    items: [
      'Budsjett og prognoser',
      'Likviditetsstyring',
      'Selskapsetablering og omorganisering',
      'Økonomisk struktur og internkontroll',
      'Rolle som sparringspartner for ledelse og eiere',
    ],
  },
  {
    slug: 'system-og-digitalisering',
    title: 'System og digitalisering',
    intro: 'Smart bruk av teknologi = enklere hverdag for deg',
    lead: 'Vi hjelper deg med å jobbe mer effektivt med riktige verktøy og gode prosesser.',
    image: 'svc-system',
    alt: 'Smilende medarbeider med kaffekopp foran en murvegg',
    items: [
      'Skybaserte regnskaps- og lønnssystemer',
      'Digital bilagsflyt og automatisering',
      'Systemoppsett og rutinebeskrivelser',
      'Integrasjoner mellom systemer (POS, nettbutikk, fakturaflyt)',
      'Opplæring og brukerstøtte',
    ],
  },
  {
    slug: 'tjenestepakker',
    title: 'Tjenestepakker',
    intro: 'Én størrelse passer ikke alle',
    lead: 'Vi tilbyr fleksible løsninger, enten du ønsker full tjenesteleveranse eller kun enkelte elementer.',
    image: 'svc-pakker',
    alt: 'Hender som skriver på et tastatur',
    items: [
      'Konsernselskaper og kjededrift',
      'Små og mellomstore bedrifter (SMB)',
      'Gründere og vekstselskaper',
      'Prosjektbaserte behov',
    ],
  },
];

export const values = [
  {
    letter: 'E',
    word: 'Eierskap',
    text: 'Vi tar ansvar. For kundene våre, for kvaliteten i leveransene og for hverandre. Eierskap handler om å se en oppgave og ta initiativ.',
  },
  {
    letter: 'L',
    word: 'Lidenskap',
    text: 'Vi bryr oss om faget vårt og engasjerer oss i å finne løsninger som gir verdi. Lidenskap merkes, både internt og ute hos kundene.',
  },
  {
    letter: 'S',
    word: 'Samspill',
    text: 'Vi tror på fellesskapet. Vi deler kunnskap, løser oppgaver sammen og spiller hverandre gode. Hos oss er det lov å spørre, og helt naturlig å hjelpe.',
  },
  {
    letter: 'K',
    word: 'Kremmerånd',
    text: 'Vi ser muligheter. Hos kundene, i markedet og i oss selv. Kremmerånd handler om å tenke nytt, skape verdi og bidra til vekst.',
  },
];

export const clients = [
  { name: 'Big Bite', tagline: 'Et lett valg', logo: 'big-bite' },
  { name: 'Jordbærpikene', tagline: 'Der folk og mat møtes', logo: 'jordbarpikene' },
  { name: 'GetInspired', tagline: 'Årets nettbutikk hele 3 ganger', logo: 'getinspired' },
  { name: 'Sabrura', tagline: 'Sushi til folket', logo: 'sabrura' },
  { name: 'Sot', tagline: 'Saftig burger og god stemning', logo: 'sot' },
  { name: 'Kompis', tagline: 'Den kule kompisen i nabolaget', logo: 'kompis' },
  { name: 'Matmegleren', tagline: 'Komplett logistikkløsning', logo: 'matmegleren' },
  { name: 'Bror Bar', tagline: 'Ekte burgere – ærlig service', logo: 'bror-bar' },
  { name: 'Grafen', tagline: 'Mat og hygge', logo: 'grafen' },
  { name: 'Flipper Kafe', tagline: 'En frodig oase på Grilstad', logo: 'flipper-kafe' },
  { name: 'Snurr Håndverksbakeri', tagline: 'Glad og mett', logo: 'snurr' },
];

export const team = [
  { name: 'Espen Skjevik', role: 'Daglig leder', img: 'espen-skjevik' },
  { name: 'Marte Aalberg', role: 'Avdelingsleder', img: 'marte-aalberg' },
  { name: 'Emil Berg', role: 'Avdelingsleder', img: 'emil-berg' },
  { name: 'Veronica Ringstad', role: 'Teamleder', img: 'veronica-ringstad' },
];

export const photo = (key: string) => ({
  src: `/img/photos/${key}-1800.webp`,
  srcset: `/img/photos/${key}-900.webp 900w, /img/photos/${key}-1800.webp 1800w`,
});
