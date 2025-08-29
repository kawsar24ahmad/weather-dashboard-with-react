import { FavoriteContext } from "../context";
import { useLocalStorage } from "../hooks";

export default function FavoriteProvider({ children }) {

    const [favorites, setFavorites] = useLocalStorage("favorites", []);


    const addToFavorite = (latitude, longitude, location) => {
        setFavorites(
            [
                ...favorites,
                {
                    latitude: latitude,
                    longitude: longitude,
                    location: location
                }
            ]
        )
    }
    const removeFromFavorite = (location) => {
        const restFavorites = favorites.filter(fav => fav.location !== location);
        setFavorites(restFavorites);
    }

    return (
        <FavoriteContext.Provider value={{ favorites, addToFavorite, removeFromFavorite }}>
            {children}
        </FavoriteContext.Provider>
    )
}
