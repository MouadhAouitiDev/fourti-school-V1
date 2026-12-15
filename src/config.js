// Tous les textes et coordonnées du centre se modifient ici.

export const centre = {
  name: 'Fourti School Formation',
  baseline: 'Centre de formation à Tunis',
  // Lien vers la plateforme d'éducation en ligne
  platformUrl: 'https://plateforme.fourti-school.tn',
  phone: '+216 XX XXX XXX',
  email: 'contact@fourti-school.tn',
  address: 'Adresse du centre, Tunis',
  hours: 'Du lundi au samedi, de 8 h 30 à 19 h',
  // Optionnel : URL d'un service de formulaire (Formspree, Getform…).
  // Laisser vide pour ouvrir l'application e-mail du visiteur.
  formEndpoint: '',
}

// Petite mention sous les sessions : mettre '' une fois les vraies sessions saisies
export const sessionsNote = 'Sessions données en exemple, à remplacer.'

// mode : 'centre' (présentiel) ou 'en-ligne'
export const sessions = [
  { date: '2027-01-11', title: 'Développement web avec React', mode: 'centre', places: 6 },
  { date: '2027-01-13', title: 'Excel avancé et tableaux croisés', mode: 'en-ligne', places: 20 },
  { date: '2027-01-18', title: 'Anglais professionnel, niveau B1', mode: 'centre', places: 4 },
  { date: '2027-01-25', title: 'Marketing digital et réseaux sociaux', mode: 'en-ligne', places: 15 },
]

export const domains = [
  {
    title: 'Informatique et développement',
    text: 'Programmation, développement web, bases de données.',
    modes: ['centre', 'en-ligne'],
  },
  {
    title: 'Bureautique',
    text: 'Word, Excel, PowerPoint, du niveau débutant au niveau avancé.',
    modes: ['centre', 'en-ligne'],
  },
  {
    title: 'Langues',
    text: 'Anglais et français général ou professionnel, préparation aux tests.',
    modes: ['centre'],
  },
  {
    title: 'Gestion et comptabilité',
    text: 'Comptabilité générale, paie, gestion de trésorerie.',
    modes: ['centre'],
  },
  {
    title: 'Marketing digital',
    text: 'Réseaux sociaux, publicité en ligne, création de contenu.',
    modes: ['en-ligne'],
  },
  {
    title: 'Design graphique',
    text: 'Photoshop, Illustrator, Canva et bases de la mise en page.',
    modes: ['centre', 'en-ligne'],
  },
]

export const faq = [
  {
    q: 'Faut-il venir au centre pour suivre une formation en ligne ?',
    a: "Non. Les formations en ligne se suivent entièrement sur la plateforme, depuis un ordinateur ou un téléphone. Vous pouvez tout de même passer au centre pour une question.",
  },
  {
    q: 'Comment payer ma formation ?',
    a: 'Par carte bancaire sur la plateforme, par virement, ou en espèces à l’accueil du centre.',
  },
  {
    q: 'Est-ce que je reçois un certificat ?',
    a: 'Oui. Un certificat est remis à la fin de chaque formation, en présentiel comme en ligne.',
  },
  {
    q: 'Je ne sais pas quel niveau choisir. Que faire ?',
    a: 'Contactez-nous avec le formulaire ci-dessous ou passez au centre. Nous vous proposons un court test de niveau gratuit.',
  },
]
