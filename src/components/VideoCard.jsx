import "./VideoCard.css";

function VideoCard({ video }) {
  const isPublished = Boolean(video.videoUrl);

  return (
    <article className="video-card">
      <div
        className={`video-card-thumbnail video-card-thumbnail--${video.visual}`}
      >
        {video.thumbnailUrl ? (
          <img src={video.thumbnailUrl} alt="" loading="lazy" />
        ) : (
          <div className="video-card-placeholder">
            <span className="video-card-play-icon" />
            <span className="video-card-placeholder-text">
              CyberWatchNetwork
            </span>
          </div>
        )}

        {video.duration && (
          <span className="video-card-duration">{video.duration}</span>
        )}
      </div>

      <div className="video-card-content">
        <span className="video-card-category">{video.category}</span>

        <h3 className="video-card-title">{video.title}</h3>

        <p className="video-card-description">{video.description}</p>

        <div className="video-card-meta">
          <span>{video.channel}</span>

          {video.publishedAt && (
            <time dateTime={video.publishedAt}>{video.publishedAt}</time>
          )}
        </div>

        {isPublished ? (
          <a
            className="video-card-link"
            href={video.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch Video: ${video.title} (open in a new tab)`}
          >
            Watch Video
            <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <span className="video-card-coming-soon">Coming Soon</span>
        )}
      </div>
    </article>
  );
}

export default VideoCard;
