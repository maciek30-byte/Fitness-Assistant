import { ItemCardProps } from "../foodStorage/macroSummary/macroSummary";

export const SAMPLE_ITEMS: ItemCardProps[] = [
  {
    id: '1',
    name: 'Organic Chicken Breast',
    expirationDate: new Date('2025-02-15'),
    gramature: 500,
    macro: { protein: 115, carbs: 0, fat: 10, calories: 550 },
    category: 'high-protein',
    onGrabPortion: () => {},
    onUtilise: () => {}
  },
  {
    id: '2',
    name: 'Brown Rice',
    expirationDate: new Date('2025-12-31'),
    gramature: 1000,
    macro: { protein: 80, carbs: 770, fat: 22, calories: 3500 },
    category: 'high-carb',
    onGrabPortion: () => {},
    onUtilise: () => {}
  },
  {
    id: '3',
    name: 'Greek Yogurt',
    expirationDate: new Date('2025-01-30'),
    gramature: 200,
    macro: { protein: 20, carbs: 12, fat: 0, calories: 130 },
    category: 'high-protein',
    onGrabPortion: () => {},
    onUtilise: () => {}
  },
  {
    id: '4',
    name: 'Almonds',
    expirationDate: new Date('2025-06-15'),
    gramature: 100,
    macro: { protein: 21, carbs: 22, fat: 50, calories: 575 },
    category: 'high-fat',
    onGrabPortion: () => {},
    onUtilise: () => {}
  },
  {
    id: '5',
    name: 'Fresh Salmon',
    expirationDate: new Date('2025-01-28'),
    gramature: 300,
    macro: { protein: 66, carbs: 0, fat: 36, calories: 570 },
    category: 'high-protein',
    onGrabPortion: () => {},
    onUtilise: () => {}
  },
  {
    id: '6',
    name: 'Spinach',
    expirationDate: new Date('2025-01-26'),
    gramature: 150,
    macro: { protein: 4, carbs: 5, fat: 0, calories: 35 },
    category: 'balanced',
    onGrabPortion: () => {},
    onUtilise: () => {}
  }
];
