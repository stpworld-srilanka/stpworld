// src/components/UserStats.jsx
import React from 'react';

const UserStats = () => {
  return (
    <div className="flex justify-around bg-gray-100 rounded-lg p-4 mt-4 text-center">
      <div>
        <p className="font-bold text-lg text-yellow-500">25</p>
        <p className="text-xs text-gray-500">Level</p>
      </div>
      <div>
        <p className="font-bold text-lg text-green-600">1,200</p>
        <p className="text-xs text-gray-500">Coins</p>
      </div>
      <div>
        <p className="font-bold text-lg">100</p>
        <p className="text-xs text-gray-500">Followers</p>
      </div>
      <div>
        <p className="font-bold text-lg">85</p>
        <p className="text-xs text-gray-500">Following</p>
      </div>
    </div>
  );
};

export default UserStats;