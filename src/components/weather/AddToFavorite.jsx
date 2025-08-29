import Heart from '../../assets/heart.svg';
import HeartRed from '../../assets/heart-red.svg';
import { useContext, useEffect, useState } from 'react';
import { FavoriteContext } from '../../context';
import { WeatherContext } from '../../context';

export default function AddToFavorite() {
    const { weatherData } = useContext(WeatherContext);
    const { location, longitude, latitude } = weatherData;
    const [isFavorite, setIsFavorite] = useState(false);
    const { favorites, addToFavorite, removeFromFavorite } = useContext(FavoriteContext);

    useEffect(() => {
        const found = favorites.find(fav => fav.location === location);

        if (found) {
            setIsFavorite(found)
        }

    }, [])

    function handleFavorite() {
        const found = favorites.find(fav => fav.location === location);

        if (!found) {
            addToFavorite(latitude, longitude, location);
        } else {
            removeFromFavorite(location);
        }
        setIsFavorite(!isFavorite);

    }

    return (
        <div className="md:col-span-2">
            <div className="flex items-center justify-end space-x-6">
                <button
                    onClick={handleFavorite} className="text-sm md:text-base inline-flex items-center space-x-2 px-3 py-1.5 rounded-md bg-[#C5C5C54D]">
                    <span>Add to Favourite</span>
                    <img src={isFavorite ? HeartRed : Heart} alt="Heart" />
                </button>

            </div>
        </div>
    )
}
