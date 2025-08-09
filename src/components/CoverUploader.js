import React, { useState } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc } from "firebase/firestore";
import { storage, db, auth } from "../firebase"; // path එක හරිද බලන්න

export default function CoverUploader() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Select a file");
    const user = auth.currentUser;
    if (!user) return alert("Login first");

    setUploading(true);
    try {
      const storageRef = ref(storage, `coverPhotos/{user,uid}/cover.jpg`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      await updateDoc(doc(db, "users", user.uid), { coverPhotoURL: url });
      alert("Uploaded successfully!");
    } catch (err) {
      console.error("Upload error:", err);
      alert("Upload failed");
    }
    setUploading(false);
  };

  return (
    <div className="mt-4">
      <label>
        Upload Cover:
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      </label>
      <button disabled={uploading} onClick={handleUpload}>
        {uploading ? "Uploading..." : "Upload Cover"}
      </button>
    </div>
  );
}