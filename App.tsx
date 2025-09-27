
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import IngredientInput from './components/IngredientInput';
import RecipeCard from './components/RecipeCard';
import LoadingSpinner from './components/LoadingSpinner';
import { fetchRecipes } from './services/geminiService';
import { Recipe } from './types';

const App: React.FC = () => {
    const [ingredients, setIngredients] = useState<string[]>(['chicken breast', 'rice', 'broccoli']);
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateRecipes = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setRecipes([]);

        try {
            const generatedRecipes = await fetchRecipes(ingredients);
            setRecipes(generatedRecipes);
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("An unknown error occurred.");
            }
        } finally {
            setIsLoading(false);
        }
    }, [ingredients]);
    
    const renderContent = () => {
        if (isLoading) {
            return <LoadingSpinner />;
        }
        if (error) {
            return (
                 <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative text-center" role="alert">
                    <strong className="font-bold">Oops! </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            );
        }
        if (recipes.length > 0) {
            return (
                <div className="grid gap-8 lg:gap-12">
                    {recipes.map((recipe, index) => (
                        <RecipeCard key={index} recipe={recipe} />
                    ))}
                </div>
            );
        }
        return (
            <div className="text-center py-10 px-6 bg-gray-100 rounded-lg">
                <h2 className="text-xl font-medium text-gray-700">Ready to cook something amazing?</h2>
                <p className="mt-2 text-gray-500">Add your ingredients above and click "Generate Recipes" to get started!</p>
            </div>
        );
    };

    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main className="flex-grow container mx-auto p-4 md:p-8 max-w-5xl">
                <section className="mb-8">
                    <IngredientInput 
                        ingredients={ingredients}
                        setIngredients={setIngredients}
                        onGenerate={handleGenerateRecipes}
                        isLoading={isLoading}
                    />
                </section>
                <section>
                    {renderContent()}
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default App;
