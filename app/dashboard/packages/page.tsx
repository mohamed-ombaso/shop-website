export default function PackagesPage() {
  const packages = [
    { id: 1, name: "Starter Box", status: "Delivered" },
    { id: 2, name: "Premium Box", status: "In Transit" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Your Packages</h2>
      <ul className="space-y-3">
        {packages.map((pkg) => (
          <li key={pkg.id} className="p-4 bg-white shadow rounded">
            <p>{pkg.name}</p>
            <p className="text-sm text-gray-600">Status: {pkg.status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
