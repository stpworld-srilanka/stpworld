import React, { useState } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc } from "firebase/firestore";
import { storage, db, auth } from "../firebase"; // path එක හරි නම් ok

export default function ProfileUploader() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Select a file");
    const user = auth.currentUser;
    if (!user) return alert("Login first");

    setUploading(true);
    try {
      const storageRef = ref(storage, `profilePhotos/{user,uid}/profile.jpg`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      await updateDoc(doc(db, "users", user.uid), { profilePhotoURL: url });
      alert("Profile photo uploaded successfully!");
    } catch (err) {
      console.error("Upload error:", err);
      alert("Upload failed");
    }
    setUploading(false);
  };

  return (
    <div className="mt-4">
      <label>
        Upload Profile Photo:
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      </label>
      <button disabled={uploading} onClick={handleUpload}>
        {uploading ? "Uploading..." : "Upload Profile"}
      </button>
    </div>
  );
}