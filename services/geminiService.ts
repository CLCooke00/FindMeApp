import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const recipeSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            title: {
                type: Type.STRING,
                description: "The name of the recipe."
            },
            description: {
                type: Type.STRING,
                description: "A short, enticing summary of the dish."
            },
            ingredients: {
                type: Type.ARRAY,
                description: "A list of all ingredients required for the recipe, including quantities.",
                items: {
                    type: Type.STRING
                }
            },
            instructions: {
                type: Type.ARRAY,
                description: "Step-by-step instructions to prepare the dish.",
                items: {
                    type: Type.STRING
                }
            },
            prepTime: {
                type: Type.STRING,
                description: "Estimated preparation time, e.g., '15 minutes'."
            },
            cookTime: {
                type: Type.STRING,
                description: "Estimated cooking time, e.g., '30 minutes'."
            },
            nutrition: {
                type: Type.OBJECT,
                description: "Estimated nutritional information per serving.",
                properties: {
                    calories: {
                        type: Type.STRING,
                        description: "Estimated calories, e.g., '550 kcal'."
                    },
                    protein: {
                        type: Type.STRING,
                        description: "Estimated protein content, e.g., '30g'."
                    },
                    fat: {
                        type: Type.STRING,
                        description: "Estimated fat content, e.g., '20g'."
                    },
                    salt: {
                        type: Type.STRING,
                        description: "Estimated salt content, e.g., '1.5g'."
                    },
                },
                required: ["calories", "protein", "fat", "salt"]
            }
        },
        required: ["title", "description", "ingredients", "instructions", "prepTime", "cookTime", "nutrition"]
    }
};

export const fetchRecipes = async (ingredients: string[]): Promise<Recipe[]> => {
    if (ingredients.length === 0) {
        return [];
    }

    const prompt = `Generate 3 diverse and creative recipe ideas using the following ingredients: ${ingredients.join(', ')}. 
    You can also include common pantry staples like salt, pepper, oil, water, and basic spices if needed. 
    Ensure the recipes are distinct from each other. For example, if chicken is an ingredient, suggest one baked, one fried, and one soup-based recipe.
    For each recipe, also provide the estimated preparation time, cooking time, and nutritional information per serving (calories, protein, fat, salt).`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: recipeSchema,
            },
        });

        const responseText = response.text.trim();
        const recipes = JSON.parse(responseText) as Recipe[];
        return recipes;
    } catch (error) {
        console.error("Error generating recipes:", error);
        throw new Error("Failed to generate recipes. The model may be unable to process the request with the provided ingredients.");
    }
};
