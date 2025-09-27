export interface Nutrition {
  calories: string;
  protein: string;
  fat: string;
  salt: string;
}

export interface Recipe {
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  prepTime: string;
  cookTime: string;
  nutrition: Nutrition;
}
