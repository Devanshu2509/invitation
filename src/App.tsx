import { useState, useRef } from 'react'
import { inviteData } from './data/inviteData'
import Hero from './theme1/components/Hero'
import RoyalIntro from './theme1/components/RoyalIntro'
import Events from './theme1/components/Events'
import Countdown from './theme1/components/Countdown'
import StoryAndMedia from './theme1/components/StoryAndMedia'
import Envelope from './theme1/components/Envelope'
import MusicToggle from './theme1/components/MusicToggle'
import './App.css'

function App() {
  const [isOpened, setIsOpened] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(error => {
        console.error("Audio playback failed:", error);
      });
    }
  }

  const toggleMute = () => {
    if (audioRef.current) {
      const newMutedState = !isMuted;
      audioRef.current.muted = newMutedState;
      
      if (!newMutedState) {
        // If we are unmuting, make sure it's playing
        audioRef.current.play().catch(error => {
          console.error("Audio playback failed on toggle:", error);
        });
      }
      
      setIsMuted(newMutedState);
    }
  }

  return (
    <main className="min-h-screen bg-[#FCF9F2]">
      <audio ref={audioRef} src={inviteData.audioUrl} loop muted={isMuted} />
      
      {!isOpened && <Envelope data={inviteData} onOpen={() => setIsOpened(true)} onInitOpen={playAudio} />}
      
      {isOpened && (
        <div className="fade-in">
          <Hero data={{
            bride: inviteData.couple.bride.name,
            groom: inviteData.couple.groom.name,
            heroImage: inviteData.hero.mainImage,
            date: inviteData.hero.dateText
          }} />
          
          <RoyalIntro data={inviteData.couple} />

          <StoryAndMedia 
            targetDate={inviteData.hero.countdownDate}
            storyText={inviteData.story.text}
            familyMessage={inviteData.story.familyMessage}
            videoUrl={inviteData.story.videoUrl}
          />
          
          <Events data={inviteData.events} />

          <footer className="py-12 text-center bg-[#7B1113] text-white">
            <p className="font-cormorant text-xl mb-2">{inviteData.couple.hashtag}</p>
            <p className="text-xs tracking-widest uppercase opacity-60 font-koulen">Made with love for Rajveer & Meera</p>
          </footer>

          <MusicToggle isMuted={isMuted} onToggle={toggleMute} />
        </div>
      )}
    </main>
  )
}

export default App
