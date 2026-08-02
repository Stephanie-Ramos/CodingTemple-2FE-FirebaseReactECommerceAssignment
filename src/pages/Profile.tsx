import { useEffect, useState } from "react";
import { auth } from "../firebase/firebase";
import {
  getUserProfile,
  updateUserProfile,
  deleteUserAccount,
} from "../firebase/userService";
import { FirebaseError } from "firebase/app";

import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      const user = auth.currentUser;

      if (!user) return;

      const profile = await getUserProfile(user.uid);

      if (profile) {
        setName(profile.name || "");
        setAddress(profile.address || "");
      }
    };

    loadProfile();
  }, []);

  const handleSave = async () => {
    const user = auth.currentUser;

    if (!user) return;

    await updateUserProfile(user.uid, {
      name,
      address,
    });

    alert("Profile updated!");
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete your account?",
    );

    if (!confirmed) return;

    try {
      await deleteUserAccount();

      alert("Your account has been deleted.");

      navigate("/");
    } catch (error: unknown) {
        console.error(error);

        if (error instanceof FirebaseError) {
            alert(error.code);
        } else {
            alert("Unable to delete account.");
        }
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-dark">My Profile</h2>

      <div className="mb-3">
        <label>Name</label>

        <input
          className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label>Address</label>

        <input
          className="form-control"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>

      <button className="btn btn-success" onClick={handleSave}>
        Save Profile
      </button>

      <div className="mt-4">
        <button className="btn btn-danger" onClick={handleDelete}>
          Delete Account
        </button>
      </div>
    </div>
  );
}

export default Profile;
