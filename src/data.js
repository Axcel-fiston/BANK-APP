export const contacts = [
  { name: 'Mireille Niyonkuru', short: 'Mireille', phone: '+257 79 24 18 06', color: 'mireille' },
  { name: 'Jean-Claude Ndayishimiye', short: 'Jean-Claude', phone: '+257 71 83 42 17', color: 'jean' },
  { name: 'Francine Munezero', short: 'Francine', phone: '+257 68 19 75 40', color: 'francine' },
  { name: 'Eric Nkurunziza', short: 'Eric', phone: '+257 69 44 31 22', color: 'eric' },
];

export const formatBif = amount => `${new Intl.NumberFormat('en-US').format(amount)} BIF`;
