import Credits from "./components/Credits";
import Map from "./components/Map";
import { LocationsProvider } from "./providers/LocationsProvider";

function App() {
  return (
    <LocationsProvider>
      <Credits />
      <Map />
    </LocationsProvider>
  );
}

export default App;
