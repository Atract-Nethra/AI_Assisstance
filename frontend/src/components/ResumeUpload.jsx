import { useState } from "react";
import { storage, db } from "../firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";

export default function ResumeUpload() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const uploadResume = async (file) => {
    setLoading(true);
    const storageRef = ref(storage, `resumes/${user.uid}/resume.pdf`);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);

    await updateDoc(doc(db, "candidates", user.uid), {
      resumeUrl: url,
      status: "resume_uploaded",
    });

    setLoading(false);
  };

  return (
    <input
      type="file"
      accept=".pdf,.doc,.docx"
      onChange={(e) => uploadResume(e.target.files[0])}
    />
  );
}
