export interface Item {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags?: string;
  strYoutube?: string;
  strIngredient?: string[];
  strMeasure?: string;
}

export interface MealDBResponse {
  meals: Item[] | null;
}


export interface Folder {
  id: string;
  name: string;
  items: Item[];
}