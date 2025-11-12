import React from 'react';

const MovieCard = ({ myData }) => {
    const { title, id } = myData || {};

    // Primary: Unsplash Source (random). Fallback: picsum.photos if loading fails.
    const unsplash = `https://source.unsplash.com/random/600x400?sig=${id}`;
    const picsum = `https://picsum.photos/600/400?random=${id}`;

    // onError will swap to the fallback image if the primary fails
    const handleError = (e) => {
        if (e.target.src !== picsum) e.target.src = picsum;
    };

    return (
        <div className="card">
            <img
                className="card-img"
                src={unsplash}
                alt={title || 'card image'}
                loading="lazy"
                onError={handleError}
            />
        </div>
    );
};

export default MovieCard;