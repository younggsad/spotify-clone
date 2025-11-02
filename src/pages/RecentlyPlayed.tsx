import React from "react";
import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import { musicPlayerStore } from "@/store/store";
import { Music } from "lucide-react";
import { getArtistById } from "@/data/helpers";
import "@/css/RecentlyPlayed.css";

const RecentlyPlayed: React.FC = observer(() => {
  const { recentlyPlayed } = musicPlayerStore;
  const navigate = useNavigate();

  const handlePlay = (track: typeof recentlyPlayed[0]) => {
    musicPlayerStore.setPlaylist(recentlyPlayed);
    musicPlayerStore.play(track);
  };

  if (!recentlyPlayed || recentlyPlayed.length === 0) {
    return (
      <div className="liked-empty">
        <Music size={70} className="liked-empty-icon" />
        <p className="empty-p">Ты ещё не слушал треки</p>
      </div>
    );
  }

  return (
    <div className="liked-container">
      <h1 className="liked-title">Recently Played</h1>

      <div className="tracks-list">
        {recentlyPlayed.map((track) => {
          const artist = getArtistById(track.artistId);
          const isPlaying = musicPlayerStore.currentTrack?.id === track.id;

          return (
            <div
              key={track.id}
              className={`track-card ${isPlaying ? "playing" : ""}`}
              onClick={() => handlePlay(track)}
            >
              <img
                src={track.image}
                alt={artist?.name || "Unknown Artist"}
                className="track-image"
              />

              <div className="track-info flex flex-col">
                <h2 className="track-name">{track.name}</h2>

                <p
                  className="track-artist cursor-pointer hover:underline hover:text-white transition mt-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (artist) navigate(`/artists/${artist.id}`);
                  }}
                >
                  {artist?.name || "Unknown Artist"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});

export default RecentlyPlayed;
