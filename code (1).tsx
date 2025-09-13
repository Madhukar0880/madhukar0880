import React, { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { format, subDays } from "date-fns";
import { Heart, User, BarChart3, Calendar, Home } from "lucide-react";

const MentalHealthPlatform = () => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [moodNote, setMoodNote] = useState<string>("");
  const [moodHistory, setMoodHistory] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<string>("home");

  // Sample mood data for the past 7 days
  useEffect(() => {
    const sampleData = [];
    for (let i = 6; i >= 0; i--) {
      sampleData.push({
        date: format(subDays(new Date(), i), "MMM dd"),
        mood: Math.floor(Math.random() * 5) + 1,
        note: i === 0 ? "" : `Felt ${["terrible", "bad", "okay", "good", "excellent"][Math.floor(Math.random() * 5)]} today`
      });
    }
    setMoodHistory(sampleData);
  }, []);

  const handleMoodSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedMood === null) return;
    
    const newEntry = {
      date: format(new Date(), "MMM dd"),
      mood: selectedMood,
      note: moodNote
    };
    
    setMoodHistory(prev => [newEntry, ...prev.slice(0, 6)]);
    setSelectedMood(null);
    setMoodNote("");
  };

  const getMoodDescription = (moodLevel: number) => {
    const descriptions = [
      "Very poor", 
      "Poor", 
      "Neutral", 
      "Good", 
      "Excellent"
    ];
    return descriptions[moodLevel - 1] || "";
  };

  const getMoodColor = (moodLevel: number) => {
    const colors = [
      "bg-red-500", 
      "bg-orange-500", 
      "bg-yellow-500", 
      "bg-green-400", 
      "bg-green-600"
    ];
    return colors[moodLevel - 1] || "";
  };

  const getRecommendations = () => {
    if (!moodHistory.length) return [];
    
    const avgMood = moodHistory.reduce((sum, entry) => sum + entry.mood, 0) / moodHistory.length;
    
    if (avgMood <= 2) {
      return [
        "Try a 5-minute breathing exercise",
        "Consider calling a friend or loved one",
        "Take a short walk outside if possible"
      ];
    } else if (avgMood <= 3) {
      return [
        "Practice gratitude by listing three things you're thankful for",
        "Listen to your favorite music",
        "Stay hydrated and have a healthy snack"
      ];
    } else {
      return [
        "Share your positive energy with others",
        "Try a new hobby or activity",
        "Plan something to look forward to"
      ];
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
        <h1 className="text-xl font-bold text-indigo-700">MindfulMe</h1>
        <div className="flex items-center space-x-4">
          <div className="bg-indigo-100 text-indigo-700 p-2 rounded-full">
            <User size={20} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6 max-w-4xl mx-auto w-full">
        {/* Navigation Tabs */}
        <div className="flex border-b mb-6">
          <button 
            className={`px-4 py-2 font-medium ${activeTab === "home" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-gray-500"}`}
            onClick={() => setActiveTab("home")}
          >
            <Home size={16} className="inline mr-2" />
            Home
          </button>
          <button 
            className={`px-4 py-2 font-medium ${activeTab === "trends" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-gray-500"}`}
            onClick={() => setActiveTab("trends")}
          >
            <BarChart3 size={16} className="inline mr-2" />
            Trends
          </button>
          <button 
            className={`px-4 py-2 font-medium ${activeTab === "history" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-gray-500"}`}
            onClick={() => setActiveTab("history")}
          >
            <Calendar size={16} className="inline mr-2" />
            History
          </button>
        </div>

        {activeTab === "home" && (
          <div className="space-y-6">
            {/* Mood Check-in */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">How are you feeling today?</h2>
              <form onSubmit={handleMoodSubmit}>
                <div className="flex justify-between mb-4">
                  {[1, 2, 3, 4, 5].map((mood) => (
                    <button
                      key={mood}
                      type="button"
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${getMoodColor(mood)} ${selectedMood === mood ? "ring-4 ring-indigo-300" : ""}`}
                      onClick={() => setSelectedMood(mood)}
                    >
                      {mood}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-gray-500 mb-4">
                  <span>Very Poor</span>
                  <span>Excellent</span>
                </div>
                <div className="mb-4">
                  <label htmlFor="moodNote" className="block text-sm font-medium mb-2">Optional note (what's affecting your mood?)</label>
                  <textarea
                    id="moodNote"
                    value={moodNote}
                    onChange={(e) => setMoodNote(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                    rows={3}
                    placeholder="Share what's on your mind..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={selectedMood === null}
                  className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Save Mood Entry
                </button>
              </form>
            </div>

            {/* Today's Overview */}
            {moodHistory.length > 0 && (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-semibold mb-4">Today's Mood</h2>
                <div className="flex items-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold ${getMoodColor(moodHistory[0].mood)} mr-4`}>
                    {moodHistory[0].mood}
                  </div>
                  <div>
                    <p className="font-medium">{getMoodDescription(moodHistory[0].mood)}</p>
                    {moodHistory[0].note && (
                      <p className="text-gray-600 mt-1">"{moodHistory[0].note}"</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Recommendations */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Personalized Recommendations</h2>
              <ul className="space-y-3">
                {getRecommendations().map((rec, index) => (
                  <li key={index} className="flex items-start">
                    <Heart size={18} className="text-indigo-500 mt-1 mr-3 flex-shrink-0" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === "trends" && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-6">Your Mood Trends</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={[...moodHistory].reverse()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[1, 5]} />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="mood" 
                    stroke="#4f46e5" 
                    strokeWidth={2}
                    dot={{ fill: '#4f46e5', strokeWidth: 2, r: 4 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 text-sm text-gray-600">
              <p>Your mood has been trending {moodHistory.length > 1 && moodHistory[0].mood > moodHistory[1].mood ? "upward" : "downward"} recently.</p>
            </div>
          </div>
        )}

        {activeTab === "history" && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Mood History</h2>
            <div className="space-y-4">
              {moodHistory.map((entry, index) => (
                <div key={index} className="flex items-center border-b pb-4 last:border-0 last:pb-0">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${getMoodColor(entry.mood)} mr-4`}>
                    {entry.mood}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <span className="font-medium">{entry.date}</span>
                      <span className="text-gray-500">{getMoodDescription(entry.mood)}</span>
                    </div>
                    {entry.note && (
                      <p className="text-gray-600 mt-1 text-sm">"{entry.note}"</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-4 px-6 text-center text-sm text-gray-500">
        <p>Your mental health journey matters. Check in daily to track your progress.</p>
      </footer>
    </div>
  );
};

export default MentalHealthPlatform;
