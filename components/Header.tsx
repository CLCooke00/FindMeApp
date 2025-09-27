import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-white shadow-sm">
            <div className="max-w-5xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl font-bold text-gray-800 tracking-tight">
                    <span role="img" aria-label="chef emoji" className="mr-2">🧑‍🍳</span>
                    FindMeSomethingToEat!
                </h1>
                <p className="mt-2 text-lg text-gray-500">
                    Turn your pantry items into delicious meals.
                </p>
            </div>
        </header>
    );
};

export default Header;