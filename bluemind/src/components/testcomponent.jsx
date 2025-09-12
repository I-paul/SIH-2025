import { useState, useEffect } from "react";
import { fetchEvents, fetchFishBySpecies, testConnection } from "./utils/fetch";

function Test() {
  const [events, setEvents] = useState(null);
  const [fishData, setFishData] = useState(null);
  const [species, setSpecies] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState(null);

  // Test connection on component mount
  useEffect(() => {
    const testApiConnection = async () => {
      try {
        const result = await testConnection();
        setConnectionStatus(result);
      } catch (err) {
        setError("Failed to connect to API: " + err.message);
      }
    };
    testApiConnection();
  }, []);

  const handleFetchEvents = async () => {
    setLoading(true);
    setError(null);
    setFishData(null);
    try {
      const data = await fetchEvents();
      setEvents(data);
    } catch (err) {
      setError("Failed to fetch events: " + err.message);
      setEvents(null);
    } finally {
      setLoading(false);
    }
  };

  const handleFetchFish = async () => {
    if (!species.trim()) {
      setError("Please enter a species name");
      return;
    }
    
    setLoading(true);
    setError(null);
    setEvents(null);
    try {
      const data = await fetchFishBySpecies(species);
      setFishData(data);
    } catch (err) {
      setError("Failed to fetch fish data: " + err.message);
      setFishData(null);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="flex flex-col m-4 bg-blue-700 text-white p-4 w-full min-h-screen">
      <h1 className="text-xl font-bold text-amber-50">Marine Data Response</h1>
      
      {/* Connection Status */}
      {connectionStatus && (
        <div className="mt-2 p-2 bg-green-600 rounded">
          <p>✅ {connectionStatus.message}</p>
        </div>
      )}
      
      {/* Error Display */}
      {error && (
        <div className="mt-2 p-2 bg-red-600 rounded">
          <p>❌ {error}</p>
        </div>
      )}
      
      {/* Loading Indicator */}
      {loading && (
        <div className="mt-2 p-2 bg-yellow-600 rounded">
          <p>⏳ Loading...</p>
        </div>
      )}
      
      <button 
        onClick={handleFetchEvents}
        disabled={loading}
        className="mt-4 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-500 px-4 py-2 rounded"
      >
        Fetch Database Events
      </button>
      
      <div className="mt-4">
        <input
          type="text"
          value={species}
          onChange={(e) => setSpecies(e.target.value)}
          placeholder="Enter species scientific name (e.g., Thunnus albacares)"
          className="px-3 py-2 text-black rounded mr-2 w-80 border-2 border-white"
        />
        <button 
          onClick={handleFetchFish}
          disabled={loading}
          className="bg-green-500 hover:bg-green-600 disabled:bg-gray-500 px-4 py-2 rounded"
        >
          Fetch Fish Data
        </button>
      </div>
      
      {events && (
        <div className="mt-4 bg-blue-600 rounded p-3">
          <h2 className="text-lg font-bold">Database Events ({events.length} results):</h2>
          <pre className="m-3 p-3 border-2 border-white max-h-96 overflow-y-auto text-xs">
            {JSON.stringify(events, null, 2)}
          </pre>
        </div>
      )}
      
      {fishData && (
        <div className="mt-4 bg-green-700 rounded p-3">
          <h2 className="text-lg font-bold">Fish Data for "{species}" ({fishData.length} results):</h2>
          <pre className="m-3 p-3 border-2 border-white max-h-96 overflow-y-auto text-xs">
            {JSON.stringify(fishData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default Test;
