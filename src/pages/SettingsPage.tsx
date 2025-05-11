import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const SettingsPage = () => {
  const navigate = useNavigate();
  // Account
  const [pushNotifications, setPushNotifications] = useState(true);
  const [language, setLanguage] = useState("en");
  const [units, setUnits] = useState("metric");
  // Appearance
  const [theme, setTheme] = useState("light");
  const [fontSize, setFontSize] = useState(16);
  // Purchases
  const [removeAds, setRemoveAds] = useState(false);
  const [extraReminders, setExtraReminders] = useState(false);
  const [proFeatures, setProFeatures] = useState(false);

  const handleSave = () => {
    // Save settings logic (mock)
    alert("Settings saved!");
    navigate(-1);
  };

  return (
    <div className="max-w-xl mx-auto">
      {/* Top Bar */}
      <div className="flex items-center justify-between py-3 px-2 border-b bg-white sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-2 rounded hover:bg-gray-100">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <button
          className="bg-primary text-white px-4 py-2 rounded font-semibold shadow hover:bg-primary/90"
          onClick={handleSave}
        >
          Save
        </button>
      </div>

      {/* Content */}
      <form className="space-y-8 p-4" onSubmit={e => { e.preventDefault(); handleSave(); }}>
        {/* Account Settings */}
        <section>
          <h2 className="font-bold text-lg mb-2">Account Settings</h2>
          <div className="flex items-center justify-between mb-3">
            <span>Push Notifications</span>
            <input type="checkbox" checked={pushNotifications} onChange={e => setPushNotifications(e.target.checked)} className="accent-primary w-5 h-5" />
          </div>
          <div className="mb-3">
            <label className="block mb-1">App Language</label>
            <select value={language} onChange={e => setLanguage(e.target.value)} className="w-full border rounded px-3 py-2">
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              {/* Add more languages as needed */}
            </select>
          </div>
          <div className="mb-3">
            <label className="block mb-1">Units</label>
            <select value={units} onChange={e => setUnits(e.target.value)} className="w-full border rounded px-3 py-2">
              <option value="metric">Metric (kg, km)</option>
              <option value="imperial">Imperial (lbs, mi)</option>
            </select>
          </div>
        </section>
        {/* Appearance */}
        <section>
          <h2 className="font-bold text-lg mb-2">Appearance</h2>
          <div className="mb-3">
            <label className="block mb-1">Theme</label>
            <select value={theme} onChange={e => setTheme(e.target.value)} className="w-full border rounded px-3 py-2">
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="green">Green (pet-friendly)</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="block mb-1">Font Size ({fontSize}px)</label>
            <input
              type="range"
              min={12}
              max={24}
              value={fontSize}
              onChange={e => setFontSize(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </section>
        {/* In-App Purchases */}
        <section>
          <h2 className="font-bold text-lg mb-2">In-App Purchases</h2>
          <div className="flex items-center justify-between mb-3">
            <span>Remove Ads</span>
            <input type="checkbox" checked={removeAds} onChange={e => setRemoveAds(e.target.checked)} className="accent-primary w-5 h-5" />
          </div>
          <div className="flex items-center justify-between mb-3">
            <span>Extra Reminder Slots</span>
            <input type="checkbox" checked={extraReminders} onChange={e => setExtraReminders(e.target.checked)} className="accent-primary w-5 h-5" />
          </div>
          <div className="flex items-center justify-between mb-3">
            <span>Pro Features (Cloud Backup)</span>
            <input type="checkbox" checked={proFeatures} onChange={e => setProFeatures(e.target.checked)} className="accent-primary w-5 h-5" />
          </div>
        </section>
        {/* Logout */}
        <button
          type="button"
          className="w-full bg-red-500 text-white py-2 rounded font-semibold hover:bg-red-600 mt-8"
          onClick={() => alert("Logged out (mock)")}
        >
          Logout
        </button>
      </form>
    </div>
  );
};

export default SettingsPage;
