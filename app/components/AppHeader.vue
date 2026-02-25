<script setup lang="ts">
import ContainerMain from "./ContainerMain.vue";

useHead({
  title: "Магазин",
  meta: [{ name: "description", content: "Описание моего крутого магазина" }],
});

const nav = [
  { name: "Мужчинам", link: "#" },
  { name: "Женщинам", link: "#" },
  { name: "Каталог", link: "/catalog" },
  { name: "Доставка", link: "#" },
  { name: "Блог", link: "#" },
  { name: "О нас", link: "#" },
];
</script>

<template>
  <header class="header">
    <ContainerMain class="header__container">
      <NuxtLink
        to="/"
        class="header__logo"
      >
        <div class="header__logo-rect"></div>
      </NuxtLink>

      <nav class="header__nav">
        <ul class="header__list">
          <li
            v-for="item in nav"
            :key="item.name"
            class="header__item"
          >
            <NuxtLink
              :to="item.link"
              class="header__link"
            >
              {{ item.name }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="header__actions">
        <button
          class="header__burger"
          aria-label="Menu"
        >
          <span class="header__burger-line"></span>
          <span class="header__burger-line"></span>
          <span class="header__burger-line"></span>
        </button>
      </div>
    </ContainerMain>
  </header>
</template>

<style scoped lang="scss">
.header {
  display: block;
  position: relative;
  width: 100%;
  z-index: 1000;

  &__container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 19px 15px;
  }

  &__logo-rect {
    width: 42px;
    height: 42px;
    background-color: $red;

    @media (max-width: 768px) {
      width: 28px;
      height: 28px;
    }
  }

  &__nav {
    margin: 0 auto;
    background-color: $grey;
    backdrop-filter: blur(100px);
    padding: 10px 24px;

    @media (max-width: 768px) {
      display: none;
    }
  }

  &__list {
    display: flex;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  &__item {
    &:not(:last-child) {
      margin-right: 25px;
    }
  }

  &__link {
    display: block;
    font-weight: 400;
    font-size: 14px;
    line-height: 143%;
    color: $black;
    transition: color 0.2s ease;

    &:hover {
      color: $red;
    }
  }

  &__actions {
    margin-left: auto;
    display: none;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;

    background: #d9d9d9;

    @media (max-width: 768px) {
      display: flex;
    }
  }

  &__burger {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 17px;
    height: 12px;
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 0;

    &-line {
      display: block;
      width: 100%;
      height: 2px;
      background-color: $black;
    }
  }
}
</style>
