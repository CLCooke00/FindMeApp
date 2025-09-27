import React from 'react';
import { Recipe } from '../types';

interface RecipeCardProps {
    recipe: Recipe;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105">
            <div className="p-6 md:p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{recipe.title}</h3>
                <p className="text-gray-600 mb-6">{recipe.description}</p>
                
                <div className="mt-4 mb-6 border-t border-b border-gray-200 py-3 flex flex-wrap justify-around items-center text-center gap-4 sm:gap-6">
                    <div className="flex items-center space-x-2 text-gray-700">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div>
                            <p className="font-semibold text-xs uppercase text-gray-500">Prep Time</p>
                            <p className="text-sm font-bold">{recipe.prepTime}</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-700">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7.C14 5 16.09 5.777 17.657 7.343A8 8 0 0117.657 18.657z" />
                        </svg>
                        <div>
                            <p className="font-semibold text-xs uppercase text-gray-500">Cook Time</p>
                            <p className="text-sm font-bold">{recipe.cookTime}</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-700">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <div>
                            <p className="font-semibold text-xs uppercase text-gray-500">Calories</p>
                            <p className="text-sm font-bold">{recipe.nutrition.calories}</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h4 className="text-lg font-semibold text-gray-700 border-b-2 border-green-500 pb-2 mb-4">Ingredients</h4>
                        <ul className="list-disc list-inside space-y-2 text-gray-600">
                            {recipe.ingredients.map((ingredient, index) => (
                                <li key={index}>{ingredient}</li>
                            ))}
                        </ul>
                         <h4 className="mt-8 text-lg font-semibold text-gray-700 border-b-2 border-green-500 pb-2 mb-4">Nutrition Facts</h4>
                        <div className="text-sm text-gray-600 space-y-1">
                            <p><strong className="font-medium text-gray-800">Protein:</strong> {recipe.nutrition.protein}</p>
                            <p><strong className="font-medium text-gray-800">Fat:</strong> {recipe.nutrition.fat}</p>
                            <p><strong className="font-medium text-gray-800">Salt:</strong> {recipe.nutrition.salt}</p>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold text-gray-700 border-b-2 border-green-500 pb-2 mb-4">Instructions</h4>
                        <ol className="list-decimal list-inside space-y-3 text-gray-600">
                            {recipe.instructions.map((step, index) => (
                                <li key={index}>{step}</li>
                            ))}
                        </ol>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecipeCard;
