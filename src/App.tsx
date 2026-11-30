import ClassDetails from './components/ClassDetails'
import FaqSection from './components/FaqSection'
import HeroJoinCard from './components/HeroJoinCard'
import StickyMobileBar from './components/StickyMobileBar'
import TopBar from './components/TopBar'

function App() {
  return (
    <div className="min-h-screen bg-[#05070A] bg-cyber-grid pb-24 font-sans text-[#F3F6FA]">
      <TopBar />
      <HeroJoinCard />
      <ClassDetails />
      <FaqSection />
      <footer className="mx-auto max-w-lg border-t border-[#182336]/70 px-4 pt-4 pb-8 text-center">
        <p className="text-[11.5px] text-[#64748B]">
          <span className="block">
            GzoQuery Academy Hub • Hosted by Goodluck Bello
          </span>
          <span className="block">Abuja, Nigeria • Available Globally</span>
        </p>
      </footer>
      <StickyMobileBar />
    </div>
  )
}

export default App
