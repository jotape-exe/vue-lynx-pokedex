import type { Root, PokemonListResponse } from '../types/pokemon.js'

const BASE_URL = 'https://pokeapi.co/api/v2'

// Lynx native: the AMD wrapper injects `fetch` as a local param set to `lynx.fetch`.
// Lynx web (worker): the injected `fetch` param is not a function, but globalThis.fetch is the real browser fetch.
const _fetch: typeof fetch =
  typeof globalThis !== 'undefined' && typeof (globalThis as any).fetch === 'function'
    ? (globalThis as any).fetch.bind(globalThis)
    : fetch

async function getJSON<T>(url: string): Promise<T> {
  const res = await _fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json() as Promise<T>
}

export function getIdFromUrl(url: string): number {
  const parts = url.split('/').filter(Boolean)
  return parseInt(parts[parts.length - 1])
}

export function getOfficialArtworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
}

export function fetchPokemonList(limit: number, offset: number): Promise<PokemonListResponse> {
  return getJSON(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`)
}

export function fetchPokemon(idOrName: string | number): Promise<Root> {
  return getJSON(`${BASE_URL}/pokemon/${idOrName}`)
}
