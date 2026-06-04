async function fetchAPI(path: string) {
  try {
    const res = await fetch(path, {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("API Error:", res.status, path);
      return [];
    }

    return data;
  } catch (err) {
    console.error("Fetch Failed:", path, err);
    return [];
  }
}

// GET CATEGORY ID FROM SLUG
export async function getCategoryIdBySlug(slug: string) {
  const categories = await fetchAPI("/api/wc/products/categories");

  const match = categories.find((c: any) => c.slug === slug);

  return match?.id || null;
}

// PRODUCTS
export async function getProducts(params?: any) {
  const qs = new URLSearchParams();

  //  slug on url
  if (params?.category) {
    const { getCategoryIdBySlug } = await import("./woocommerce");

    const categoryId = await getCategoryIdBySlug(params.category);

    if (categoryId) {
      qs.append("category", categoryId);
    }
  }

  if (params?.tag) qs.append("tag", params.tag);
  if (params?.sort) qs.append("sort", params.sort);

  return fetchAPI(
    `/api/wc/products${qs.toString() ? `?${qs}` : ""}`
  );
}

// CATEGORIES
export function getCategories() {
  return fetchAPI("/api/wc/products/categories");
}

// TAGS
export function getTags() {
  return fetchAPI("/api/wc/products/tags");
}