import React, { useState } from "react";
import PetCard from "../components/PetCard";

// Dummy data for now; replace with real API/user context as needed
const user = {
  name: "Jane Doe",
  email: "jane@example.com",
  photo: "https://randomuser.me/api/portraits/women/44.jpg",
  pets: [
    {
      id: 1,
      name: "Buddy",
      species: "Dog",
      photo: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=facearea&w=256&h=256&facepad=2"
    },
    {
      id: 2,
      name: "Mittens",
      species: "Cat",
      photo: "https://images.unsplash.com/photo-1518715308788-300e1c8a43e5?auto=format&fit=facearea&w=256&h=256&facepad=2"
    }
  ]
};

export default function ProfilePage() {
  const [selectedPet, setSelectedPet] = useState(user.pets[0]);
  const [petPhoto, setPetPhoto] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handlePetPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    const file = e.target.files[0];
    setPetPhoto(file.name);
    setPreview(URL.createObjectURL(file));
    // TODO: Upload to backend and update pet's photo
  };

  return (
    <div style={{ maxWidth: 420, margin: "0 auto", padding: 16 }}>
      <div style={{
        background: "#fff",
        borderRadius: 20,
        boxShadow: "0 2px 16px #0001",
        padding: 24,
        marginBottom: 32,
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}>
        <img src={user.photo} alt="Profile" style={{ width: 96, height: 96, borderRadius: 48, objectFit: "cover", marginBottom: 16, border: "3px solid #e3eaff" }} />
        <div style={{ fontWeight: 700, fontSize: 22 }}>{user.name}</div>
        <div style={{ color: "#555", marginBottom: 8 }}>{user.email}</div>
        <button style={{ background: "#4f8cff", color: "#fff", border: 0, borderRadius: 8, padding: "8px 18px", margin: "12px 0 0 0", fontWeight: 600, fontSize: 16 }}>Edit Profile</button>
        <button style={{ background: "#e3eaff", color: "#2b3a55", border: 0, borderRadius: 8, padding: "8px 18px", margin: "12px 0 0 0", fontWeight: 600, fontSize: 16 }}>Reset Password</button>
      </div>
      <div style={{ background: "#fff", borderRadius: 20, boxShadow: "0 2px 16px #0001", padding: 24 }}>
        <h2 style={{ fontWeight: 700, fontSize: 20, marginBottom: 16 }}>My Pets</h2>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
          {user.pets.map((pet) => (
            <div key={pet.id} style={{ textAlign: "center", minWidth: 110 }}>
              <img src={pet.photo} alt={pet.name} style={{ width: 70, height: 70, borderRadius: 35, objectFit: "cover", border: "2px solid #e3eaff" }} />
              <div style={{ fontWeight: 600, marginTop: 6 }}>{pet.name}</div>
              <button style={{ marginTop: 6, fontSize: 13, background: "#f7f8fa", border: 0, borderRadius: 6, padding: "4px 10px", color: "#4f8cff" }} onClick={() => setSelectedPet(pet)}>
                Change Photo
              </button>
            </div>
          ))}
        </div>
        {selectedPet && (
          <div style={{ marginTop: 24, textAlign: "center" }}>
            <h3 style={{ fontWeight: 600, fontSize: 16, marginBottom: 8 }}>Change Photo for {selectedPet.name}</h3>
            <input type="file" accept="image/*" onChange={handlePetPhotoChange} style={{ marginBottom: 8 }} />
            {preview && (
              <div style={{ marginTop: 10 }}>
                <img src={preview} alt="Preview" style={{ width: 70, height: 70, borderRadius: 35, objectFit: "cover", border: "2px solid #4f8cff" }} />
                <div style={{ fontSize: 12, color: "#888" }}>Preview</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
