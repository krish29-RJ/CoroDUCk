import { useEffect, useRef, useState } from 'react'
import './MainMenu.css'

const pondImage = import.meta.env.BASE_URL + 'assets/menu/woodland-pond.webp'

const screens = {
  menu: {
    title: 'CoroDUCk',
    description: 'A woodland creature adventure.',
  },
  play: {
    title: 'Adventure coming soon',
    description: 'The world and creature encounters are still in development.',
  },
  about: {
    title: 'About CoroDUCk',
    description: 'CoroDUCk is a browser game in development about exploring new places, meeting characters, and discovering creatures to battle and capture.',
  },
}

function MainMenu() {
  const [screen, setScreen] = useState('menu')
  const heading = useRef(null)
  const { title, description } = screens[screen]

  // Give keyboard and screen reader users a clear starting point on each screen.
  useEffect(() => {
    heading.current.focus({ preventScroll: true })
  }, [screen])

  return (
    <main className="menu-card">
      <section className="menu-panel" aria-labelledby="menu-title">
        <h1
          id="menu-title"
          className={screen === 'menu' ? 'game-title' : 'screen-title'}
          ref={heading}
          tabIndex={-1}
        >
          {title}
        </h1>
        <p className="menu-description">{description}</p>

        {screen === 'menu' ? (
          <div className="menu-buttons">
            <button type="button" className="play-button" onClick={() => setScreen('play')}>
              Play
            </button>
            <button type="button" onClick={() => setScreen('about')}>
              About
            </button>
          </div>
        ) : (
          <div className="menu-buttons">
            <button type="button" onClick={() => setScreen('menu')}>
              Back to menu
            </button>
          </div>
        )}
      </section>

      <img
        className="menu-art"
        src={pondImage}
        alt="A white duck swimming near a cottage in the woods"
        width="1254"
        height="1254"
      />
    </main>
  )
}

export default MainMenu
