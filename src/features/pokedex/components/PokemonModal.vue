<script setup lang="ts">
import { computed } from 'vue-lynx'
import type { Root } from '../types/pokemon.js'
import {
  capitalize,
  formatId,
  getTypeColor,
  getTypeBgColor,
  getStatColor,
  getStatLabel,
} from '../lib/pokemonTypes.js'

const props = defineProps<{
  pokemon: Root | null
  loading: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const artworkUrl = computed(() =>
  props.pokemon?.sprites?.other?.['official-artwork']?.front_default ?? ''
)

const mainType = computed(() => props.pokemon?.types?.[0]?.type?.name ?? 'normal')

const headerBg = computed(() => getTypeBgColor(mainType.value))

const statBarWidth = (base: number) => `${Math.min((base / 255) * 100, 100)}%`
</script>

<template>
  <view class="ModalOverlay" @tap="emit('close')">
    <view class="ModalCard" @tap.stop>

      <view class="ModalCard__header" :style="{ background: headerBg }">
        <view class="ModalCard__closeBtn" @tap="emit('close')">
          <text class="ModalCard__closeIcon">✕</text>
        </view>

        <view v-if="loading" class="ModalCard__loading">
          <text class="ModalCard__loadingText">Carregando...</text>
        </view>

        <view v-else-if="pokemon" class="ModalCard__hero">
          <image :src="artworkUrl" class="ModalCard__artwork" />
          <view class="ModalCard__heroInfo">
            <text class="ModalCard__pokemonId">{{ formatId(pokemon.id) }}</text>
            <text class="ModalCard__pokemonName">{{ capitalize(pokemon.name) }}</text>
            <view class="ModalCard__types">
              <view
                v-for="t in pokemon.types"
                :key="t.slot"
                class="TypeBadge"
                :style="{ background: getTypeColor(t.type.name) }"
              >
                <text class="TypeBadge__label">{{ capitalize(t.type.name) }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <scroll-view scroll-y class="ModalCard__body">
        <view v-if="pokemon">

          <view class="ModalSection">
            <view class="ModalSection__row">
              <view class="ModalSection__infoBlock">
                <text class="ModalSection__label">Altura</text>
                <text class="ModalSection__value">{{ (pokemon.height / 10).toFixed(1) }} m</text>
              </view>
              <view class="ModalSection__divider" />
              <view class="ModalSection__infoBlock">
                <text class="ModalSection__label">Peso</text>
                <text class="ModalSection__value">{{ (pokemon.weight / 10).toFixed(1) }} kg</text>
              </view>
              <view class="ModalSection__divider" />
              <view class="ModalSection__infoBlock">
                <text class="ModalSection__label">Exp. Base</text>
                <text class="ModalSection__value">{{ pokemon.base_experience }}</text>
              </view>
            </view>
          </view>

          <view class="ModalSection">
            <text class="ModalSection__title">Habilidades</text>
            <view class="ModalSection__abilities">
              <view
                v-for="a in pokemon.abilities"
                :key="a.slot"
                class="AbilityTag"
              >
                <text class="AbilityTag__name">{{ capitalize(a.ability.name) }}</text>
                <text v-if="a.is_hidden" class="AbilityTag__hidden">oculta</text>
              </view>
            </view>
          </view>

          <view class="ModalSection">
            <text class="ModalSection__title">Atributos</text>
            <view
              v-for="s in pokemon.stats"
              :key="s.stat.name"
              class="StatRow"
            >
              <text class="StatRow__label">{{ getStatLabel(s.stat.name) }}</text>
              <text class="StatRow__value">{{ s.base_stat }}</text>
              <view class="StatRow__barTrack">
                <view
                  class="StatRow__barFill"
                  :style="{
                    width: statBarWidth(s.base_stat),
                    background: getStatColor(s.stat.name),
                  }"
                />
              </view>
            </view>
          </view>

        </view>
      </scroll-view>

    </view>
  </view>
</template>

<style>
.ModalOverlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.72);
  z-index: 100;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.ModalCard {
  width: 100%;
  height: 85vh;
  background: rgba(15, 15, 35, 0.97);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 24px 24px 0 0;
  box-shadow: 0 -8px 40px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.ModalCard__header {
  position: relative;
  padding: 16px 16px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.ModalCard__closeBtn {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.ModalCard__closeIcon {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
}

.ModalCard__loading {
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ModalCard__loadingText {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.6);
}

.ModalCard__hero {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding-top: 4px;
}

.ModalCard__artwork {
  width: 110px;
  height: 110px;
  margin-right: 16px;
}

.ModalCard__heroInfo {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.ModalCard__pokemonId {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 600;
}

.ModalCard__pokemonName {
  font-size: 24px;
  font-weight: 800;
  color: #fff;
  margin-bottom: 8px;
}

.ModalCard__types {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 6px;
}

.TypeBadge {
  padding: 3px 10px;
  border-radius: 20px;
  margin-right: 6px;
}

.TypeBadge__label {
  font-size: 11px;
  font-weight: 700;
  color: #fff;
}

.ModalCard__body {
  flex: 1;
  padding: 0 16px 24px;
}

.ModalSection {
  margin-top: 20px;
}

.ModalSection__title {
  font-size: 13px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.55);
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 10px;
}

.ModalSection__row {
  display: flex;
  flex-direction: row;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  padding: 14px 0;
}

.ModalSection__infoBlock {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.ModalSection__label {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
  margin-bottom: 4px;
}

.ModalSection__value {
  font-size: 15px;
  font-weight: 700;
  color: #fff;
}

.ModalSection__divider {
  width: 1px;
  background: rgba(255, 255, 255, 0.12);
  margin: 4px 0;
}

.ModalSection__abilities {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 8px;
}

.AbilityTag {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 10px;
  padding: 6px 12px;
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-right: 8px;
  margin-bottom: 4px;
}

.AbilityTag__name {
  font-size: 13px;
  color: #fff;
  font-weight: 600;
}

.AbilityTag__hidden {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.45);
  margin-left: 6px;
}

.StatRow {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 8px;
}

.StatRow__label {
  width: 42px;
  font-size: 11px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.55);
}

.StatRow__value {
  width: 32px;
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  text-align: right;
  margin-right: 10px;
}

.StatRow__barTrack {
  flex: 1;
  height: 6px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.StatRow__barFill {
  height: 100%;
  border-radius: 3px;
}
</style>
