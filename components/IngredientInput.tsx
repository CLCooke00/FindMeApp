
import React, { useState, KeyboardEvent } from 'react';

interface IngredientInputProps {
    ingredients: string[];
    setIngredients: (ingredients: string[]) => void;
    onGenerate: () => void;
    isLoading: boolean;
}

const IngredientInput: React.FC<IngredientInputProps> = ({ ingredients, setIngredients, onGenerate, isLoading }) => {
    const [currentIngredient, setCurrentIngredient] = useState('');

    const handleAddIngredient = () => {
        const trimmedIngredient = currentIngredient.trim();
        if (trimmedIngredient && !ingredients.includes(trimmedIngredient)) {
            setIngredients([...ingredients, trimmedIngredient]);
            setCurrentIngredient('');
        }
    };

    const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddIngredient();
        }
    };

    const handleRemoveIngredient = (ingredientToRemove: string) => {
        setIngredients(ingredients.filter(ing => ing !== ingredientToRemove));
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md w-full">
            <label htmlFor="ingredient-input" className="block text-lg font-medium text-gray-700 mb-2">
                What ingredients do you have?
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
                <input
                    type="text"
                    id="ingredient-input"
                    value={currentIngredient}
                    onChange={(e) => setCurrentIngredient(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="e.g., chicken breast, tomatoes, rice"
                    className="flex-grow p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                    disabled={isLoading}
                />
                <button
                    onClick={handleAddIngredient}
                    className="bg-green-600 text-white font-bold py-3 px-6 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition duration-300 disabled:bg-gray-400"
                    disabled={isLoading}
                >
                    Add
                </button>
            </div>
            
            <div className="mt-4 flex flex-wrap gap-2 min-h-[40px]">
                {ingredients.map((ingredient, index) => (
                    <span key={index} className="flex items-center bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                        {ingredient}
                        <button 
                            onClick={() => handleRemoveIngredient(ingredient)}
                            className="ml-2 text-green-600 hover:text-green-800 focus:outline-none"
                            disabled={isLoading}
                        >
                            &times;
                        </button>
                    </span>
                ))}
            </div>

            <div className="mt-6 text-center">
                 <button
                    onClick={onGenerate}
                    className="w-full sm:w-auto bg-blue-600 text-white font-bold py-3 px-10 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition transform hover:scale-105 duration-300 disabled:bg-gray-400 disabled:scale-100"
                    disabled={isLoading || ingredients.length === 0}
                >
                    {isLoading ? 'Thinking...' : 'Generate Recipes'}
                </button>
            </div>
        </div>
    );
};

export default IngredientInput;
