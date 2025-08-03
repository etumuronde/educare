import React, { useEffect, useState } from "react";
import axios from "../api/axios";

function ScheduleCalendar() {
  const [schedules, setSchedules] = useState([]);

  useEffect(() => {
    axios.get("/schedule")
      .then(res => setSchedules(res.data));
  }, []);

  return (
    <div>
      <h2>Class Schedules</h2>
      <ul>
        {schedules.map(s => (
          <li key={s._id}>
            {s.class?.title || "Unknown class"}: {new Date(s.startTime).toLocaleString()} - {new Date(s.endTime).toLocaleString()}
            {s.recurring && " (Recurring)"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ScheduleCalendar;