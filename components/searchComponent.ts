import { MealDBResponse } from '../types/screenProps';
import { Item } from '../types/screenProps';
import { getIngredients } from '../utils/utils';

export default async function searchRecipe(query: string): Promise<Item | null> {
  try {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    const data: MealDBResponse = await res.json();

    if (!data.meals || data.meals.length === 0) return null;

    const meal = data.meals[0]; 

    const ingredients: string [] = getIngredients(meal)

    const item: Item = {
      idMeal: meal.idMeal,
      strMeal: meal.strMeal,
      strCategory: meal.strCategory,
      strArea: meal.strArea,
      strInstructions: meal.strInstructions,
      strMealThumb: meal.strMealThumb,
      strTags: meal.strTags,
      strYoutube: meal.strYoutube,
      strIngredient: ingredients, 
      strMeasure: meal.strMeasure,
    };

    return item;
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function searchRandomRecipe() {
   try {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/random.php`);
    const data: MealDBResponse = await res.json();

    if (!data.meals || data.meals.length === 0) return null;

    const meal = data.meals[0];

    const ingredients: string[] = getIngredients(meal);

    const item: Item = {
      idMeal: meal.idMeal,
      strMeal: meal.strMeal,
      strCategory: meal.strCategory,
      strArea: meal.strArea,
      strInstructions: meal.strInstructions,
      strMealThumb: meal.strMealThumb,
      strTags: meal.strTags,
      strYoutube: meal.strYoutube,
      strIngredient: ingredients, 
      strMeasure: meal.strMeasure,
    };

    return item;
   } catch (err) {
    console.error(err);
    return null;
   }
}