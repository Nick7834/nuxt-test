<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    to?: string;
    type?: "button" | "submit" | "reset";
    variant?: "primary" | "outline";
    disabled?: boolean;
  }>(),
  {
    type: "button",
    variant: "primary",
    disabled: false,
  },
);

const isLink = computed(() => !!props.to);
const tag = computed(() =>
  isLink.value ? resolveComponent("NuxtLink") : "button",
);
</script>

<template>
  <component
    :is="tag"
    :to="to"
    :type="!to ? type : undefined"
    :class="['base-button', `is-${variant}`]"
    :disabled="disabled"
  >
    <slot />
  </component>
</template>

<style scoped lang="scss">
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 400;
  padding: 10px 29px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid transparent;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &.is-primary {
    background-color: $red;
    color: $white;
    &:hover:not(:disabled) {
      background-color: rgb(255, 0, 0, 0.7);
    }
  }

  &.is-outline {
    background-color: transparent;
    border-color: $black;
    color: $black;
    &:hover:not(:disabled) {
      background-color: $black;
      color: white;
    }
  }
}
</style>
