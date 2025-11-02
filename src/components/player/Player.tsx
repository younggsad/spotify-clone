import { observer } from "mobx-react-lite";
import { musicPlayerStore } from "@/store/store";
import { Play, Pause } from "lucide-react";
import { getArtistById } from "@/data/helpers";

export const Player = observer(() => {
  const { currentTrack, isPlaying, pause, resume } = musicPlayerStore;

  if (!currentTrack) return null;

  const artist = getArtistById(currentTrack.artistId);

  return (
    <div className="player text-white flex items-center gap-4">
      <div>
        <p className="font-semibold">{currentTrack.name}</p>
        <p className="text-sm text-gray-400">{artist?.name || "Unknown Artist"}</p>
      </div>
      <button
        onClick={() => (isPlaying ? pause() : resume())}
        className="bg-white text-black rounded-full p-2 hover:bg-gray-200 transition"
      >
        {isPlaying ? <Pause size={24} /> : <Play size={24} />}
      </button>
    </div>
  );
});
