import AsyncStorage from "@react-native-async-storage/async-storage";

export type Meal = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  createdAt: string;
};

const MEALS_KEY = "meals";

export const getMeals = async (): Promise<Meal[]> => {
  try {
    const data = await AsyncStorage.getItem(MEALS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error fetching meals:", error);
    return [];
  }
};

export const addMeal = async (meal: Omit<Meal, "id" | "createdAt">) => {
  try {
    const meals = await getMeals();
    const newMeal: Meal = {
      ...meal,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const updatedMeals = [newMeal, ...meals];
    await AsyncStorage.setItem(MEALS_KEY, JSON.stringify(updatedMeals));
  } catch (error) {
    console.error("Error adding meal:", error);
  }
};

export const deleteMeal = async (id: string) => {
  try {
    const meals = await getMeals();
    const updatedMeals = meals.filter((meal) => meal.id !== id);
    await AsyncStorage.setItem(MEALS_KEY, JSON.stringify(updatedMeals));
  } catch (error) {
    console.error("Error deleting meal:", error);
  }
};

export const clearMeals = async () => {
  try {
    await AsyncStorage.removeItem(MEALS_KEY);
  } catch (error) {
    console.error("Error clearing meals:", error);
  }
};
