import { useState } from "react";

export default function DistanceExercise() {
  const [distance, setDistance] = useState("");
  const [segments, setSegments] = useState([]);

  function addSegment() {
    if (!distance) return;
    setSegments([...segments, distance]);
    setDistance("");
  }

  return (
    <div className="exercise-container">
      <h2>Distance Exercise</h2>

      <label>
        Distance (miles):
        <input
          type="number"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
          placeholder="Enter distance"
        />
      </label>

      <button onClick={addSegment}>Add Segment</button>

      <h3>Segments</h3>
      <ul>
        {segments.map((seg, index) => (
          <li key={index}>{seg} miles</li>
        ))}
      </ul>
    </div>
  );
}