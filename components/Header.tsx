
import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="text-center p-6">
            <h1 className="text-4xl md:text-5xl font-bold">
                <span className="text-red-500">VE03</span> <span className="text-yellow-400">Video Generator</span>
            </h1>
            <p className="text-gray-400 mt-2">Create professional product ads with the power of AI</p>
        </header>
    );
};
