import React, { useState } from "react";

interface AmberAlertModalProps {
  open: boolean;
  onClose: () => void;
}

const AmberAlertModal: React.FC<AmberAlertModalProps> = ({ open, onClose }) => {
  const [petName, setPetName] = useState("");
  const [lastSeen, setLastSeen] = useState("");
  const [contact, setContact] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);

  if (!open) return null;

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = () => setPhoto(reader.result as string);
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would send the alert to backend
    alert("Amber Alert sent! (mock)");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-red-600">Send Amber Alert</h2>
        <form className="space-y-3" onSubmit={handleSubmit}>
          <input
            className="w-full border rounded px-3 py-2"
            placeholder="Pet Name"
            value={petName}
            onChange={e => setPetName(e.target.value)}
            required
          />
          <input
            className="w-full border rounded px-3 py-2"
            placeholder="Last Seen Location"
            value={lastSeen}
            onChange={e => setLastSeen(e.target.value)}
            required
          />
          <input
            className="w-full border rounded px-3 py-2"
            placeholder="Contact Info"
            value={contact}
            onChange={e => setContact(e.target.value)}
            required
          />
          <input type="file" accept="image/*" onChange={handlePhotoChange} />
          {photo && <img src={photo} alt="Pet" className="w-24 h-24 object-cover rounded-full mx-auto mt-2" />}
          <div className="flex gap-2 justify-end mt-4">
            <button type="button" className="px-4 py-2 rounded bg-gray-200" onClick={onClose}>Cancel</button>
            <button type="submit" className="px-4 py-2 rounded bg-red-500 text-white font-semibold">Send Alert</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AmberAlertModal;
