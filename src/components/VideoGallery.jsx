import VideoCard from "./VideoCard";
import { videos } from "../data/videos";

import "./VideoGallery.css";

function VideoGallery() {
  return (
    <section
      id="videos"
      className="section video-gallery"
      aria-labelledby="videos-title"
    >
      <div className="container">
        <div className="video-gallery-header">
          <div>
            <h2 id="videos-title" className="section-title">
              CyberWatch Videos
            </h2>

            <p className="section-description">
              Cybersecurity news breakdowns, threat analysis, and security
              education in video format.
            </p>

            <p className="video-gallery-notice">
              Video content is currently in development.
            </p>
          </div>
        </div>

        {videos.length > 0 ? (
          <div className="video-gallery-grid">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <p className="video-gallery-empty">
            No videos are currently available.
          </p>
        )}
      </div>
    </section>
  );
}

export default VideoGallery;
