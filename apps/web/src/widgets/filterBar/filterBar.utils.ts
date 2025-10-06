import { ProductItem } from "../types";

export function sortByName(products: ProductItem[]): ProductItem[] {
  return [...products].sort((a, b) => a.name.localeCompare(b.name));
}

export function sortByExpiration(
  products: ProductItem[],
  order: "asc" | "desc" = "asc",
): ProductItem[] {
  const statusPriority = {
    EXPIRED: 1,
    "SHORT-TERM": 2,
    LONG_TERM: 3,
  };

  return [...products].sort((a, b) => {
    const comparison = statusPriority[a.status] - statusPriority[b.status];
    return order === "desc" ? -comparison : comparison;
  });
}

export function sortByGrammage(
  products: ProductItem[],
  order: "asc" | "desc" = "asc",
): ProductItem[] {
  return [...products].sort((a, b) => {
    const comparison = a.grammageAmount - b.grammageAmount;
    return order === "desc" ? -comparison : comparison;
  });
}
