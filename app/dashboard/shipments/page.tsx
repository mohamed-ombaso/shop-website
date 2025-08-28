export default function ShipmentsPage() {
  const shipments = [
    { id: "SH123", destination: "Nairobi", status: "On the way" },
    { id: "SH124", destination: "Mombasa", status: "Pending" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Active Shipments</h2>
      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="p-2">ID</th>
            <th className="p-2">Destination</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {shipments.map((s) => (
            <tr key={s.id}>
              <td className="p-2">{s.id}</td>
              <td className="p-2">{s.destination}</td>
              <td className="p-2">{s.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
