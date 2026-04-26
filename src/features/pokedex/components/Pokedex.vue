<script setup lang="ts">
import { ref, onMounted } from 'vue-lynx'
import { usePokemonList } from '../composables/usePokemonList.js'
import { usePokemon } from '../composables/usePokemon.js'
import PokemonCard from './PokemonCard.vue'
import PokemonModal from './PokemonModal.vue'

const { items, loading, loadingMore, error, searchQuery, hasMore, loadInitial, loadMore } =
  usePokemonList()

const { pokemon: selectedPokemon, loading: pokemonLoading, load, clear } = usePokemon()

const modalVisible = ref(false)

onMounted(() => {
  loadInitial()
})

function selectPokemon(id: number) {
  modalVisible.value = true
  load(id)
}

function closeModal() {
  modalVisible.value = false
  clear()
}

function onSearchInput(e: any) {
  searchQuery.value = e.detail?.value ?? e.target?.value ?? ''
}
</script>

<template>
  <view class="Pokedex">

    <view class="Pokedex__header">
      <view class="Pokedex__titleRow">
        <view class="Pokedex__ball" />
        <text class="Pokedex__title">Pokédex</text>
      </view>
      <view class="Pokedex__searchWrap">
        <text class="Pokedex__searchIcon">🔍</text>
        <input
          class="Pokedex__searchInput"
          :value="searchQuery"
          placeholder="Buscar pokémon..."
          @input="onSearchInput"
        />
      </view>
    </view>

    <scroll-view
      :scroll-y="true"
      class="Pokedex__scroll"
      :lower-threshold="120"
      @scrolltolower="loadMore"
    >
      <view v-if="loading" class="Pokedex__state">
        <text class="Pokedex__stateText">Carregando...</text>
      </view>

      <view v-else-if="error" class="Pokedex__state">
        <text class="Pokedex__stateText Pokedex__stateText--error">{{ error }}</text>
        <view class="Pokedex__retryBtn" @tap="loadInitial">
          <text class="Pokedex__retryText">Tentar novamente</text>
        </view>
      </view>

      <view v-else class="Pokedex__grid">
        <view
          v-for="pkm in items"
          :key="pkm.id"
          class="Pokedex__cardWrap"
        >
          <PokemonCard :pokemon="pkm" @select="selectPokemon" />
        </view>

        <view v-if="items.length === 0" class="Pokedex__state">
          <text class="Pokedex__stateText">Nenhum pokémon encontrado</text>
        </view>
      </view>

      <view v-if="loadingMore" class="Pokedex__loadMore">
        <text class="Pokedex__loadMoreText">Carregando mais...</text>
      </view>

      <view v-if="!hasMore && items.length > 0" class="Pokedex__loadMore">
        <text class="Pokedex__loadMoreText">Todos os pokémons carregados</text>
      </view>
    </scroll-view>

    <PokemonModal
      v-if="modalVisible"
      :pokemon="selectedPokemon"
      :loading="pokemonLoading"
      @close="closeModal"
    />

  </view>
</template>

<style>
.Pokedex {
  height: 100vh;
  overflow: hidden;
  background: linear-gradient(160deg, #0a0a1a 0%, #12122e 45%, #0a1828 100%);
  display: flex;
  flex-direction: column;
}

.Pokedex__header {
  padding: 48px 16px 12px;
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.Pokedex__titleRow {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 14px;
}

.Pokedex__ball {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #ff6b6b, #cc0000);
  border: 2px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 0 12px rgba(255, 80, 80, 0.5);
  margin-right: 10px;
}

.Pokedex__title {
  font-size: 28px;
  font-weight: 800;
  color: #fff;
  letter-spacing: -0.5px;
}

.Pokedex__searchWrap {
  display: flex;
  flex-direction: row;
  align-items: center;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 14px;
  padding: 0 14px;
  height: 44px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
}

.Pokedex__searchIcon {
  font-size: 15px;
  margin-right: 8px;
}

.Pokedex__searchInput {
  flex: 1;
  font-size: 14px;
  color: #fff;
  background: transparent;
  border: none;
}

.Pokedex__scroll {
  flex: 1;
}

.Pokedex__grid {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  padding: 4px 2px;
}

.Pokedex__cardWrap {
  width: 50%;
  display: flex;
  padding: 6px;
  box-sizing: border-box;
}

.Pokedex__state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 16px;
}

.Pokedex__stateText {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.5);
  text-align: center;
}

.Pokedex__stateText--error {
  color: rgba(255, 100, 100, 0.8);
}

.Pokedex__retryBtn {
  margin-top: 16px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 10px 24px;
}

.Pokedex__retryText {
  font-size: 14px;
  font-weight: 600;
  color: #fff;
}

.Pokedex__loadMore {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.Pokedex__loadMoreText {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.35);
}
</style>
