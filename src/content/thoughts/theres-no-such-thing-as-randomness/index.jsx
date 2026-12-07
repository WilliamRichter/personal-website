import video from "./bikes-on-bridge.mp4";

function VideoPost() {
  return (
    <article className="post">
      <div className="post-body measure">
        <video
          src={video}
          controls
          playsInline
          preload="metadata"
          style={{ display: "block", width: "100%" }}
        >
          Your browser does not support embedded video.
        </video>
      </div>
    </article>
  );
}

export default VideoPost;
