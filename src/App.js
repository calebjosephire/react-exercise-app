import { useState } from "react";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";

export default function App() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="App">
      <h1>Exercise App</h1>

      <div className="menu">
        <button onClick={() => setSelected("repetition")}>
          Repetition Exercise
        </button>

        <button onClick={() => setSelected("duration")}>
          Duration Exercise
        </button>

        <button onClick={() => setSelected("distance")}>
          Distance Exercise
        </button>
      </div>

      <div className="exercise-area">
        {selected === "repetition" && <RepetitionExercise />}
        {selected === "duration" && <DurationExercise />}
      </div>
    </div>
  );
}
