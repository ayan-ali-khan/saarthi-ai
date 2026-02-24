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
        <section className="card cameraCard">
          <CameraView
            ref={cameraRef}
            isDetecting={isDetecting}
            onStatus={controls.onStatus}
            onSpeak={controls.onSpeak}
          />
        </section>

        <section className="card controlsCard" aria-label="Controls">
          <div className="statusRow">
            <div className="statusLabel">Status</div>
            <div className="statusValue" aria-live="polite">
              {status}
            </div>
          </div>

          <div className="statusRow">
            <div className="statusLabel">Voice</div>
            <div className="statusValue" aria-live="polite">
              {voiceStatus}
            </div>
          </div>

          <div className="buttonRow">
            <button
              className="btn"
              onClick={() => setIsDetecting(true)}
              disabled={isDetecting}
            >
              Start
            </button>
            <button
              className="btn"
              onClick={() => {
                setIsDetecting(false)
                stopSpeaking()
              }}
              disabled={!isDetecting}
            >
              Stop
            </button>
          </div>

          <div className="buttonRow">
            <button
              className="btn"
              onClick={() => {
                if (!isDetecting) setIsDetecting(true)
                cameraRef.current?.readText()
              }}
            >
              Read text
            </button>
            <button
              className="btn"
              onClick={() => {
                if (!isDetecting) setIsDetecting(true)
                cameraRef.current?.describeScene()
              }}
            >
              Describe scene
            </button>
          </div>

          <div className="buttonRow">
            <button
              className="btn"
              onClick={() => {
                if (!isDetecting) setIsDetecting(true)
                cameraRef.current?.detectCurrency()
              }}
            >
              Currency value
            </button>

            <button
              className="btn"
              onClick={() => {
                if (!isDetecting) setIsDetecting(true)
                cameraRef.current?.handGesture()
              }}
            >
              Hand Detection
            </button>
          </div>

          <div className="hint">
            Tip: on mobile, allow camera permission and keep the phone steady for best results.
          </div>

          <div className="statusRow">
            <div className="statusLabel">Last spoken</div>
            <div className="statusValue" aria-live="polite">
              {lastSpoken || '—'}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
