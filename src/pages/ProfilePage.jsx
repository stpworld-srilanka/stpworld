// src/pages/ProfilePage.jsx
import React, { useEffect, useState } from 'react';
import { auth, db } from '../firebase';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { useParams } from 'react-router-dom';

export default function ProfilePage() {
  const { uid } = useParams(); // dynamic route /profile/:uid
  const [userData, setUserData] = useState(null);
  const [userPosts, setUserPosts] = useState([]);

  useEffect(() => {
    const fetchUserData = async () => {
      const userRef = doc(db, 'users', uid);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        setUserData(userSnap.data());
      }
    };

    const fetchUserPosts = async () => {
      const q = query(collection(db, 'posts'), where('uid', '==', uid));
      const snapshot = await getDocs(q);
      const posts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setUserPosts(posts);
    };

    fetchUserData();
    fetchUserPosts();
  }, [uid]);

  if (!userData) return <p>Loading...</p>;

  return (
    <div className="w-full min-h-screen bg-gray-100">
      {/* Cover Photo */}
      <div
        className="h-48 bg-cover bg-center"
        style={{ backgroundImage: url(${userData.coverPhotoURL || '/default-cover.jpg'}) }}
      />

      {/* Profile Info */}
      <div className="p-4 -mt-16 flex items-center space-x-4">
        <img
          src={userData.profilePhotoURL || '/default-profile.png'}
          alt="Profile"
          className="w-28 h-28 rounded-full border-4 border-white"
        />
        <div>
          <h2 className="text-xl font-bold">{userData.displayName || 'No Name'}</h2>
          <p className="text-sm text-gray-600">@{userData.username}</p>
          <p className="text-sm">{userData.bio || 'No bio yet.'}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 py-2 flex justify-between text-sm text-gray-600">
        <div>👥 Followers: {userData.followers?.length || 0}</div>
        <div>➡️ Following: {userData.following?.length || 0}</div>
        <div>⭐ Level: {userData.level || 1} ({userData.points || 0} pts)</div>
        <div>🔴 {userData.level >= 25 ? 'Can Go Live' : 'Live Locked'}</div>
      </div>

      {/* Posts */}
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">📷 Posts</h3>
        <div className="grid grid-cols-2 gap-2">
          {userPosts.map(post => (
            <div key={post.id} className="bg-white shadow-md rounded p-2">
              {post.mediaURL && post.type === 'image' && (
                <img src={post.mediaURL} alt="Post" className="w-full rounded" />
              )}
              {post.caption && <p className="text-sm mt-1">{post.caption}</p>}
              <p className="text-xs text-gray-500 mt-1">Privacy: {post.privacy}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}