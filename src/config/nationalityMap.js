export const NATIONALITY_FLAGS = {
  // Italia
  'italy': 'it',
  'italian': 'it',

  // Gran Bretagna
  'britain': 'gb',
  'great britain': 'gb',
  'british': 'gb',

  // Germania
  'germany': 'de',
  'german': 'de',

  // Francia
  'france': 'fr',
  'french': 'fr',

  // Austria
  'austria': 'at',
  'austrian': 'at',

  // Svizzera
  'swiss': 'ch',
  'switzerland': 'ch',

  // Stati Uniti
  'united states': 'us',
  'united states of america': 'us',
  'usa': 'us',
  'american': 'us',

  // Olanda
  'netherlands': 'nl',
  'dutch': 'nl',

  // Altri paesi comuni in F1
  'spain': 'es',
  'spanish': 'es',
  'monaco': 'mc',
  'monegasque': 'mc',
  'australia': 'au',
  'australian': 'au',
  'canada': 'ca',
  'canadian': 'ca',
  'mexico': 'mx',
  'mexican': 'mx',
  'japan': 'jp',
  'japanese': 'jp',
  'finland': 'fi',
  'finnish': 'fi',
  'denmark': 'dk',
  'danish': 'dk',
  'thailand': 'th',
  'thai': 'th',
  'china': 'cn',
  'chinese': 'cn',
  'brazil': 'br',
  'brazilian': 'br',
  'new zealand': 'nz'
};

/**
 * Ritorna l'URL dell'immagine SVG della bandiera ufficiale
 */
export const getFlagByNationality = (nationality) => {
  if (!nationality) return '';
  const clean = nationality.toLowerCase().trim();
  const code = NATIONALITY_FLAGS[clean];
  
  if (!code) return ''; 
  
  return `https://flagcdn.com/${code}.svg`;
};