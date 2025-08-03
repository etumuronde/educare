import React, { useState } from "react";
import axios from "axios";

function StreamingOptions() {
  const [classId, setClassId] = useState("");
  const [type, setType] = useState("youtube");
  const [url, setUrl] = useState("");

  const updateStreaming = () => {
    axios.put(`http://localhost:5000/api/classes/${classId}/streaming`, { type, url })
      .then(res => alert("Updated!"));
  };

  return (
    <div>
      <h2>Update Streaming Option</h2>
      <input placeholder="Class ID" value={classId} onChange={e => setClassId(e.target.value)} />
      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="youtube">YouTube</option>
        <option value="zoom">Zoom</option>
        <option value="webrtc">Custom/WebRTC</option>
      </select>
      <input placeholder="Streaming URL" value={url} onChange={e => setUrl(e.target.value)} />
      <button onClick={updateStreaming}>Update Streaming</button>
    </div>
  );
}

export default StreamingOptions;