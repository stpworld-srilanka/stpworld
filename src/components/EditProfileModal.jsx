import React, { useState, useEffect } from 'react';
import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDoc, updateDoc } from "firebase/firestore";
import { app } from '../firebase';

const db = getFirestore(app);
const auth = getAuth(app);

const EditProfileModal = ({ isOpen, onClose, onSave }) => {
  const currentUser = auth.currentUser;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (currentUser && isOpen) {
      const fetchUserData = async () => {
        const docRef = doc(db, "users", currentUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setName(data.name || '');
          setPhone(data.phone || '');
        }
      };
      fetchUserData();
    }
  }, [currentUser, isOpen]);

  const handleSave = async () => {
    setLoading(true);
    setError('');
    try {
      const docRef = doc(db, "users", currentUser.uid);
      await updateDoc(docRef, {
        name,
        phone,
      });
      setLoading(false);
      onSave({ name, phone });  // Updated data send කරන්න parent component එකට
      onClose();
    } catch (err) {
      setError('Failed to update profile');
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
      justifyContent: 'center', alignItems: 'center',
      zIndex: 1000
    }}>
      <div style={{ background: 'white', padding: 20, borderRadius: 8, width: '300px' }}>
        <h3>Edit Profile</h3>

        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          style={{ width: '100%', marginBottom: 10 }}
        />

        <label>Phone:</label>
        <input
          type="tel"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          style={{ width: '100%', marginBottom: 10 }}
        />

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button onClick={handleSave} disabled={loading} style={{ marginRight: 10 }}>
          {loading ? 'Saving...' : 'Save'}
        </button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default EditProfileModal;