import React, { useState } from "react";
import axios from "axios";

function ScheduleOptions() {
  const [classId, setClassId] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [recurring, setRecurring] = useState(false);

  const createSchedule = () => {
    axios.post("http://localhost:5000/api/schedule", {
      class: classId,
      startTime,
      endTime,
      recurring
    }).then(res => alert("Schedule created!"));
  };

  return (
    <div>
      <h2>Create Class Schedule</h2>
      <input placeholder="Class ID" value={classId} onChange={e => setClassId(e.target.value)} />
      <input type="datetime-local" value={startTime} onChange={e => setStartTime(e.target.value)} />
      <input type="datetime-local" value={endTime} onChange={e => setEndTime(e.target.value)} />
      <label>
        <input type="checkbox" checked={recurring} onChange={e => setRecurring(e.target.checked)} />
        Recurring
      </label>
      <button onClick={createSchedule}>Create Schedule</button>
    </div>
  );
}

export default ScheduleOptions;