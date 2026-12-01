import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Music2, Sparkles, Gift, ArrowDown, Volume2, VolumeX } from 'lucide-react'
import BackgroundEffects from './components/BackgroundEffects.jsx'
import BirthdayCake from './components/BirthdayCake.jsx'
import { birthdayConfig as c } from './data/birthdayConfig.js'

function SectionHeading({ eyebrow, children }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{children}</h2><div className="heading-rule" /></div>
}
function App() {
  const [entered, setEntered] = useState(false)
  const [blown, setBlown] = useState(false)
  const [answers, setAnswers] = useState({})
  const [giftOpen, setGiftOpen] = useState(false)
  const [musicOn, setMusicOn] = useState(false)

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({behavior:'smooth'})
  const selectAnswer = (q, i) => setAnswers(prev => ({...prev, [q]: i}))
  const celebrate = () => {
    setBlown(true)
    if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      import('canvas-confetti').then(({default: confetti}) => confetti({particleCount: 110, spread: 75, origin: {y: .65}, colors: ['#c7b6ff','#f1a7c5','#ffffff','#8e62bd']})).catch(()=>{})
    }
  }

  return <main>
    <BackgroundEffects />
    <div className="grain" />
    <button className="music-toggle" onClick={() => setMusicOn(!musicOn)} title="Music toggle">
      {musicOn ? <Volume2 size={16}/> : <VolumeX size={16}/>} <span>{musicOn ? 'Sound on' : 'Sound off'}</span>
    </button>

    <AnimatePresence>
      {!entered && <motion.section className="opening" initial={{opacity:1}} exit={{opacity:0, scale:1.04, filter:'blur(12px)'}} transition={{duration:1}} >
        <div className="opening-content">
          <motion.div className="moon-icon" animate={{y:[0,-9,0], rotate:[0,4,0]}} transition={{duration:5, repeat:Infinity}}><Moon size={31}/></motion.div>
          <span className="eyebrow">{c.opening.eyebrow}</span>
          <h1>{c.opening.title}</h1>
          <p>{c.opening.lines[0]}</p>
          <p className="opening-name">{c.opening.lines[1]}</p>
          <motion.button className="primary-button" whileHover={{scale:1.04}} whileTap={{scale:.97}} onClick={()=>setEntered(true)}>{c.opening.button} <Sparkles size={16}/></motion.button>
          <span className="tiny-note">A small surprise. No plot twists. Probably.</span>
        </div>
        <div className="scroll-cue"><ArrowDown size={16}/> THE NIGHT IS YOURS</div>
      </motion.section>}
    </AnimatePresence>

    <div className="site-content">
      <header className="topbar"><span className="brand-mark">J<span>✦</span></span><span className="topbar-label">A MIDNIGHT BIRTHDAY EXPERIENCE</span><span className="topbar-date">MADE FOR JIYA</span></header>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <span className="eyebrow">A VERY IMPORTANT ANNOUNCEMENT</span>
          <h1>{c.hero.title.split(',')[0]},<br/><em>JIYA!</em></h1>
          <p className="hero-subtitle">{c.hero.subtitle}</p>
          <p className="hero-support">{c.hero.supporting}</p>
          <button className="primary-button" onClick={()=>scrollTo('wish')}>Make a wish <span>✧</span></button>
        </div>
        <div className="hero-art" aria-label="Decorative moon and birthday stars">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="hero-moon"/>
          <span className="orbit-star star-a">✦</span><span className="orbit-star star-b">✧</span><span className="orbit-star star-c">✦</span>
          <div className="art-caption">A NIGHT<br/>TO CELEBRATE</div>
        </div>
        <div className="hero-bottom"><span>01 / THE CELEBRATION</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="wish-section section-shell" id="wish">
        <SectionHeading eyebrow="MAKE A LITTLE MAGIC">A wish, a cake & a little bit of chaos.</SectionHeading>
        <div className="cake-wrap">
          <div className="cake-copy"><span className="eyebrow">BIRTHDAY PROTOCOL</span><h3>Close your eyes.<br/><em>Make it count.</em></h3><p>One wish. No overthinking. And absolutely no telling anyone what it is.</p></div>
          <BirthdayCake blown={blown} onBlow={celebrate}/>
          <div className="wish-result">{blown ? c.hero.wish : 'A very official birthday instruction: make a wish.'}</div>
        </div>
      </section>

      <section className="teasing-section section-shell">
        <SectionHeading eyebrow="A FRIENDLY INVESTIGATION">Things we need to discuss about you…</SectionHeading>
        <div className="tease-grid">{c.teasingCards.map((card,i)=><motion.article className="tease-card" key={card.title} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}}>
          <span className="card-symbol">{card.icon}</span><span className="card-number">0{i+1}</span><h3>{card.title}</h3><p>{card.body}</p><span className="card-bottom">CASE FILE / JIYA</span>
        </motion.article>)}</div>
      </section>

      <section className="game-section section-shell">
        <SectionHeading eyebrow="A COMPLETELY UNBIASED TEST">Let's test your birthday IQ.</SectionHeading>
        <div className="quiz-panel">
          <span className="quiz-stamp">THE JIYA QUIZ / 2026</span>
          {c.questions.map((q,qi)=><div className="question" key={q.title}>
            <span className="question-count">QUESTION 0{qi+1}</span><h3>{q.title}</h3>
            <div className="answer-list">{q.options.map((option,i)=><button className={`answer ${answers[qi]===i?'selected':''}`} key={option} onClick={()=>selectAnswer(qi,i)}><span>{String.fromCharCode(65+i)}</span>{option}</button>)}</div>
            <AnimatePresence>{answers[qi]!==undefined && <motion.p className="answer-response" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}>{q.response}</motion.p>}</AnimatePresence>
          </div>)}
        </div>
      </section>

      <section className="gift-section section-shell">
        <SectionHeading eyebrow="A SMALL, VERY OFFICIAL PRESENT">Okay, one last thing…</SectionHeading>
        <p className="section-intro">{c.gift.prompt}</p>
        <motion.button className={`gift-box ${giftOpen?'opened':''}`} onClick={()=>setGiftOpen(true)} whileHover={{y:-7}} whileTap={{scale:.97}} aria-label="Open the birthday gift">
          <span className="gift-glow"/><span className="gift-lid"/><span className="gift-body"/><span className="gift-ribbon-v"/><span className="gift-ribbon-h"/><span className="gift-bow">✧</span>
          <span className="gift-open-label">{giftOpen?'UNLOCKED':'OPEN YOUR GIFT'}</span>
        </motion.button>
        <AnimatePresence>{giftOpen && <motion.div className="certificate" initial={{opacity:0,scale:.85,y:18}} animate={{opacity:1,scale:1,y:0}}><span className="eyebrow">OFFICIALLY, UNDENIABLY</span><div className="certificate-star">✦</div><h3>{c.gift.title}</h3><p>{c.gift.detail}</p><span className="certificate-seal">JIYA<br/>APPROVED</span></motion.div>}</AnimatePresence>
      </section>

      <section className="letter-section section-shell">
        <SectionHeading eyebrow="NO SPEECH. JUST A NOTE.">A little birthday note.</SectionHeading>
        <motion.div className="letter-card" initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
          <div className="letter-top"><span>AN UNREASONABLY ELABORATE BIRTHDAY CARD</span><span>✦</span></div>
          <div className="letter-content">{c.letter.map((line,i)=><p key={i} className={i===0?'letter-salutation':i===5?'letter-signoff':''}>{line}</p>)}</div>
          <div className="letter-bottom"><span>WITH A LITTLE MISCHIEF</span><span>✧</span></div>
        </motion.div>
      </section>

      <footer className="final-section section-shell">
        <div className="final-moon"/>
        <span className="eyebrow">END OF TRANSMISSION</span>
        <h2>{c.ending[0]}</h2>
        <p>{c.ending[1]}</p><p className="final-emphasis">{c.ending[2]}</p>
        <div className="final-divider">✦ ✧ ✦</div>
        <h3>{c.ending[3]}</h3>
        <p className="final-joke">{c.ending[4]}</p>
        <span className="footer-signature">A LITTLE MIDNIGHT MAGIC · MADE FOR JIYA</span>
      </footer>
    </div>
  </main>
}
export default App
