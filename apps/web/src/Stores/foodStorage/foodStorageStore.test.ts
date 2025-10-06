import { describe, it, expect, beforeEach, vi } from "vitest";

import { ProductItem } from "../../features/foodStorage/foodStorage.types";

import { FoodStorageStores } from "./foodStorage.stores";

vi.mock("../../mocks/STORAGEITEMS", () => ({
  STORAGE_ITEMS_MOCK: [],
}));

vi.mock("../../features/foodStorage/utils", () => ({
  calculationMacrosBasedOnWeight: (macroPer100g: number, grammage: number) => {
    return (macroPer100g * grammage) / 100;
  },
}));

describe("FoodStorageStores", () => {
  let store: FoodStorageStores;

  const createMockProduct = (overrides?: Partial<ProductItem>): ProductItem => ({
    id: "test-1",
    name: "Test Product",
    status: "long-term",
    nutritionClassificationLabel: "high-protein",
    novaScale: 1,
    macroPer100g: {
      protein: 20,
      kcal: 100,
      fat: 5,
      carbs: 10,
    },
    grammageAmount: 100,
    ...overrides,
  });

  beforeEach(() => {
    store = new FoodStorageStores();
    // Clear the initial productList from mocks
    store.productList = [];
  });

  describe("initialization", () => {
    it("should initialize with empty product list (when mocked)", () => {
      expect(store.productList).toEqual([]);
    });

    it("should initialize with default filter options", () => {
      expect(store.filterOptions).toBe("none");
    });

    it("should initialize with default sort options", () => {
      expect(store.sortOptions).toBe("none");
    });

    it("should have hasActiveFilters as false by default", () => {
      expect(store.hasActiveFilters).toBe(false);
    });
  });

  describe("addItem", () => {
    it("should add a product to the list", () => {
      const product = createMockProduct();
      
      store.addItem(product);

      expect(store.productList).toHaveLength(1);
      expect(store.productList[0]).toEqual(product);
    });

    it("should add multiple products", () => {
      const product1 = createMockProduct({ id: "1", name: "Product 1" });
      const product2 = createMockProduct({ id: "2", name: "Product 2" });
      const product3 = createMockProduct({ id: "3", name: "Product 3" });

      store.addItem(product1);
      store.addItem(product2);
      store.addItem(product3);

      expect(store.productList).toHaveLength(3);
      expect(store.productList.map(p => p.name)).toEqual([
        "ProductService 1",
        "ProductService 2",
        "ProductService 3",
      ]);
    });

    it("should preserve product properties", () => {
      const product = createMockProduct({
        id: "test-id",
        name: "Special Product",
        status: "short-term",
        nutritionClassificationLabel: "high-carb",
        novaScale: 3,
        macroPer100g: {
          protein: 15,
          kcal: 250,
          fat: 10,
          carbs: 30,
        },
        grammageAmount: 500,
      });

      store.addItem(product);

      const addedProduct = store.productList[0];
      expect(addedProduct).toEqual(product);
    });

    it("should allow adding products with same name (TODO: validation pending)", () => {
      const product1 = createMockProduct({ id: "1", name: "Same Name" });
      const product2 = createMockProduct({ id: "2", name: "Same Name" });

      store.addItem(product1);
      store.addItem(product2);

      expect(store.productList).toHaveLength(2);
    });

    it("should allow adding products with same id (TODO: validation pending)", () => {
      const product1 = createMockProduct({ id: "duplicate", name: "Product 1" });
      const product2 = createMockProduct({ id: "duplicate", name: "Product 2" });

      store.addItem(product1);
      store.addItem(product2);

      expect(store.productList).toHaveLength(2);
    });
  });

  describe("utiliseItem", () => {
    it("should remove item by id", () => {
      const product1 = createMockProduct({ id: "1", name: "Product 1" });
      const product2 = createMockProduct({ id: "2", name: "Product 2" });
      store.addItem(product1);
      store.addItem(product2);

      store.utiliseItem("1");

      expect(store.productList).toHaveLength(1);
      expect(store.productList[0].id).toBe("2");
    });

    it("should not affect other items when removing one", () => {
      const product1 = createMockProduct({ id: "1", name: "Product 1" });
      const product2 = createMockProduct({ id: "2", name: "Product 2" });
      const product3 = createMockProduct({ id: "3", name: "Product 3" });
      store.addItem(product1);
      store.addItem(product2);
      store.addItem(product3);

      store.utiliseItem("2");

      expect(store.productList).toHaveLength(2);
      expect(store.productList.map(p => p.id)).toEqual(["1", "3"]);
    });

    it("should handle removing non-existent item gracefully", () => {
      const product = createMockProduct({ id: "1" });
      store.addItem(product);

      store.utiliseItem("non-existent");

      expect(store.productList).toHaveLength(1);
      expect(store.productList[0].id).toBe("1");
    });

    it("should handle removing from empty list", () => {
      expect(() => store.utiliseItem("any-id")).not.toThrow();
      expect(store.productList).toHaveLength(0);
    });

    it("should remove last item in list", () => {
      const product = createMockProduct({ id: "only-one" });
      store.addItem(product);

      store.utiliseItem("only-one");

      expect(store.productList).toHaveLength(0);
    });
  });

  describe("filteredList", () => {
    beforeEach(() => {
      store.addItem(createMockProduct({ 
        id: "1", 
        name: "Protein 1", 
        nutritionClassificationLabel: "high-protein" 
      }));
      store.addItem(createMockProduct({ 
        id: "2", 
        name: "Carb 1", 
        nutritionClassificationLabel: "high-carb" 
      }));
      store.addItem(createMockProduct({ 
        id: "3", 
        name: "Protein 2", 
        nutritionClassificationLabel: "high-protein" 
      }));
      store.addItem(createMockProduct({ 
        id: "4", 
        name: "Fat 1", 
        nutritionClassificationLabel: "high-fat" 
      }));
    });

    it("should return all items when filter is none", () => {
      store.filterOptions = "none";

      expect(store.filteredList).toHaveLength(4);
    });

    it("should filter by high-protein", () => {
      store.filterOptions = "high-protein";

      const filtered = store.filteredList;
      expect(filtered).toHaveLength(2);
      expect(filtered.every(p => p.nutritionClassificationLabel === "high-protein")).toBe(true);
    });

    it("should filter by high-carb", () => {
      store.filterOptions = "high-carb";

      const filtered = store.filteredList;
      expect(filtered).toHaveLength(1);
      expect(filtered[0].nutritionClassificationLabel).toBe("high-carb");
    });

    it("should filter by high-fat", () => {
      store.filterOptions = "high-fat";

      const filtered = store.filteredList;
      expect(filtered).toHaveLength(1);
      expect(filtered[0].nutritionClassificationLabel).toBe("high-fat");
    });

    it("should return empty array when no items match filter", () => {
      store.productList = [
        createMockProduct({ id: "1", nutritionClassificationLabel: "high-protein" })
      ];
      store.filterOptions = "high-carb";

      expect(store.filteredList).toHaveLength(0);
    });

    it("should update when filter changes", () => {
      store.filterOptions = "high-protein";
      expect(store.filteredList).toHaveLength(2);

      store.filterOptions = "high-carb";
      expect(store.filteredList).toHaveLength(1);

      store.filterOptions = "none";
      expect(store.filteredList).toHaveLength(4);
    });
  });

  describe("clearFilters", () => {
    it("should reset filter options to none", () => {
      store.filterOptions = "high-protein";
      store.sortOptions = "name";

      store.clearFilters();

      expect(store.filterOptions).toBe("none");
    });

    it("should reset sort options to none", () => {
      store.filterOptions = "high-protein";
      store.sortOptions = "name";

      store.clearFilters();

      expect(store.sortOptions).toBe("none");
    });

    it("should work when filters are already cleared", () => {
      expect(() => store.clearFilters()).not.toThrow();
      expect(store.filterOptions).toBe("none");
      expect(store.sortOptions).toBe("none");
    });

    it("should affect filtered list", () => {
      store.addItem(createMockProduct({ 
        id: "1", 
        nutritionClassificationLabel: "high-protein" 
      }));
      store.addItem(createMockProduct({ 
        id: "2", 
        nutritionClassificationLabel: "high-carb" 
      }));

      store.filterOptions = "high-protein";
      expect(store.filteredList).toHaveLength(1);

      store.clearFilters();
      expect(store.filteredList).toHaveLength(2);
    });
  });

  describe("grabPortion", () => {
    it("should reduce grammage amount for specified item", () => {
      const product = createMockProduct({ id: "1", grammageAmount: 500 });
      store.addItem(product);

      store.grabPortion("1", 100);

      expect(store.productList[0].grammageAmount).toBe(400);
    });

    it("should not affect other items", () => {
      store.addItem(createMockProduct({ id: "1", grammageAmount: 500 }));
      store.addItem(createMockProduct({ id: "2", grammageAmount: 300 }));
      store.addItem(createMockProduct({ id: "3", grammageAmount: 200 }));

      store.grabPortion("2", 50);

      expect(store.productList[0].grammageAmount).toBe(500);
      expect(store.productList[1].grammageAmount).toBe(250);
      expect(store.productList[2].grammageAmount).toBe(200);
    });

    it("should allow grabbing full amount", () => {
      const product = createMockProduct({ id: "1", grammageAmount: 100 });
      store.addItem(product);

      store.grabPortion("1", 100);

      expect(store.productList[0].grammageAmount).toBe(0);
    });

    it("should allow negative result (no validation)", () => {
      const product = createMockProduct({ id: "1", grammageAmount: 50 });
      store.addItem(product);

      store.grabPortion("1", 100);

      expect(store.productList[0].grammageAmount).toBe(-50);
    });

    it("should handle decimal amounts", () => {
      const product = createMockProduct({ id: "1", grammageAmount: 100 });
      store.addItem(product);

      store.grabPortion("1", 33.5);

      expect(store.productList[0].grammageAmount).toBe(66.5);
    });

    it("should do nothing for non-existent id", () => {
      const product = createMockProduct({ id: "1", grammageAmount: 100 });
      store.addItem(product);

      store.grabPortion("non-existent", 50);

      expect(store.productList[0].grammageAmount).toBe(100);
    });

    it("should preserve other product properties", () => {
      const product = createMockProduct({ 
        id: "1", 
        name: "Test", 
        grammageAmount: 500,
        novaScale: 2 
      });
      store.addItem(product);

      store.grabPortion("1", 100);

      const updatedProduct = store.productList[0];
      expect(updatedProduct.name).toBe("Test");
      expect(updatedProduct.novaScale).toBe(2);
      expect(updatedProduct.grammageAmount).toBe(400);
    });

    it("should handle multiple grabs from same item", () => {
      const product = createMockProduct({ id: "1", grammageAmount: 1000 });
      store.addItem(product);

      store.grabPortion("1", 100);
      store.grabPortion("1", 200);
      store.grabPortion("1", 50);

      expect(store.productList[0].grammageAmount).toBe(650);
    });
  });

  describe("summaryMacroCalculation", () => {
    it("should return zeros for empty list", () => {
      const summary = store.summaryMacroCalculation;

      expect(summary).toEqual({
        kcal: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
      });
    });

    it("should calculate macros for single item", () => {
      store.addItem(createMockProduct({
        id: "1",
        macroPer100g: {
          protein: 20,
          kcal: 100,
          fat: 5,
          carbs: 10,
        },
        grammageAmount: 100, // 100g
      }));

      const summary = store.summaryMacroCalculation;

      expect(summary).toEqual({
        protein: 20, // 20 * 100 / 100
        kcal: 100,   // 100 * 100 / 100
        fat: 5,      // 5 * 100 / 100
        carbs: 10,   // 10 * 100 / 100
      });
    });

    it("should calculate macros for multiple items", () => {
      store.addItem(createMockProduct({
        id: "1",
        macroPer100g: { protein: 20, kcal: 100, fat: 5, carbs: 10 },
        grammageAmount: 100,
      }));
      store.addItem(createMockProduct({
        id: "2",
        macroPer100g: { protein: 10, kcal: 50, fat: 2, carbs: 5 },
        grammageAmount: 200,
      }));

      const summary = store.summaryMacroCalculation;

      expect(summary).toEqual({
        protein: 40,  // 20 + (10 * 2)
        kcal: 200,    // 100 + (50 * 2)
        fat: 9,       // 5 + (2 * 2)
        carbs: 20,    // 10 + (5 * 2)
      });
    });

    it("should handle fractional calculations", () => {
      store.addItem(createMockProduct({
        id: "1",
        macroPer100g: { protein: 20, kcal: 100, fat: 5, carbs: 10 },
        grammageAmount: 50, // half portion
      }));

      const summary = store.summaryMacroCalculation;

      expect(summary).toEqual({
        protein: 10,  // 20 * 50 / 100
        kcal: 50,     // 100 * 50 / 100
        fat: 2.5,     // 5 * 50 / 100
        carbs: 5,     // 10 * 50 / 100
      });
    });

    it("should calculate correctly after grabbing portions", () => {
      store.addItem(createMockProduct({
        id: "1",
        macroPer100g: { protein: 20, kcal: 100, fat: 5, carbs: 10 },
        grammageAmount: 200,
      }));

      let summary = store.summaryMacroCalculation;
      expect(summary.protein).toBe(40); // 20 * 200 / 100

      store.grabPortion("1", 100);

      summary = store.summaryMacroCalculation;
      expect(summary.protein).toBe(20); // 20 * 100 / 100
    });

    it("should update when items are added", () => {
      let summary = store.summaryMacroCalculation;
      expect(summary.kcal).toBe(0);

      store.addItem(createMockProduct({
        id: "1",
        macroPer100g: { protein: 20, kcal: 100, fat: 5, carbs: 10 },
        grammageAmount: 100,
      }));

      summary = store.summaryMacroCalculation;
      expect(summary.kcal).toBe(100);

      store.addItem(createMockProduct({
        id: "2",
        macroPer100g: { protein: 10, kcal: 50, fat: 2, carbs: 5 },
        grammageAmount: 100,
      }));

      summary = store.summaryMacroCalculation;
      expect(summary.kcal).toBe(150);
    });

    it("should update when items are removed", () => {
      store.addItem(createMockProduct({
        id: "1",
        macroPer100g: { protein: 20, kcal: 100, fat: 5, carbs: 10 },
        grammageAmount: 100,
      }));
      store.addItem(createMockProduct({
        id: "2",
        macroPer100g: { protein: 10, kcal: 50, fat: 2, carbs: 5 },
        grammageAmount: 100,
      }));

      let summary = store.summaryMacroCalculation;
      expect(summary.kcal).toBe(150);

      store.utiliseItem("1");

      summary = store.summaryMacroCalculation;
      expect(summary.kcal).toBe(50);
    });

    it("should handle large amounts", () => {
      store.addItem(createMockProduct({
        id: "1",
        macroPer100g: { protein: 20, kcal: 100, fat: 5, carbs: 10 },
        grammageAmount: 10000,
      }));

      const summary = store.summaryMacroCalculation;

      expect(summary).toEqual({
        protein: 2000,
        kcal: 10000,
        fat: 500,
        carbs: 1000,
      });
    });

    it("should handle items with zero grammage", () => {
      store.addItem(createMockProduct({
        id: "1",
        macroPer100g: { protein: 20, kcal: 100, fat: 5, carbs: 10 },
        grammageAmount: 0,
      }));

      const summary = store.summaryMacroCalculation;

      expect(summary).toEqual({
        protein: 0,
        kcal: 0,
        fat: 0,
        carbs: 0,
      });
    });
  });

  describe("integration scenarios", () => {
    it("should handle complete workflow: add, filter, grab, remove", () => {
      // Add items
      store.addItem(createMockProduct({
        id: "1",
        name: "Chicken",
        nutritionClassificationLabel: "high-protein",
        macroPer100g: { protein: 30, kcal: 150, fat: 3, carbs: 0 },
        grammageAmount: 500,
      }));
      store.addItem(createMockProduct({
        id: "2",
        name: "Rice",
        nutritionClassificationLabel: "high-carb",
        macroPer100g: { protein: 3, kcal: 130, fat: 1, carbs: 28 },
        grammageAmount: 300,
      }));
      store.addItem(createMockProduct({
        id: "3",
        name: "Salmon",
        nutritionClassificationLabel: "high-protein",
        macroPer100g: { protein: 25, kcal: 200, fat: 12, carbs: 0 },
        grammageAmount: 400,
      }));

      // Verify initial state
      expect(store.productList).toHaveLength(3);
      let summary = store.summaryMacroCalculation;
      expect(summary.protein).toBe(259); // (30*5) + (3*3) + (25*4)

      // Filter by protein
      store.filterOptions = "high-protein";
      expect(store.filteredList).toHaveLength(2);

      // Grab portions
      store.grabPortion("1", 200);
      store.grabPortion("3", 100);
      
      expect(store.productList.find(p => p.id === "1")?.grammageAmount).toBe(300);
      expect(store.productList.find(p => p.id === "3")?.grammageAmount).toBe(300);

      // Recalculate macros
      summary = store.summaryMacroCalculation;
      expect(summary.protein).toBe(174); // (30*3) + (3*3) + (25*3)

      // Remove item
      store.utiliseItem("2");
      expect(store.productList).toHaveLength(2);

      // Clear filters
      store.clearFilters();
      expect(store.filteredList).toHaveLength(2);
    });

    it("should handle rapid state changes", () => {
      for (let i = 0; i < 10; i++) {
        store.addItem(createMockProduct({
          id: `${i}`,
          grammageAmount: 100,
          macroPer100g: { protein: 10, kcal: 50, fat: 2, carbs: 5 },
        }));
      }

      expect(store.productList).toHaveLength(10);
      expect(store.summaryMacroCalculation.protein).toBe(100);

      // Remove half
      for (let i = 0; i < 5; i++) {
        store.utiliseItem(`${i}`);
      }

      expect(store.productList).toHaveLength(5);
      expect(store.summaryMacroCalculation.protein).toBe(50);

      // Grab portions from remaining
      for (let i = 5; i < 10; i++) {
        store.grabPortion(`${i}`, 50);
      }

      expect(store.summaryMacroCalculation.protein).toBe(25);
    });

    it("should handle filter changes with dynamic list", () => {
      store.addItem(createMockProduct({
        id: "1",
        nutritionClassificationLabel: "high-protein",
      }));

      store.filterOptions = "high-protein";
      expect(store.filteredList).toHaveLength(1);

      store.addItem(createMockProduct({
        id: "2",
        nutritionClassificationLabel: "high-protein",
      }));
      expect(store.filteredList).toHaveLength(2);

      store.addItem(createMockProduct({
        id: "3",
        nutritionClassificationLabel: "high-carb",
      }));
      expect(store.filteredList).toHaveLength(2);

      store.filterOptions = "high-carb";
      expect(store.filteredList).toHaveLength(1);
    });
  });

  describe("edge cases", () => {
    it("should handle products with all zero macros", () => {
      store.addItem(createMockProduct({
        id: "1",
        macroPer100g: { protein: 0, kcal: 0, fat: 0, carbs: 0 },
        grammageAmount: 100,
      }));

      const summary = store.summaryMacroCalculation;
      expect(summary).toEqual({ protein: 0, kcal: 0, fat: 0, carbs: 0 });
    });

    it("should handle products with very high macro values", () => {
      store.addItem(createMockProduct({
        id: "1",
        macroPer100g: { protein: 999, kcal: 9999, fat: 888, carbs: 777 },
        grammageAmount: 1000,
      }));

      const summary = store.summaryMacroCalculation;
      expect(summary.protein).toBe(9990);
      expect(summary.kcal).toBe(99990);
    });

    it("should handle grabbing zero amount", () => {
      store.addItem(createMockProduct({ id: "1", grammageAmount: 100 }));

      store.grabPortion("1", 0);

      expect(store.productList[0].grammageAmount).toBe(100);
    });

    it("should handle empty string id", () => {
      store.addItem(createMockProduct({ id: "", grammageAmount: 100 }));

      expect(() => store.grabPortion("", 50)).not.toThrow();
      expect(() => store.utiliseItem("")).not.toThrow();
    });

    it("should handle special characters in product names", () => {
      const product = createMockProduct({
        id: "1",
        name: "Test <script>alert('xss')</script> 🍕",
      });

      store.addItem(product);

      expect(store.productList[0].name).toBe("Test <script>alert('xss')</script> 🍕");
    });
  });
});

