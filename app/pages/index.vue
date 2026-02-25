<script setup lang="ts">
import ContainerMain from "~/components/ContainerMain.vue";
import BaseButton from "~/components/ui/BaseButton.vue";
</script>

<template>
  <section class="hero">
    <ContainerMain>
      <div class="hero__content">
        <h1>тестовое задание</h1>

        <BaseButton
          to="/catalog"
          variant="primary"
          class="hero__button"
          >В каталог</BaseButton
        >
      </div>
    </ContainerMain>
  </section>
</template>

<style scoped lang="scss">
.hero {
  display: flex;
  align-items: center;
  min-height: calc(100dvh - clamp(3.75rem, 2.101rem + 3.44vw, 5rem));

  h1 {
    font-weight: 500;
    font-size: 64px;
    line-height: 110%;
    text-transform: uppercase;
    color: $black;

    @media (max-width: 768px) {
      font-size: 40px;
      max-width: 200px;
    }

    @media (max-width: 576px) {
      font-size: 26px;
    }
  }

  &__button {
    margin-top: 40px;
  }
}
</style>
