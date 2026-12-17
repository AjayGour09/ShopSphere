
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
      <div className="flex min-h-screen items-center justify-center">
        <p className="font-semibold text-orange-500">
          Loading Profile...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-12">

      <div className="mx-auto max-w-3xl">

        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          My Profile
        </h1>

        <div className="rounded-2xl bg-white p-8 shadow-md">

          <div className="mb-8 flex flex-col items-center">

            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-orange-100 text-4xl font-bold text-orange-500">
              {(profile?.name || user?.name || "U")
                .charAt(0)
                .toUpperCase()}
            </div>

            <h2 className="mt-4 text-2xl font-bold text-gray-900">
              {profile?.name}
            </h2>

            <p className="text-gray-500">
              {profile?.email}
            </p>

          </div>

          <div className="space-y-5">

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">
                Full Name
              </p>

              <p className="mt-1 font-semibold text-gray-800">
                {profile?.name}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">
                Email Address
              </p>

              <p className="mt-1 font-semibold text-gray-800">
                {profile?.email}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-sm text-gray-500">
                Account Role
              </p>

              <p className="mt-1 font-semibold capitalize text-gray-800">
                {profile?.role}
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;
