import React, { useEffect, useState } from 'react';
import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { app } from '../firebase';
import EditProfileModal from './EditProfileModal';

const db = getFirestore(app);
const auth = getAuth(app);

const UserProfile = () => {
  const [userData, setUserData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const currentUser = auth.currentUser;

  useEffect(() => {
    const fetchUserData = async () => {
      if (currentUser) {
        const docRef = doc(db, "users", currentUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserData(docSnap.data());
        }
      }
    };
    fetchUserData();
  }, [currentUser]);

  if (!currentUser) {
    return <p>Please login to view your profile.</p>;
  }

  const handleEditSuccess = (updatedData) => {
    // Modal එකෙන් එන නව දත්ත වලට UI update කරයි
    setUserData(prev => ({ ...prev, ...updatedData }));
    setShowEditModal(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Profile</h2>
      {userData ? (
        <div>
          <p><strong>Name:</strong> {userData.name}</p>
          <p><strong>Phone:</strong> {userData.phone}</p>
          <p><strong>Email:</strong> {currentUser.email || "Not available"}</p>
          <p><strong>Level:</strong> {userData.level || 1}</p>

          <button onClick={() => setShowEditModal(true)} style={{ marginTop: '10px' }}>
            Edit Profile
          </button>

          {showEditModal && (
            <EditProfileModal
              isOpen={showEditModal}
              onClose={() => setShowEditModal(false)}
              onSave={handleEditSuccess}
            />
          )}
        </div>
      ) : (
        <p>Loading user data...</p>
      )}
    </div>
  );
};

export default UserProfile;