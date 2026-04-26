import { ref } from 'vue-lynx'
import { fetchPokemon } from '../lib/pokemonApi.js'
import type { Root } from '../types/pokemon.js'

export function usePokemon() {
  const pokemon = ref<Root | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function load(idOrName: string | number) {
    loading.value = true
    error.value = null
    pokemon.value = null
    try {
      pokemon.value = await fetchPokemon(idOrName)
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Falha ao carregar pokémon'
    } finally {
      loading.value = false
    }
  }

  function clear() {
    pokemon.value = null
    error.value = null
  }

  return { pokemon, loading, error, load, clear }
}
