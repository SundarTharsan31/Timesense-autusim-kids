import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

import DayPeriod from "./DayPeriod";
import AnalogClock from "./AnalogClock";
import DigitalClock from "./Digitalclock";
import RoutineMapper from "./RoutineMapper";
import TimeGame from "./TimeGame";
import ProgressTracker from "./ProgressTracker";
import ParentMode from "./ParentMode";
import ParentFeedback from "./ParentFeedback";

function Home() {
  const [hour, setHour] = useState(0);
  const [minute, setMinute] = useState(0);

  const [score, setScore] = useState(0);
  const [accuracy, setAccuracy] = useState(0);

  const [isManual, setIsManual] = useState(false);
  const [realTimeEnabled, setRealTimeEnabled] = useState(true);

  const [difficultyLock, setDifficultyLock] = useState(null); // Easy | Medium | Hard | null
  const [feedbackEnabled, setFeedbackEnabled] = useState(true);

  const [sessionTime, setSessionTime] = useState(0); // minutes

  // Real-time Indian clock
  useEffect(() => {
    if (!realTimeEnabled || isManual) return;

    const updateTime = () => {
      const now = new Date();
      const indiaTime = new Date(
        now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
      );
      setHour(indiaTime.getHours());
      setMinute(indiaTime.getMinutes());
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, [realTimeEnabled, isManual]);

  // Learning session timer
  useEffect(() => {
    if (sessionTime <= 0) return;

    const timer = setTimeout(() => {
      alert("Learning session completed 😊");
    }, sessionTime * 60000);

    return () => clearTimeout(timer);
  }, [sessionTime]);

  return (
    <div className="app">
      <h1>⏰ TimeSense</h1>
      <p className="subtitle">Daily Time & Routine Learning for Autism Kids</p>

      <DayPeriod />

      <div className="card">
        <AnalogClock
          hour={hour}
          minute={minute}
          setHour={setHour}
          setMinute={setMinute}
          setIsManual={setIsManual}
        />
        <DigitalClock hour={hour} minute={minute} />
      </div>

      <RoutineMapper />

      <TimeGame
        hour={hour}
        minute={minute}
        score={score}
        setScore={setScore}
        setAccuracy={setAccuracy}
        difficultyLock={difficultyLock}
        feedbackEnabled={feedbackEnabled}
      />

      <ProgressTracker accuracy={accuracy} score={score} />

      <ParentMode
        score={score}
        accuracy={accuracy}
        resetProgress={() => {
          setScore(0);
          setAccuracy(0);
        }}
        setDifficultyLock={setDifficultyLock}
        realTimeEnabled={realTimeEnabled}
        setRealTimeEnabled={setRealTimeEnabled}
        feedbackEnabled={feedbackEnabled}
        setFeedbackEnabled={setFeedbackEnabled}
        setSessionTime={setSessionTime}
        resetToCurrentTime={() => {
          const now = new Date();
          const indiaTime = new Date(
            now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
          );
          setHour(indiaTime.getHours());
          setMinute(indiaTime.getMinutes());
          setIsManual(false);
        }}
      />
    </div>
  );
}

function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", textAlign: "center" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/feedback">Parent Feedback</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/feedback" element={<ParentFeedback />} />
      </Routes>
    </Router>
  );
}

export default App;
