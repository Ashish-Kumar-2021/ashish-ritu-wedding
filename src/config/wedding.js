/* ────────────────────────────────────────────────────────────────
   EDIT THIS FILE to change anything on the invitation.
   ──────────────────────────────────────────────────────────────── */
export const wedding = {
  groom: 'Ashish',
  bride: 'Ritu',

  // Drives the countdown. Format: YYYY-MM-DDTHH:MM:SS+05:30 (India time)
  dateTime: '2027-01-31T18:00:00+05:30',
  dateLabel: 'Sunday, 31 January 2027',
  city: 'Benipatti, Bihar',
  time: '6:00 PM',

  // Optional parents' lines, shown on the invitation card when filled in.
  groomParents: '', // e.g. 'Son of Shri ... & Smt. ...'
  brideParents: '', // e.g. 'Daughter of Shri ... & Smt. ...'

  // Artwork stored inside public/art/ (portrait 9:16 works best)
  art: {
    ganesha: '',
    cover: 'art/cover-bg.png',
  },

  // Your live address, e.g. 'https://ashish-ritu.netlify.app' (used for link previews)
  siteUrl: '',

  // Events shown in "The Celebrations"
  // icon: tilak | rings | mehendi | haldi | wedding | reception
  events: [
    {
      name: 'Haldi Ceremony',
      hindi: 'हल्दी',
      icon: 'haldi',
      date: 'Saturday, 30 January 2027',
      time: '11:00 AM',
      venue: 'At Our Residence',
    },
    {
      name: 'Mehendi Ceremony',
      hindi: 'मेहंदी',
      icon: 'mehendi',
      date: 'Saturday, 30 January 2027',
      time: '6:00 PM',
      venue: 'At Our Residence',
    },
    {
      name: 'Wedding Ceremony',
      hindi: 'शुभ विवाह',
      icon: 'wedding',
      date: 'Sunday, 31 January 2027',
      time: '6:00 PM',
      venue: 'SS Farms & Banquets, Nandi Bhauji Chowk, Benipatti, Bihar',
    },
  ],

  story: [
    {
      title: 'Our Beginning',
      text: 'Two families, two paths, and one gentle moment when they met. What began with a simple hello soon felt like something meant to be.',
    },
    {
      title: 'The Special Connection',
      text: 'Conversations grew longer, smiles came easier, and somewhere along the way each became the other’s favourite part of the day.',
    },
    {
      title: 'The Engagement',
      text: 'With rings, blessings and happy tears, a promise was made in the presence of those we love most.',
    },
    {
      title: 'Our Wedding Day',
      text: 'Around the sacred fire, seven steps and seven vows. The day two hearts begin one beautiful journey.',
    },
  ],

  gallery: [],

  venue: {
    name: 'SS Farms & Banquets',
    address: 'Nandi Bhauji Chowk, Benipatti, Teoth, Bihar 847230',
    mapQuery: 'SS Farms & Banquets, Nandi Bhauji Chowk, Benipatti, Teoth, Bihar 847230',
  },

  music: { src: 'music/wedding-theme.mp3', volume: 0.6, fadeSeconds: 3.5 },

  rsvp: {
    // 'whatsapp' : opens WhatsApp with the reply typed out; the guest presses send
    // 'netlify'  : Netlify Forms   |  'endpoint' : a form service such as Formspree
    mode: 'whatsapp',
    // Family WhatsApp number with country code, digits only.
    whatsapp: '918210110397',
    endpoint: '',
  },
}