import { useEffect, useState } from "react";
import useAuth from "../../Hook/useAuth";

const StatCard = ({ title, value, color }) => {
  return (
    <div className="p-6 bg-white/70 backdrop-blur-md shadow-md rounded-xl border hover:shadow-xl transition">
      <h3 className="text-xl font-semibold text-gray-700">{title}</h3>
      <p className={`text-4xl font-bold mt-3 ${color}`}>{value}</p>
    </div>
  );
};

const InfoCard = ({ title, children }) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-md border hover:shadow-lg transition">
      <h3 className="text-2xl font-semibold mb-3">{title}</h3>
      {children}
    </div>
  );
};

const AdminHome = () => {
  const { user } = useAuth();

  // Demo stats — replace with API data later
  const [stats, setStats] = useState({
    users: 0,
    pending: 0,
    reported: 0,
  });

  // Animated Counter Effect
  useEffect(() => {
    const target = { users: 1200, pending: 42, reported: 12 };
    const duration = 800;

    const animate = (key, end) => {
      let start = 0;
      const step = Math.ceil(end / (duration / 20));
      const interval = setInterval(() => {
        start += step;
        if (start >= end) {
          start = end;
          clearInterval(interval);
        }
        setStats((prev) => ({ ...prev, [key]: start }));
      }, 20);
    };

    animate("users", target.users);
    animate("pending", target.pending);
    animate("reported", target.reported);
  }, []);

  return (
    <div className="px-6 py-8">
      
      {/* TOP HEADER */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white p-10 rounded-3xl shadow-xl">
        <h2 className="text-4xl font-extrabold tracking-wide">
          Welcome Back,{" "}
          <span className="text-yellow-300">{user?.displayName || "Admin"}</span>
        </h2>
        <p className="text-lg mt-3 opacity-90">
          Monitor activities, review reports and maintain platform control.
        </p>
      </div>

      {/* QUICK STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        <StatCard title="Total Users" value={stats.users} color="text-blue-600" />
        <StatCard title="Pending Reviews" value={stats.pending} color="text-orange-500" />
        <StatCard title="Reported Items" value={stats.reported} color="text-red-500" />
      </div>

      {/* INFORMATION CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

        {/* Admin Profile */}
        <InfoCard title="Admin Profile">
          <p className="text-gray-700">
            <span className="font-medium">Name:</span> {user?.displayName}
          </p>
          <p className="text-gray-700 mt-2">
            <span className="font-medium">Email:</span> {user?.email}
          </p>
          <p className="text-gray-700 mt-2">
            <span className="font-medium">Role:</span>{" "}
            <span className="text-indigo-600 font-semibold">Administrator</span>
          </p>
        </InfoCard>

        {/* Platform Overview */}
        <InfoCard title="Platform Overview">
          <ul className="text-gray-700 space-y-2 leading-relaxed">
            <li>• Approve and manage submitted content</li>
            <li>• Oversee user roles and permissions</li>
            <li>• Review and control reported content</li>
            <li>• Maintain featured and highlighted products</li>
          </ul>
        </InfoCard>

      </div>
    </div>
  );
};

export default AdminHome;
