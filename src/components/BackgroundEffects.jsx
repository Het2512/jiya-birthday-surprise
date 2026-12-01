import React from 'react'
import { motion } from 'framer-motion'

export default function BackgroundEffects() {
  return <div className="ambient" aria-hidden="true">
    <div className="moon-halo"><div className="moon" /></div>
    <div className="nebula nebula-one" /><div className="nebula nebula-two" />
    {Array.from({length: 34}, (_, i) => (
      <motion.i key={i} className="star"
        style={{left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`}}
        animate={{opacity: [.18, .9, .25], scale: [.7, 1.25, .7]}}
        transition={{duration: 2.4 + (i % 5) * .7, repeat: Infinity, delay: (i % 9) * .3}}
      />
    ))}
  </div>
}
