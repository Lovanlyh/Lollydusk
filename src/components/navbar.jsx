import react from "react";
import { FaSpotify, FaApple, FaTiktok, FaInstagram, FaYoutube} from 'react-icons/fa'
import { FaVolumeUp, FaVolumeMute } from 'react-icons/fa'
import useAudio from '../hooks/useaudio'

function Navbar() {
  const { volume, isMuted, handleVolume, toggleMute } = useAudio()

    return (
      <nav className="fixed top-0 inset-x-0 z-50 bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src="/lollydusk1.jpg" alt="Lollydusk" className="w-16 h-16 rounded-full object-cover"/>
            <h1 className="text-2xl font-bold text-white-400">
              Lollydusk
            </h1>
          </div>

          <ul className="flex items-center gap-4 font-medium">
            <li className="relative group">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted || volume === 0 ? "Activer le son" : "Couper le son"}
                className="p-2 text-gray-300 hover:text-white transition-colors"
              >
                {isMuted || volume === 0 ? (
                  <FaVolumeMute className="w-5 h-5" />
                ) : (
                  <FaVolumeUp className="w-5 h-5" />
                )}
              </button>

              <div className="absolute left-1/2 top-full z-10 hidden -translate-x-1/2 pt-2 group-hover:block group-focus-within:block">
                <div className="w-40 rounded-xl bg-gray-900/95 p-3 shadow-lg ring-1 ring-white/10 backdrop-blur">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolume}
                    className="w-full accent-white cursor-pointer"
                    aria-label="Volume"
                  />
                </div>
              </div>
            </li>
            <li><a href="https://open.spotify.com/intl-fr/artist/4KsRVdnViZJWQhPSNnFzEV" target="_blank" rel="noreferrer" aria-label="Spotify" className="p-2 rounded-full transition">
                <FaSpotify className="w-6 h-6 text-white" /></a></li>
            <li><a href="https://music.apple.com/fr/artist/lollydusk/1838631786" aria-label="Apple Music" className="p-2 rounded-full transition">
                <FaApple className="w-6 h-6 text-white" /></a></li>
            <li><a href="https://www.tiktok.com/@lollydusk" aria-label="TikTok" className="p-2 rounded-full transition">
                <FaTiktok className="w-6 h-6 text-white" /></a></li>
            <li><a href="https://www.instagram.com/lollydusk/" aria-label="Instagram" className="p-2 rounded-full transition">
                <FaInstagram className="w-6 h-6 text-white" /></a></li>
            <li><a href="https://www.youtube.com/channel/UCH2imkCnYrdh8QCQgOFX91Q" aria-label="YouTube" className="p-2 rounded-full transition">
                <FaYoutube className="w-6 h-6 text-white" /></a></li>
          </ul>
        </div>
      </nav>
    )
  }


export default Navbar;