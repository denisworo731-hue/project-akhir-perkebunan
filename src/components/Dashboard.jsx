export default function DashboardContent() {
  const stats = [
    { label: "Users", value: 1240 },
    { label: "Sales", value: "$98K" },
    { label: "Orders", value: 320 },
    { label: "Visits", value: 8320 },
  ];

  return (
    <div>
      <h3 className="text-2xl font-semibold mb-6">Welcome Back!</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow">
            <h4 className="text-sm text-gray-500">{stat.label}</h4>
            <p className="text-2xl font-bold mt-2">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
