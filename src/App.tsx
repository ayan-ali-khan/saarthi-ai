import { useEffect, useState } from 'react'
import './App.css'
import useTheme from './hooks/useTheme'
import { speak } from './lib/speech';

function App() {
  const {theme, toggleTheme} = useTheme()
  const [showInstallButton, setShowInstallButton] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<any>(null)
  // const []

  useEffect(()=>{
    const handler = (e: Event) => {
      e.preventDefault()
      setInstallPrompt(e)
      setShowInstallButton(true)
    }

    window.addEventListener('beforeinstallprompt', handler as EventListener)

    return ()=>{
      window.removeEventListener('beforeinstallprompt', handler as EventListener)
    }
  }, [])

  const handleInstall = async () => {
    if(!installPrompt) return;
    (installPrompt as any).prompt()

    const {outcome} = await (installPrompt as any).userChoice
    if(outcome === 'accepted'){
      setShowInstallButton(false)
      speak('App installed successfully')
    }
    setInstallPrompt(null);
  }

  return (
    <div className="appShell">
      <header className="appHeader">
        <div className="appHeaderLeft">
          <div className="appTitle">Saarthi AI</div>
          <div className="appSubtitle">Object detection, Person detection, Currency detection, Text reader, Captioning</div>
        </div>
        <div className="appHeaderRight">
          <button className='themeToggle' onClick={toggleTheme}>
            {theme === "light" ? '🌙' : '☀️'}
          </button>
          {showInstallButton && (
            <button
              className='installBtn'
              onClick={handleInstall}
              aria-label='Install app'
              title='Install app to home screen'
            >
              📱 Install
            </button>
          )}
        </div>
      </header>

      <main className='appMain'>
        <section className='card cameraCard'>

        </section>
      </main>
    </div>
  )
}

export default App
