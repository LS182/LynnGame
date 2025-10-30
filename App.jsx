import React, { useState } from "react";
import confetti from "canvas-confetti";
import LevelNav from "./components/LevelNav";
import Level1 from "./components/puzzles/Level1";
import Level2 from "./components/puzzles/Level2";
import Level3 from "./components/puzzles/Level3";
import Level4 from "./components/puzzles/Level4";
import Level5 from "./components/puzzles/Level5";
import Level6 from "./components/puzzles/Level6";
import Level7 from "./components/puzzles/Level7";
import Level8 from "./components/puzzles/Level8";
import Level9 from "./components/puzzles/Level9";
import Level10 from "./components/puzzles/Level10";

export default function App() {
  const [level, setLevel] = useState(1);
  const [completed, setCompleted] = useState([]);

  const handleLevelComplete = () => {
    if (!completed.includes(level)) {
      setCompleted([...completed, level]);
    }
    if (level === 10) {
      confetti({ particleCount: 300, spread: 120 });
    } else {
      setLevel(level + 1);
    }
  };

  const levels = [
    <Level1 onComplete={handleLevelComplete} />,
    <Level2 onComplete={handleLevelComplete} />,
    <Level3 onComplete={handleLevelComplete} />,
    <Level4 onComplete={handleLevelComplete} />,
    <Level5 onComplete={handleLevelComplete} />,
    <Level6 onComplete={handleLevelComplete} />,
    <Level7 onComplete={handleLevelComplete} />,
    <Level8 onComplete={handleLevelComplete} />,
    <Level9 onComplete={handleLevelComplete} />,
    <Level10 onComplete={handleLevelComplete} />,
  ];

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl mb-4 text-green-300">💻 Hacker Love Quest 💻</h1>
      <LevelNav level={level} setLevel={setLevel} completed={completed} />
      <div className="mt-4 p-4 border border-green-500 rounded-lg w-full max-w-2xl">
        {levels[level - 1]}
      </div>
    </div>
  );
}
