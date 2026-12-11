"use client";
import { useRef } from "react";
export default function Film() {
  const modal = useRef(null),
    video = useRef(null);
  return (
    <>
      <button
        className="film-trigger"
        onClick={() => {
          modal.current.showModal();
          video.current.play().catch(() => {});
        }}
      >
        <span className="play-disc">
          <i>▶</i>
        </span>
        Watch the video
      </button>
      <dialog
        ref={modal}
        className="film"
        aria-labelledby="film-title"
        onClose={() => video.current.pause()}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div className="film-head">
          <h2 id="film-title">Explore Furosity</h2>
          <button
            autoFocus
            onClick={() => modal.current.close()}
            aria-label="Close video"
          >
            ✕
          </button>
        </div>
        <video
          controls
          playsInline
          preload="none"
          ref={video}
          src="/media/tour.webm"
          aria-label="A visual tour of Furosity's homepage, course catalog and Python course"
        />
      </dialog>
    </>
  );
}
