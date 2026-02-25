<script setup lang="ts">
import CardProduct from "~/components/CardProduct.vue";
import BaseButton from "~/components/ui/BaseButton.vue";
import { useProducts } from "~/composables/useProducts";

const {
  products,
  currentPage,
  totalPages,
  loading,
  error,
  fetchInitialProducts,
  loadMore,
} = useProducts();

const { status } = await fetchInitialProducts(12);
const hasMore = computed(() => currentPage.value < totalPages.value);
</script>

<template>
  <section class="catalog">
    <ContainerMain>
      <div class="catalog__content">
        <h1>Каталог</h1>

        <div class="catalog__wrapper">
          <p
            v-if="status === 'pending'"
            class="catalog__status"
          >
            Загрузка...
          </p>
          <p
            v-else-if="error"
            class="catalog__status"
          >
            Произошла ошибка
          </p>
          <div
            v-else
            class="catalog__grid"
          >
            <CardProduct
              v-for="product in products"
              :key="product.id"
              :product="product"
            />
          </div>

          <div class="catalog__actions">
            <p
              v-if="loading"
              class="catalog__status-bottom"
            >
              Загрузка...
            </p>

            <BaseButton
              v-else-if="hasMore && !error"
              @click="loadMore"
              variant="outline"
              class="catalog__button"
            >
              Показать еще
            </BaseButton>

            <div
              v-if="error"
              class="catalog__error-block"
            >
              <p>Произошла ошибка, попробуйте позже</p>
              <BaseButton
                variant="outline"
                @click="loadMore"
              >
                Повторить
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </ContainerMain>
  </section>
</template>

<style scoped lang="scss">
.catalog {
  padding-bottom: 100px;

  &__content {
    margin-top: 100px;

    @media (max-width: 768px) {
      margin-top: 20px;
    }

    h1 {
      font-family: $font-family;
      font-weight: 500;
      font-size: 42px;
      line-height: 110%;
      text-transform: uppercase;
      color: $black;
      text-align: center;
    }
  }

  &__wrapper {
    margin-top: 110px;

    @media (max-width: 768px) {
      margin-top: 40px;
    }
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 40px;
    align-items: start;

    @media (max-width: 1024px) {
      grid-template-columns: repeat(3, 1fr);
    }

    @media (max-width: 768px) {
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
    }
  }

  &__button {
    margin-top: 50px;
    display: block;
    margin-left: auto;
    margin-right: auto;
  }

  &__error-block {
    margin-top: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 20px;

    p {
      font-weight: 400;
      font-size: 14px;
      line-height: 143%;
      color: $black;
    }
  }

  &__status-bottom {
    margin-top: 50px;
    font-weight: 400;
    font-size: 14px;
    line-height: 143%;
    color: $black;
    padding: 10px 29px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__status {
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 400;
    font-size: 14px;
    line-height: 143%;
    color: $black;
  }
}
</style>
