import { useState ,useEffect} from "react";

function App() {
  const [data, setData] = useState(null);
  const [events, setEvents] = useState(null);
  const [fishData, setFishData] = useState(null);
  const [species, setSpecies] = useState("");
  
  const API_BASE_URL = "http://localhost:3000";

  useEffect(() => {
    fetch(API_BASE_URL)
      .then((response) => response.json())
      .then((data) => setData(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  const fetchEvents = () => {
    fetch(`${API_BASE_URL}/events`)
      .then((response) => response.json())
      .then((data) => setEvents(data))
      .catch((error) => console.error("Error fetching events:", error));
  };

  const fetchFishBySpecies = () => {
    if (!species.trim()) {
      alert("Please enter a species name");
      return;
    }
    fetch(`${API_BASE_URL}/fish/${encodeURIComponent(species)}`)
      .then((response) => response.json())
      .then((data) => setFishData(data))
      .catch((error) => console.error("Error fetching fish data:", error));
  };

  return (
    <div className="flex flex-col m-4 bg-blue-700 text-white p-4 ">
      <h1 className="text-xl font-bold text-amber-50">Marine Data API Response</h1>
      {data ? (
        <pre className="m-3 p-3 border-2 border-white ">{JSON.stringify(data, null, 2)}</pre>
      ) : (
        <p>Loading...</p>
      )}
      
      <button 
        onClick={fetchEvents}
        className="mt-4 bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded"
      >
        Fetch Database Events
      </button>
      
      <div className="mt-4">
        <input
          type="text"
          value={species}
          onChange={(e) => setSpecies(e.target.value)}
          placeholder="Enter species scientific name (e.g., Thunnus albacares)"
          className="px-3 py-2 text-black rounded mr-2 w-80"
        />
        <button 
          onClick={fetchFishBySpecies}
          className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
        >
          Fetch Fish Data
        </button>
      </div>
      
      {events && (
        <div className="mt-4">
          <h2 className="text-lg font-bold">Database Events:</h2>
          <pre className="m-3 p-3 border-2 border-white max-h-96 overflow-y-auto">
            {JSON.stringify(events, null, 2)}
          </pre>
        </div>
      )}
      
      {fishData && (
        <div className="mt-4">
          <h2 className="text-lg font-bold">Fish Data for "{species}":</h2>
          <pre className="m-3 p-3 border-2 border-white max-h-96 overflow-y-auto">
            {JSON.stringify(fishData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default App;
