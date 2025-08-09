import React from "react";
import CoverDisplay from "../components/CoverDisplay";
import ProfilePhotoDisplay from "../components/ProfilePhotoDisplay";

export default function ProfilePage() {
  return (
    <div>
      {/* Cover Photo Display */}
      <CoverDisplay />

      {/* Profile Photo */}
      <div className="flex justify-center mt-[-60px]">
        <ProfilePhotoDisplay />
      </div>

      {/* Additional content can go here */}
      <div className="p-4">
        <h2 className="text-xl font-bold">Welcome to your profile</h2>
        {/* Add more profile info here */}
      </div>
    </div>
  );
}