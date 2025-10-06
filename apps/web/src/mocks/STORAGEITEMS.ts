import { ProductItem } from "../foodStorage/types";

export const STORAGE_ITEMS_MOCK : ProductItem[] = [
  {
    id: "1",
    name: "Chicken Breast",
    status: "SHORT-TERM",
    nutritionClassificationLabel: "high-protein",
    novaScale: 1,
    macroPer100g: {
      protein: 31,
      kcal: 165,
      fat: 3.6,
      carbs: 0
    },
    grammageAmount: 200
  },
  {
    id: "2",
    name: "Brown Rice",
    status: "LONG_TERM",
    nutritionClassificationLabel: "high-carb",
    novaScale: 1,
    macroPer100g: {
      protein: 2.6,
      kcal: 111,
      fat: 0.9,
      carbs: 23
    },
    grammageAmount: 300
  },
  {
    id: "3",
    name: "Avocado",
    status: "SHORT-TERM",
    nutritionClassificationLabel: "high-fat",
    novaScale: 1,
    macroPer100g: {
      protein: 2,
      kcal: 160,
      fat: 15,
      carbs: 9
    },
    grammageAmount:150
  },
  {
    id: "4",
    name: "Greek Yogurt",
    status: "SHORT-TERM",
    nutritionClassificationLabel: "high-protein",
    novaScale: 2,
    macroPer100g: {
      protein: 10,
      kcal: 59,
      fat: 0.4,
      carbs: 3.6
    },
    grammageAmount: 500
  },
  {
    id: "5",
    name: "Almonds",
    status: "LONG_TERM",
    nutritionClassificationLabel: "high-fat",
    novaScale: 1,
    macroPer100g: {
      protein: 21,
      kcal: 579,
      fat: 50,
      carbs: 22
    },
    grammageAmount: 150
  },
  {
    id: "6",
    name: "Salmon Fillet",
    status: "SHORT-TERM",
    nutritionClassificationLabel: "high-protein",
    novaScale: 1,
    macroPer100g: {
      protein: 25,
      kcal: 208,
      fat: 12,
      carbs: 0
    },
    grammageAmount:200
  },
  {
    id: "7",
    name: "Sweet Potato",
    status: "LONG_TERM",
    nutritionClassificationLabel: "high-carb",
    novaScale: 1,
    macroPer100g: {
      protein: 2,
      kcal: 86,
      fat: 0.1,
      carbs: 20
    },
    grammageAmount:500
  },
  {
    id: "8",
    name: "Eggs",
    status: "SHORT-TERM",
    nutritionClassificationLabel: "high-protein",
    novaScale: 1,
    macroPer100g: {
      protein: 13,
      kcal: 155,
      fat: 11,
      carbs: 1.1
    },
    grammageAmount:150
  },
  {
    id: "9",
    name: "Quinoa",
    status: "LONG_TERM",
    nutritionClassificationLabel: "high-protein",
    novaScale: 1,
    macroPer100g: {
      protein: 4.4,
      kcal: 120,
      fat: 1.9,
      carbs: 22
    }, grammageAmount:400
  },
  {
    id: "10",
    name: "Olive Oil",
    status: "LONG_TERM",
    nutritionClassificationLabel: "high-fat",
    novaScale: 2,
    macroPer100g: {
      protein: 0,
      kcal: 884,
      fat: 100,
      carbs: 0
    }, grammageAmount:400
  }
]