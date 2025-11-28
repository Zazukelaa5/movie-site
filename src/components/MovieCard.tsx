import React from 'react';

interface MovieCardProps {
    title: string;
    image: string;
    rating: number;
}

const MovieCard: React.FC<MovieCardProps> = ({ title, image, rating }) => {
    return (
        <div className="bg-black text-red-500 rounded-lg shadow-lg overflow-hidden">
            <img src={image} alt={title} className="w-full h-48 object-cover" />
            <div className="p-4">
                <h2 className="text-xl font-bold">{title}</h2>
                <p className="text-sm">Rating: {rating}</p>
            </div>
        </div>
    );
};

export default MovieCard;