import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";

function TripDetails() {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);
  const [itinerary, setItinerary] = useState([]);
  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false);
  const [selectedDayIndex, setSelectedDayIndex] = useState(null);

  // Load trip data from localStorage
  useEffect(() => {
    const savedTrips = JSON.parse(localStorage.getItem("trips")) || [];
    const foundTrip = savedTrips.find((t) => t.id === Number(id));
    if (foundTrip) {
      setTrip(foundTrip);
      setItinerary(foundTrip.itinerary || []);
    }
  }, [id]);

  // Save itinerary back into trip
  useEffect(() => {
    if (trip) {
      const savedTrips = JSON.parse(localStorage.getItem("trips")) || [];
      const updatedTrips = savedTrips.map((t) =>
        t.id === trip.id ? { ...trip, itinerary } : t
      );
      localStorage.setItem("trips", JSON.stringify(updatedTrips));
    }
  }, [itinerary, trip]);

  if (!trip) return <p className="p-6">Trip not found</p>;

  const handleAddDay = () => {
    setItinerary([...itinerary, { day: `Day ${itinerary.length + 1}`, activities: [] }]);
  };

  const handleAddActivity = (dayIndex, activity) => {
    const updated = [...itinerary];
    updated[dayIndex].activities.push(activity);
    setItinerary(updated);
  };

  return (
    <div className="p-8">
      {/* Back link */}
      <Link to="/" className="text-blue-600 underline mb-4 inline-block">
        ← Back to Dashboard
      </Link>

      {/* Trip Header */}
      <h1 className="text-3xl font-bold mb-2">{trip.title}</h1>
      {trip.date && <p className="text-gray-600 mb-4">📅 {trip.date}</p>}
      <img
        src={trip.imageUrl}
        alt={trip.title}
        className="w-full h-60 object-cover rounded-lg mb-6"
      />

      {/* Destination Search */}
      <h2 className="text-xl font-semibold mb-2">Search Destinations</h2>
      <div className="flex mb-4">
        <input
          placeholder="E.g. Eiffel Tower"
          className="border p-2 rounded w-full"
        />
        <button className="ml-2 px-4 py-2 bg-blue-600 text-white rounded">
          Search
        </button>
      </div>

      {/* Example Search Result */}
      <div className="bg-white shadow p-4 rounded mb-4">
        <h3 className="font-bold">Eiffel Tower</h3>
        <p>🌦 Weather: Sunny, 25°C</p>
        <p>🏛 Attraction in Paris</p>
        <button
          className="mt-2 px-3 py-1 bg-green-600 text-white rounded"
          onClick={() => {
            if (itinerary.length === 0) handleAddDay(); // auto add first day
            handleAddActivity(0, {
              title: "Visit Eiffel Tower",
              time: "10:00 AM",
              notes: "Buy tickets online",
            });
          }}
        >
          + Add to Itinerary
        </button>
      </div>

      {/* Itinerary */}
      <h2 className="text-xl font-semibold mb-2">Itinerary</h2>
      {itinerary.length === 0 && (
        <p className="text-gray-500 mb-2">No days yet. Start by adding one!</p>
      )}
      {itinerary.map((day, dayIndex) => (
        <div key={dayIndex} className="mb-4 bg-gray-100 p-4 rounded">
          <h3 className="font-bold mb-2">{day.day}</h3>
          {day.activities.length === 0 && (
            <p className="text-gray-500">No activities yet.</p>
          )}
          {day.activities.map((activity, i) => (
            <div key={i} className="bg-white p-2 rounded mb-2 shadow">
              <strong>{activity.time}</strong> – {activity.title}
              <br />
              <small>{activity.notes}</small>
            </div>
          ))}
          <button
            className="mt-2 px-3 py-1 bg-blue-600 text-white rounded"
            onClick={() => {
              setSelectedDayIndex(dayIndex);
              setIsActivityModalOpen(true);
            }}
          >
            + Add Activity
          </button>
        </div>
      ))}

      <button
        className="px-4 py-2 bg-blue-600 text-white rounded"
        onClick={handleAddDay}
      >
        + Add Day
      </button>

      {/* Activity Modal */}
      {isActivityModalOpen && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const activity = {
              title: e.target.title.value,
              time: e.target.time.value,
              notes: e.target.notes.value,
            };
            handleAddActivity(selectedDayIndex, activity);
            setIsActivityModalOpen(false);
            e.target.reset();
          }}
          className="p-4 bg-white rounded shadow-md fixed top-1/4 left-1/2 transform -translate-x-1/2 z-50 w-96"
        >
          <h3 className="font-bold mb-2">Add Activity</h3>
          <input
            name="title"
            placeholder="Activity Title"
            className="border p-2 rounded mb-2 w-full"
            required
          />
          <input
            type="time"
            name="time"
            className="border p-2 rounded mb-2 w-full"
          />
          <textarea
            name="notes"
            placeholder="Notes"
            className="border p-2 rounded mb-2 w-full"
          />
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={() => setIsActivityModalOpen(false)}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default TripDetails;
