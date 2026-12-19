
import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/auth/me");
        setProfile(response.data.data.user);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Unable to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-100 border-t-orange-500"></div>
          <p className="font-semibold text-orange-500">
            Loading Profile...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-6 text-center shadow-sm">
          <p className="mb-2 text-lg font-bold text-red-500">
            Unable to Load Profile
          </p>
          <p className="text-sm text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  const displayName = profile?.name || user?.name || "User";
  const displayEmail = profile?.email || user?.email || "Not available";
  const displayRole = profile?.role || user?.role || "User";

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-3xl">

        {/* Page Heading */}
        <div className="mb-6 text-center sm:mb-8">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            My Profile
          </h1>
          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Manage and view your account information
          </p>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-md">

          {/* Orange Header */}
          <div className="h-24 bg-gradient-to-r from-orange-400 to-orange-600 sm:h-32"></div>

          {/* Profile Information */}
          <div className="px-5 pb-7 sm:px-8 sm:pb-9">

            {/* Avatar */}
            <div className="-mt-12 flex flex-col items-center sm:-mt-14">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-orange-100 text-4xl font-bold uppercase text-orange-600 shadow-md sm:h-28 sm:w-28 sm:text-5xl">
                {displayName.charAt(0)}
              </div>

              <h2 className="mt-4 break-words text-center text-xl font-bold text-gray-900 sm:text-2xl">
                {displayName}
              </h2>

              <p className="mt-1 max-w-full break-all text-center text-sm text-gray-500 sm:text-base">
                {displayEmail}
              </p>

              <span className="mt-3 rounded-full bg-orange-100 px-4 py-1 text-xs font-semibold capitalize text-orange-600 sm:text-sm">
                {displayRole} Account
              </span>
            </div>

            {/* Account Details */}
            <div className="mt-8 border-t border-gray-100 pt-6 sm:mt-10">

              <h3 className="mb-5 text-lg font-bold text-gray-800">
                Account Information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {/* Name */}
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 transition hover:border-orange-200">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-lg">👤</span>
                    <p className="text-sm font-medium text-gray-500">
                      Full Name
                    </p>
                  </div>

                  <p className="break-words font-semibold text-gray-800">
                    {displayName}
                  </p>
                </div>

                {/* Email */}
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 transition hover:border-orange-200">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-lg">✉️</span>
                    <p className="text-sm font-medium text-gray-500">
                      Email Address
                    </p>
                  </div>

                  <p className="break-all font-semibold text-gray-800">
                    {displayEmail}
                  </p>
                </div>

                {/* Role */}
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 transition hover:border-orange-200 sm:col-span-2">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-lg">🛡️</span>
                    <p className="text-sm font-medium text-gray-500">
                      Account Role
                    </p>
                  </div>

                  <p className="font-semibold capitalize text-gray-800">
                    {displayRole}
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Profile;
