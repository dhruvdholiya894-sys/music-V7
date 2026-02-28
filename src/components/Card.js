import React, { useContext, useEffect } from "react";
import { MusicContext } from "../Context";

function Card({ element }) {
  const musicContext = useContext(MusicContext);

  const likedMusic = musicContext.likedMusic || [];
  const setlikedMusic = musicContext.setLikedMusic;

  const pinnedMusic = musicContext.pinnedMusic || [];
  const setpinnedMusic = musicContext.setPinnedMusic;

  // ✅ PIN FUNCTION FIXED
  const handlePin = () => {
    let storedPinned =
      JSON.parse(localStorage.getItem("pinnedMusic")) || [];

    let updatedPinnedMusic;

    if (storedPinned.some((item) => item.id === element.id)) {
      updatedPinnedMusic = storedPinned.filter(
        (item) => item.id !== element.id
      );
    } else {
      if (storedPinned.length >= 4) {
        alert("Maximum 4 songs can be pinned");
        return;
      }
      updatedPinnedMusic = [...storedPinned, element];
    }

    setpinnedMusic(updatedPinnedMusic);
    localStorage.setItem(
      "pinnedMusic",
      JSON.stringify(updatedPinnedMusic)
    );
  };

  // ✅ LIKE FUNCTION FIXED
  const handleLike = () => {
    let storedLiked =
      JSON.parse(localStorage.getItem("likedMusic")) || [];

    let updatedLikedMusic;

    if (storedLiked.some((item) => item.id === element.id)) {
      updatedLikedMusic = storedLiked.filter(
        (item) => item.id !== element.id
      );
    } else {
      updatedLikedMusic = [...storedLiked, element];
    }

    setlikedMusic(updatedLikedMusic);
    localStorage.setItem(
      "likedMusic",
      JSON.stringify(updatedLikedMusic)
    );
  };

  // ✅ SAFE useEffect
  useEffect(() => {
    const localLiked =
      JSON.parse(localStorage.getItem("likedMusic")) || [];
    setlikedMusic(localLiked);
  }, [setlikedMusic]);

  return (
    <div className="col-lg-3 col-md-6 py-2">
      <div className="card">
        <div className="ratio ratio-1x1 bg-secondary bg-opacity-25">
          <img
            src={element.album?.images?.[0]?.url}
            className="card-img-top"
            alt="cover"
          />
        </div>

        <div className="card-body">
          <h5 className="card-title d-flex justify-content-between">
            {element.name}

            <div className="d-flex">
              {/* PIN BUTTON */}
              <button
                onClick={handlePin}
                className="btn btn-outline-dark mx-1"
              >
                <i
                  className={
                    pinnedMusic.some((item) => item.id === element.id)
                      ? "bi bi-pin-angle-fill"
                      : "bi bi-pin-angle"
                  }
                ></i>
              </button>

              {/* LIKE BUTTON */}
              <button
                onClick={handleLike}
                className="btn btn-outline-dark"
              >
                <i
                  className={
                    likedMusic.some((item) => item.id === element.id)
                      ? "bi bi-heart-fill text-danger"
                      : "bi bi-heart"
                  }
                ></i>
              </button>
            </div>
          </h5>

          <p className="card-text">
            Artist: {element.album?.artists?.[0]?.name}
          </p>

          <p className="card-text">
            Release date: {element.album?.release_date}
          </p>

          {/* ✅ AUDIO SAFE RENDER */}
          {element.preview_url ? (
            <audio controls className="w-100">
              <source
                src={element.preview_url}
                type="audio/mpeg"
              />
            </audio>
          ) : (
            <p className="text-danger">
              Preview not available
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Card;
