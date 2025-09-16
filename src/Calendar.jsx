function Calendar() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">📅 Calendar</h1>
      <p className="text-gray-600">View your upcoming trips here.</p>

      <div className="mt-6 bg-white shadow p-4 rounded">
        <h3 className="font-bold">Paris Getaway</h3>
        <p>Date: 2025-09-20</p>
      </div>

      <div className="mt-4 bg-white shadow p-4 rounded">
        <h3 className="font-bold">Tokyo Adventure</h3>
        <p>Date: 2025-10-05</p>
      </div>
    </div>
  );
}

export default Calendar;
