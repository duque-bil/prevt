import './App.css'
import CookieBanner from './components/CookieBanner'

function App() {
  return (
    <main>
      <BackgroundOrbs />
      <CookieBanner />
    </main>
  )
}

function BackgroundOrbs() {
  return (
    <div className="bg-orbs" aria-hidden="true">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
    </div>
  )
}

export default App
