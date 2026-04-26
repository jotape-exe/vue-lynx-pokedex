<script setup lang="ts">
import { capitalize, formatId } from '../lib/pokemonTypes.js'
import type { PokemonListEntry } from '../composables/usePokemonList.js'

const props = defineProps<{
  pokemon: PokemonListEntry
}>()

const emit = defineEmits<{
  select: [id: number]
}>()
</script>

<template>
  <view class="PokemonCard" @tap="emit('select', pokemon.id)">
    <view class="PokemonCard__artWrap">
      <image :src="pokemon.artworkUrl" class="PokemonCard__art" />
    </view>
    <view class="PokemonCard__info">
      <text class="PokemonCard__id">{{ formatId(pokemon.id) }}</text>
      <text class="PokemonCard__name">{{ capitalize(pokemon.name) }}</text>
    </view>
  </view>
</template>

<style>
.PokemonCard {
  flex: 1;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.PokemonCard__artWrap {
  width: 100%;
  padding: 12px 12px 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.PokemonCard__art {
  width: 90px;
  height: 90px;
}

.PokemonCard__info {
  width: 100%;
  padding: 6px 10px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.PokemonCard__id {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
  font-weight: 600;
  letter-spacing: 0.5px;
}

.PokemonCard__name {
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  margin-top: 2px;
  text-align: center;
}
</style>
