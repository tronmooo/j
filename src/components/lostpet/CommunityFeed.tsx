import React from "react";

// Mock feed data
const feed = [
  {
    id: 1,
    petName: "Max",
    status: "Lost",
    lastSeen: "Central Park",
    postedBy: "Jane D.",
    time: "2 hours ago",
    photo: "https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=facearea&w=128&q=80",
  },
  {
    id: 2,
    petName: "Bella",
    status: "Found",
    lastSeen: "Elm St Shelter",
    postedBy: "Elm Shelter",
    time: "10 min ago",
    photo: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=facearea&w=128&q=80",
  },
];

const CommunityFeed = () => {
  return (
    <div className="space-y-4">
      {feed.map((post) => (
        <div key={post.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl shadow-sm">
          <img src={post.photo} alt={post.petName} className="w-16 h-16 rounded-full object-cover border-2" />
          <div className="flex-1">
            <div className="font-semibold text-lg">{post.petName} <span className={`ml-2 text-xs px-2 py-1 rounded ${post.status === "Lost" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}>{post.status}</span></div>
            <div className="text-sm text-gray-600">Last seen: {post.lastSeen}</div>
            <div className="text-xs text-gray-400">Posted by {post.postedBy} • {post.time}</div>
          </div>
          <button className="text-blue-500 text-xs font-semibold hover:underline">Comment</button>
        </div>
      ))}
    </div>
  );
};

export default CommunityFeed;
