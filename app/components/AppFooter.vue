<script setup lang="ts"></script>

<template>
  <footer class="footer">
    <ContainerMain>
      <div class="footer__grid">
        <div class="footer__col">
          <h4 class="footer__title">Каталог</h4>
          <ul class="footer__list">
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >Все бренды</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >Nike</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >Adidas</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >Puma</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >New Balance</NuxtLink
              >
            </li>
          </ul>
        </div>

        <div class="footer__col">
          <h4 class="footer__title">Помощь</h4>
          <ul class="footer__list">
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >Доставка</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >Заказ и оплата</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >Обмен и Возврат</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >F.A.Q.</NuxtLink
              >
            </li>
          </ul>
        </div>

        <div class="footer__col">
          <h4 class="footer__title">Информация</h4>
          <ul class="footer__list">
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >Преимущества</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >Гарантия и безопасность</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >Индивидуальный заказ</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >Акции</NuxtLink
              >
            </li>
          </ul>
        </div>

        <div class="footer__col">
          <h4 class="footer__title">Компания</h4>
          <ul class="footer__list">
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >О нас</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >Блог</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >Отзывы</NuxtLink
              >
            </li>
            <li>
              <NuxtLink
                to="#"
                class="footer__link"
                >Контакты</NuxtLink
              >
            </li>
          </ul>
        </div>
      </div>
    </ContainerMain>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  background-color: $black;
  padding: 100px 0;
  color: $white;

  @media (max-width: 768px) {
    padding: 60px 0;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 60px;

    @media (max-width: 768px) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 576px) {
      grid-template-columns: 1fr;
    }
  }

  &__title {
    font-weight: 400;
    font-size: 14px;
    line-height: 140%;
    margin-bottom: 14px;
    color: $dark;
    text-transform: capitalize;
  }

  &__list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  &__link {
    display: block;
    color: $white;
    font-weight: 400;
    font-size: 14px;
    line-height: 140%;
    margin-bottom: 14px;
    transition: opacity 0.2s;

    &:hover {
      opacity: 0.7;
    }
  }
}
</style>
