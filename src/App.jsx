
import Page from "./Page";
import FavoriteProvider from "./providers/FavoriteProvider";
import LocationProvider from "./providers/LocationProvider";
import WeatherProvider from "./providers/WeatherProvider";

export default function App() {
  return (
    <>
      <LocationProvider>
        <WeatherProvider>
          <FavoriteProvider>
            <Page />
          </FavoriteProvider>
        </WeatherProvider>
      </LocationProvider>

    </>
  )
}