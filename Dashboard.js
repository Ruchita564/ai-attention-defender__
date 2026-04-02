import React, { useState, useEffect } from "react";

const Dashboard = () => {
  const [time, setTime] = useState(0);
  const [switches, setSwitches] = useState(0);
  const [alert, setAlert] = useState(false);
  const [suggestion, setSuggestion] = useState("");
  const [thoughtType, setThoughtType] = useState("Focused");
  const [priorityTask, setPriorityTask] = useState("");
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);

  // ⏱ Timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // 🔄 Tab Tracking
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        setSwitches((s) => s + 1);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // 🧠 Score
  const addictionScore = time * 2 + switches * 5;

  // 🚨 Alert
  useEffect(() => {
    setAlert(addictionScore > 60);
  }, [addictionScore]);

  // 🧠 Thought Type + History Tracking
  useEffect(() => {
    let type = "";

    if (addictionScore < 30) type = "Focused";
    else if (addictionScore < 60) type = "Mild Distraction";
    else if (addictionScore < 90) type = "Heavy Distraction";
    else type = "Burnout";

    setThoughtType(type);
    setHistory((prev) => [...prev.slice(-10), type]); // keep last 10 states
  }, [addictionScore]);

  // 🤖 AI Behavior Analysis
  const analyzePattern = React.useCallback(() => {
    const recent = history.slice(-5);

    const burnoutCount = recent.filter((h) => h === "Burnout").length;
    const distractionCount = recent.filter((h) => h === "Heavy Distraction").length;

    if (burnoutCount >= 3) {
      return "🚨 लगातार burnout detect हुआ है. Take a LONG break (20-30 mins).";
    }

    if (distractionCount >= 3) {
      return "⚠️ You are stuck in distraction loop. Force close tabs + restart task.";
    }

    return null;
  }, [history]);

  // 🤖 Smart Suggestions
  useEffect(() => {
    const specialInsight = analyzePattern();

    if (specialInsight) {
      setSuggestion(specialInsight);
      setPriorityTask("Critical Reset ⚡");
      return;
    }

    const suggestionsMap = {
      Focused: [
        "✅ Deep focus detected. Stay in flow!",
        "🚀 Peak productivity mode ON.",
        "🎯 Maintain this momentum."
      ],
      "Mild Distraction": [
        "⚠️ Refocus using Pomodoro.",
        "📵 Turn off notifications.",
        "🎧 Use focus music."
      ],
      "Heavy Distraction": [
        "🚨 Close extra tabs NOW.",
        "📌 Do ONE task only.",
        "🧹 Clean your workspace."
      ],
      Burnout: [
        "🧘 Your brain is overloaded.",
        "💤 Take rest immediately.",
        "🚶 Step away from screen."
      ]
    };

    const priorityMap = {
      Focused: "High Performance 🚀",
      "Mild Distraction": "Refocus 🎯",
      "Heavy Distraction": "Recover Focus 💼",
      Burnout: "Rest Required 💤"
    };

    const randomSuggestion =
      suggestionsMap[thoughtType][
        Math.floor(Math.random() * suggestionsMap[thoughtType].length)
      ];

    setSuggestion(randomSuggestion);
    setPriorityTask(priorityMap[thoughtType]);
  }, [thoughtType, analyzePattern]);

  // 🤖 Chatbot
  const handleSend = () => {
    if (!input.trim()) return;

    let reply = "";
    const msg = input.toLowerCase();

    if (msg.includes("focus")) {
      reply = "🎯 Try Pomodoro: 25 min focus.";
    } else if (msg.includes("tired")) {
      reply = "🧘 Take a break now.";
    } else if (msg.includes("motivation")) {
      reply = "🔥 Start small. Build momentum.";
    } else if (msg.includes("distracted")) {
      reply = "🚫 Remove distractions immediately.";
    } else if (analyzePattern()) {
      reply = analyzePattern();
    } else {
      reply = "✅ Stay consistent!";
    }

    setChat((prev) => [...prev, { user: input, bot: reply }]);
    setInput("");
  };

  // 🎨 Color
  const getColor = () => {
    if (thoughtType === "Focused") return "green";
    if (thoughtType === "Mild Distraction") return "gold";
    if (thoughtType === "Heavy Distraction") return "orange";
    return "red";
  };

  return (
    <div style={{ padding: "30px", color: "white", background: "#0f172a", minHeight: "100vh" }}>
      <h1>🧠 AI Behavior Tracker</h1>

      <h2>⏱ Time: {time}s</h2>
      <h2>🔄 Switches: {switches}</h2>
      <h2>🔥 Score: {addictionScore}</h2>
      <h2 style={{ color: getColor() }}>State: {thoughtType}</h2>

      <button
        onClick={() => {
          setTime(0);
          setSwitches(0);
          setHistory([]);
          setChat([]);
          setAlert(false);
        }}
      >
        Reset
      </button>

      <h3>🤖 {suggestion}</h3>
      <h3>📌 {priorityTask}</h3>

      {alert && <h2 style={{ color: "red" }}>⚠️ Distraction Alert!</h2>}

      <div>
        <h2>AI Coach</h2>
        {chat.map((c, i) => (
          <div key={i}>
            <p>You: {c.user}</p>
            <p>AI: {c.bot}</p>
          </div>
        ))}

        <input value={input} onChange={(e) => setInput(e.target.value)} />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

export default Dashboard;
