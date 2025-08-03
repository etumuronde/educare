import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";

function VideoLibrary() {
  const { classId } = useParams();
  const [classObj, setClassObj] = useState(null);

  useEffect(() => {
    axios.get(`/classes/${classId}`)
      .then(res => setClassObj(res.data));
  }, [classId]);

  if (!classObj) return <div>Loading...</div>;

  return (
    <div>
      <h2>Video Library: {classObj.title}</h2>
      {classObj.videos && classObj.videos.length > 0 ? (
        classObj.videos.map((url, idx) => (
          <div key={idx}>
            <iframe
              width="560"
              height="315"
              src={url}
              title={`Video ${idx + 1}`}
              frameBorder="0"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
          </div>
        ))
      ) : (
        <p>No videos available.</p>
      )}
    </div>
  );
}

export default VideoLibrary;