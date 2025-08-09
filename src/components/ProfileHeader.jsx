// src/components/ProfileHeader.jsx
import React from 'react';

const ProfileHeader = () => {
  return (
    <div className="relative">
      {/* Cover Photo */}
      <div className="h-40 bg-gray-300 rounded-xl overflow-hidden">
        <img src="/cover.jpg" alt="cover" className="object-cover w-full h-full" />
      </div>

      {/* Profile Picture */}
      <div className="absolute top-24 left-4 w-28 h-28 rounded-full overflow-hidden border-4 border-white">
        <img src="/profile.jpg" alt="profile" className="w-full h-full object-cover" />
      </div>

      {/* Name + Bio */}
      <div className="mt-16 pl-4">
        <h2 className="text-xl font-bold">WSR ප්‍රසාද්</h2>
        <p className="text-sm text-gray-600">STPworld founder 💻🎭</p>
        <p className="text-xs text-yellow-600 font-semibold">Level: 25</p>
      </div>
    </div>
  );
};

export default ProfileHeader;