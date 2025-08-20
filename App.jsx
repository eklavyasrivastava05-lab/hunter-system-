import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const defaultStats = {
  level: 1,
  xp: 0,
  gold: 0,
  strength: 5,
  agility: 5,
  intelligence: 5,
};

const quests = [
  { name: "Train in forest", xp: 20, gold: 10 },
  { name: "Defeat goblins", xp: 50, gold: 30 },
  { name: "Clear dungeon", xp: 100, gold: 60 },
];

export default function HunterSystem() {
  const [playerName, setPlayerName] = useState("Eklavya");
  const [stats, setStats] = useState(defaultStats);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("hunterStats");
    if (saved) setStats(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("hunterStats", JSON.stringify(stats));
  }, [stats]);

  const gainXP = (xpGain, goldGain) => {
    let newXP = stats.xp + xpGain;
    let newLevel = stats.level;
    let newStats = { ...stats, xp: newXP, gold: stats.gold + goldGain };

    while (newXP >= newLevel * 100) {
      newXP -= newLevel * 100;
      newLevel += 1;
      newStats.strength += 2;
      newStats.agility += 2;
      newStats.intelligence += 2;
      setMessage(`🔥 Level Up! You reached Level ${newLevel}!`);
    }

    setStats({ ...newStats, level: newLevel, xp: newXP });
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-gray-800 rounded-xl shadow-lg mt-10">
      <h1 className="text-2xl font-bold mb-4 text-yellow-400">
        Hunter System: {playerName}
      </h1>

      <div className="mb-4">
        <h2 className="font-semibold">Stats:</h2>
        <ul className="ml-4">
          <li>Level: {stats.level}</li>
          <li>XP: {stats.xp}/{stats.level * 100}</li>
          <li>Gold: {stats.gold}</li>
          <li>Strength: {stats.strength}</li>
          <li>Agility: {stats.agility}</li>
          <li>Intelligence: {stats.intelligence}</li>
        </ul>
      </div>

      <div className="mb-4">
        <h2 className="font-semibold">Quests:</h2>
        <ul className="ml-4 space-y-2">
          {quests.map((q, i) => (
            <li key={i}>
              <button
                className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1 rounded"
                onClick={() => gainXP(q.xp, q.gold)}
              >
                {q.name} (+{q.xp} XP, +{q.gold} Gold)
              </button>
            </li>
          ))}
        </ul>
      </div>

      {message && (
        <motion.div
          className="bg-green-500 text-black p-2 rounded mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onAnimationComplete={() => setMessage("")}
        >
          {message}
        </motion.div>
      )}
    </div>
  );
}
