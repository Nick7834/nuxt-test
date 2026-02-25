import type { Product, ProductsResponse } from "~/types/product";

export const useProducts = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  
  const products = ref<Product[]>([]);
  const currentPage = ref(1);
  const totalPages = ref(1);
  const loading = ref(false);
  const error = ref<any>(null);

  const fetchInitialProducts = async (limit = 12) => {
    const { data, error: fetchError, status } = await useFetch<ProductsResponse>(API_URL, {
      query: { page: 1, limit },
    });

    if (data.value) {
      products.value = data.value.products;
      totalPages.value = data.value.totalPages;
      currentPage.value = data.value.currentPage;
    }
    
    error.value = fetchError.value;
    return { status };
  };

  const loadMore = async (limit = 12) => {
    if (loading.value || currentPage.value >= totalPages.value) return;

    loading.value = true;
    error.value = null;

    try {
      const response = await $fetch<ProductsResponse>(API_URL, {
        params: { page: currentPage.value + 1, limit },
      });

      products.value.push(...response.products);
      currentPage.value = response.currentPage;
      totalPages.value = response.totalPages;
    } catch (err) {
      error.value = err;
    } finally {
      loading.value = false;
    }
  };

  return {
    products,
    currentPage,
    totalPages,
    loading,
    error,
    fetchInitialProducts,
    loadMore
  };
};