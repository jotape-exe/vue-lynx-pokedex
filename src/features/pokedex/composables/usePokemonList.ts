import { ref, computed } from 'vue-lynx'
import { fetchPokemonList, getIdFromUrl, getOfficialArtworkUrl } from '../lib/pokemonApi.js'
import type { PokemonListItem } from '../types/pokemon.js'

export interface PokemonListEntry extends PokemonListItem {
  id: number
  artworkUrl: string
}

const LIMIT = 20

export function usePokemonList() {
  const items = ref<PokemonListEntry[]>([])
  const loading = ref(false)
  const loadingMore = ref(false)
  const error = ref<string | null>(null)
  const offset = ref(0)
  const hasMore = ref(true)
  const searchQuery = ref('')

  const filteredItems = computed(() => {
    const q = searchQuery.value.trim().toLowerCase()
    if (!q) return items.value
    return items.value.filter(p => p.name.includes(q))
  })

  function mapEntry(item: PokemonListItem): PokemonListEntry {
    const id = getIdFromUrl(item.url)
    return { ...item, id, artworkUrl: getOfficialArtworkUrl(id) }
  }

  async function loadInitial() {
    loading.value = true
    error.value = null
    try {
      const data = await fetchPokemonList(LIMIT, 0)
      items.value = data.results.map(mapEntry)
      offset.value = LIMIT
      hasMore.value = data.next !== null
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Falha ao carregar pokémons'
    } finally {
      loading.value = false
    }
  }

  async function loadMore() {
    if (loadingMore.value || !hasMore.value) return
    loadingMore.value = true
    try {
      const data = await fetchPokemonList(LIMIT, offset.value)
      items.value = [...items.value, ...data.results.map(mapEntry)]
      offset.value += LIMIT
      hasMore.value = data.next !== null
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Falha ao carregar mais pokémons'
    } finally {
      loadingMore.value = false
    }
  }

  return {
    items: filteredItems,
    loading,
    loadingMore,
    error,
    hasMore,
    searchQuery,
    loadInitial,
    loadMore,
  }
}
