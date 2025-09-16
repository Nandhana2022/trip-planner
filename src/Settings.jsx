function Settings() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">⚙️ Settings</h1>
      <p className="text-gray-600 mb-4">Manage your account preferences here.</p>

      <form className="bg-white p-6 rounded shadow max-w-md">
        <label className="block mb-2 font-semibold">Name</label>
        <input
          type="text"
          placeholder="Your Name"
          className="border p-2 rounded w-full mb-4"
        />

        <label className="block mb-2 font-semibold">Email</label>
        <input
          type="email"
          placeholder="you@example.com"
          className="border p-2 rounded w-full mb-4"
        />

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Save Settings
        </button>
      </form>
    </div>
  );
}

export default Settings;
