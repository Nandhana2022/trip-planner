function Explore() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">🌍 Explore</h1>
      <p className="text-gray-600">Search for destinations and attractions here.</p>

      {/* Placeholder search */}
      <div className="flex mt-4">
        <input
          placeholder="Search places..."
          className="border p-2 rounded w-full"
        />
        <button className="ml-2 px-4 py-2 bg-blue-600 text-white rounded">
          Search
        </button>
      </div>

      <div className="mt-6 bg-white shadow p-4 rounded">
        <h3 className="font-bold">Sample Destination</h3>
        <p>Weather: ☀️ Sunny, 27°C</p>
        <p>Attraction: Eiffel Tower, Paris</p>
      </div>
    </div>
  );
}

export default Explore;
