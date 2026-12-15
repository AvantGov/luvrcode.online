import MediaLink from "./components/MediaLink";
import "./index.css";

const urls = {
  apple: "https://music.apple.com/us/album/intimate-advance-ep/6844295143",
  spotify:
    "https://open.spotify.com/artist/0B0Qy07M47jOFvMqQIZ6Wx?si=3pAvuE_bS6Odg_JTVzh5zA",
  soundcloud: "https://soundcloud.com/luvrcode",
  tidal: "https://tidal.com/album/585968110/u",
  deezer: "https://www.deezer.com/us/album/1164678782",
  youtube:
    "https://www.youtube.com/watch?v=dUyxrUjuQp8&list=OLAK5uy_mQ8Vl2bj4hgX_Z37psbgKMRJZ_NqrsV-E&index=2",
};

function App() {
  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden font-mono">
      {/* 1. High-priority responsive background image */}
      <img
        src="/background.JPG"
        sizes="100vw"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="fixed inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />

      {/* 2. Scrollable foreground content */}
      <div className="relative z-10 no-scrollbar w-full h-full backdrop-blur-xs overflow-y-auto flex flex-col items-center">
        <div className="flex flex-col items-center w-full">
          <img
            src="/luvrcode_logo_option1_pixels.png"
            alt="luvrcode"
            width="500"
            height="500"
            fetchPriority="high"
            decoding="sync"
            className="w-125 animate-pulse"
          />
        </div>

        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-y-8 pb-16">
          <MediaLink
            props={{
              url: urls.apple,
              name: "Apple Music",
              image: "/icons/svg/applemusic.svg",
            }}
          />
          <MediaLink
            props={{
              url: urls.spotify,
              name: "Spotify",
              image: "/icons/svg/spotify.svg",
            }}
          />
          <MediaLink
            props={{
              url: urls.youtube,
              name: "YouTube",
              image: "/icons/svg/youtube.svg",
            }}
          />
          <MediaLink
            props={{
              url: urls.soundcloud,
              name: "SoundCloud",
              image: "/icons/svg/soundcloud.svg",
            }}
          />
          <MediaLink
            props={{
              url: urls.deezer,
              name: "Deezer",
              image: "/icons/svg/deezer.svg",
            }}
          />
          <MediaLink
            props={{
              url: urls.tidal,
              name: "TIDAL",
              image: "/icons/svg/tidal.svg",
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
