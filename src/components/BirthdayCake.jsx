import React from 'react'
import { motion } from 'framer-motion'

export default function BirthdayCake({ blown, onBlow }) {
  return <button className={`cake-button ${blown ? 'is-blown' : ''}`} onClick={onBlow} aria-label="Blow out the birthday candles">
    <div className="cake-scene">
      <div className="candles">
        {[0,1,2].map(n => <div className="candle" key={n}><span className="flame" /><span className="wick" /></div>)}
      </div>
      <div className="cake-top" /><div className="cake-layer layer-one" /><div className="cake-layer layer-two" />
      <div className="cake-plate" />
    </div>
    <span className="cake-hint">{blown ? 'The wish is officially in motion ✨' : 'Tap the cake to blow out the candles'}</span>
  </button>
}
