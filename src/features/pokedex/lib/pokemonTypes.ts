export const TYPE_COLORS: Record<string, string> = {
  fire: '#F08030',
  water: '#6890F0',
  grass: '#78C850',
  electric: '#F8D030',
  psychic: '#F85888',
  normal: '#A8A878',
  fighting: '#C03028',
  flying: '#A890F0',
  poison: '#A040A0',
  ground: '#E0C068',
  rock: '#B8A038',
  bug: '#A8B820',
  ghost: '#705898',
  ice: '#98D8D8',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
}

export const TYPE_BG_COLORS: Record<string, string> = {
  fire: 'rgba(240,128,48,0.35)',
  water: 'rgba(104,144,240,0.35)',
  grass: 'rgba(120,200,80,0.35)',
  electric: 'rgba(248,208,48,0.35)',
  psychic: 'rgba(248,88,136,0.35)',
  normal: 'rgba(168,168,120,0.35)',
  fighting: 'rgba(192,48,40,0.35)',
  flying: 'rgba(168,144,240,0.35)',
  poison: 'rgba(160,64,160,0.35)',
  ground: 'rgba(224,192,104,0.35)',
  rock: 'rgba(184,160,56,0.35)',
  bug: 'rgba(168,184,32,0.35)',
  ghost: 'rgba(112,88,152,0.35)',
  ice: 'rgba(152,216,216,0.35)',
  dragon: 'rgba(112,56,248,0.35)',
  dark: 'rgba(112,88,72,0.35)',
  steel: 'rgba(184,184,208,0.35)',
  fairy: 'rgba(238,153,172,0.35)',
}

export const STAT_COLORS: Record<string, string> = {
  hp: '#FF5959',
  attack: '#F5AC78',
  defense: '#FAE078',
  'special-attack': '#9DB7F5',
  'special-defense': '#A7DB8D',
  speed: '#FA92B2',
}

export const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'SATK',
  'special-defense': 'SDEF',
  speed: 'SPD',
}

export function getTypeColor(type: string): string {
  return TYPE_COLORS[type] ?? '#A8A878'
}

export function getTypeBgColor(type: string): string {
  return TYPE_BG_COLORS[type] ?? 'rgba(168,168,120,0.35)'
}

export function getStatColor(stat: string): string {
  return STAT_COLORS[stat] ?? '#A8A878'
}

export function getStatLabel(stat: string): string {
  return STAT_LABELS[stat] ?? stat.toUpperCase()
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function formatId(id: number): string {
  return `#${String(id).padStart(3, '0')}`
}
