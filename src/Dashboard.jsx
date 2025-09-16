import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  HomeIcon,
  MapIcon,
  CalendarIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";
import "./index.css";

function Dashboard() {
  const placeholderImg =
    "https://via.placeholder.com/400x250.png?text=No+Image";

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Load from localStorage or fallback to defaults
  const [trips, setTrips] = useState(() => {
    const savedTrips = JSON.parse(localStorage.getItem("trips"));
    if (savedTrips && savedTrips.length > 0) {
      return savedTrips;
    }
    return [
      {
        id: 1,
        title: "Paris Getaway",
        imageUrl:
          "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
        date: "2025-09-20",
      },
      {
        id: 2,
        title: "Tokyo Adventure",
        imageUrl:
          "https://plus.unsplash.com/premium_photo-1661902398022-762e88ff3f82?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0",
        date: "2025-10-05",
      },
      {
        id: 3,
        title: "New York City",
        imageUrl:
          "https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?auto=format&fit=crop&w=800&q=80",
        date: "2025-12-01",
      },
    ];
  });

  const [editingTrip, setEditingTrip] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Save trips to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("trips", JSON.stringify(trips));
  }, [trips]);

  const handleDelete = (id) => {
    setTrips(trips.filter((trip) => trip.id !== id));
  };

  const handleEditTrip = (updatedTrip) => {
    setTrips(trips.map((trip) => (trip.id === updatedTrip.id ? updatedTrip : trip)));
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg p-6 transform transition-transform duration-300
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:static md:block`}
      >
        <div className="text-2xl font-bold text-blue-600 mb-8">TripPlanner</div>

        {/* Close button on mobile */}
        <div className="md:hidden flex justify-end mb-6">
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 text-gray-700 hover:bg-gray-200 rounded-md"
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          <Link
            to="/"
            className="flex items-center w-full px-4 py-2 text-gray-700 rounded-md hover:bg-blue-500 hover:text-white"
          >
            <HomeIcon className="h-5 w-5 mr-3" /> Dashboard
          </Link>

          <Link
            to="/explore"
            className="flex items-center w-full px-4 py-2 text-gray-700 rounded-md hover:bg-blue-500 hover:text-white"
          >
            <MapIcon className="h-5 w-5 mr-3" /> Explore
          </Link>

          <Link
            to="/calendar"
            className="flex items-center w-full px-4 py-2 text-gray-700 rounded-md hover:bg-blue-500 hover:text-white"
          >
            <CalendarIcon className="h-5 w-5 mr-3" /> Calendar
          </Link>

          <Link
            to="/settings"
            className="flex items-center w-full px-4 py-2 text-gray-700 rounded-md hover:bg-blue-500 hover:text-white"
          >
            <Cog6ToothIcon className="h-5 w-5 mr-3" /> Settings
          </Link>
        </nav>
      </aside>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 bg-gray-50 p-8">
        {/* Mobile top bar */}
        <div className="md:hidden flex items-center justify-between mb-6">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-gray-700 hover:bg-gray-200 rounded-md"
          >
            {/* Hamburger */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25h16.5M3.75 12h16.5m-16.5 6.75h16.5" />
            </svg>
          </button>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">My Trips</h1>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            + Create New Trip
          </button>
        </div>

        {/* Trip Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {trips.map((trip) => (
            <div
              key={trip.id}
              className="flex flex-col bg-white rounded-lg shadow-md p-4 hover:shadow-lg"
            >
              <Link to={`/trip/${trip.id}`}>
                <img
                  src={trip.imageUrl || placeholderImg}
                  alt={trip.title}
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
              </Link>
              <h2 className="text-lg font-semibold mb-1">{trip.title}</h2>
              {trip.date && (
                <p className="text-sm text-gray-500 mb-2">📅 {trip.date}</p>
              )}
              <div className="flex space-x-2 mt-auto">
                <button
                  onClick={() => setEditingTrip(trip)}
                  className="px-3 py-1 text-sm rounded bg-blue-600 text-white hover:bg-blue-700"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(trip.id)}
                  className="px-3 py-1 text-sm rounded bg-red-600 text-white hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Edit Modal */}
        {editingTrip && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleEditTrip({
                id: editingTrip.id,
                title: e.target.title.value,
                imageUrl: e.target.imageUrl.value,
                date: e.target.date.value,
              });
              setEditingTrip(null);
            }}
            className="p-4 bg-white rounded shadow-md fixed top-1/4 left-1/2 transform -translate-x-1/2"
          >
            <input
              name="title"
              defaultValue={editingTrip.title}
              className="border p-2 rounded mb-2 w-full"
              required
            />
            <input
              name="imageUrl"
              defaultValue={editingTrip.imageUrl}
              className="border p-2 rounded mb-2 w-full"
            />
            <input
              type="date"
              name="date"
              defaultValue={editingTrip.date}
              className="border p-2 rounded mb-2 w-full"
            />
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setEditingTrip(null)}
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

        {/* Create Modal */}
        {isCreateModalOpen && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const newTrip = {
                id: Date.now(),
                title: e.target.title.value,
                imageUrl: e.target.imageUrl.value || placeholderImg,
                date: e.target.date.value,
              };
              setTrips([...trips, newTrip]);
              setIsCreateModalOpen(false);
              e.target.reset();
            }}
            className="p-4 bg-white rounded shadow-md fixed top-1/4 left-1/2 transform -translate-x-1/2"
          >
            <input
              name="title"
              placeholder="Trip Title"
              className="border p-2 rounded mb-2 w-full"
              required
            />
            <input
              name="imageUrl"
              placeholder="Image URL"
              className="border p-2 rounded mb-2 w-full"
            />
            <input
              type="date"
              name="date"
              className="border p-2 rounded mb-2 w-full"
            />
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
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
      </main>
    </div>
  );
}

export default Dashboard;
