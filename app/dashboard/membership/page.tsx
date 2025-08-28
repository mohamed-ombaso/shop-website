export default function MembershipPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Membership</h2>
      <div className="p-6 bg-white shadow rounded">
        <p>Current Plan: <span className="font-semibold">Premium</span></p>
        <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">Upgrade</button>
      </div>
    </div>
  );
}
