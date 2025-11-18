import useAuth from "../../Hook/useAuth";
import { FaUserCircle } from "react-icons/fa";

const UserHome = () => {
  const { user } = useAuth();

  return (
    <div className="p-6 space-y-6">

      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-4xl font-bold">
          Hello, {user?.displayName || "User"} 👋
        </h2>
        <p className="text-sm opacity-90 mt-2">
          We're happy to have you back. Explore your dashboard and manage your profile with ease.
        </p>
      </div>

      {/* User Profile Card */}
      <div className="card bg-base-100 rounded-2xl shadow-xl p-6 border">

        <div className="flex items-center gap-6">

          {/* Profile Image */}
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt="User"
              className="w-24 h-24 rounded-full border shadow-md object-cover"
            />
          ) : (
            <FaUserCircle className="text-7xl text-gray-500" />
          )}

          {/* User Info */}
          <div>
            <h3 className="text-2xl font-semibold">
              {user?.displayName || "Guest User"}
            </h3>
            <p className="text-gray-600 text-sm">{user?.email}</p>

            <p className="mt-2 text-gray-500 text-sm">
              Joined: {user?.metadata?.creationTime
                ? new Date(user.metadata.creationTime).toDateString()
                : "N/A"}
            </p>
          </div>

        </div>

      </div>

      {/* Footer Text */}
      <div className="text-center text-gray-500 text-sm pt-6">
        <p>✨ Enjoy your experience at AppVenture</p>
      </div>

    </div>
  );
};

export default UserHome;
