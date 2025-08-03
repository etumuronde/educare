import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";

function StreamingRoom() {
  const { classId } = useParams();
  const [classObj, setClassObj] = useState(null);

  useEffect(() => {
    axios.get(`/classes/${classId}`)
      .then(res => setClassObj(res.data));
  }, [classId]);

  if (!classObj) return <div>Loading...</div>;

  if (classObj.streaming.type === "youtube") {
    return (
      <div>
        <h2>Live Streaming (YouTube)</h2>
        <iframe
          width="560"
          height="315"
          src={classObj.streaming.url}
          title="YouTube Live Stream"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        ></iframe>
      </div>
    );
  }

  // Extend with Zoom/WebRTC as needed
  return <div>Streaming type not supported yet.</div>;
}

export default StreamingRoom;