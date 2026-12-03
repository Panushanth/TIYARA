
import React, { useRef, useState, useEffect } from 'react';

import {
  Power,
  ArrowRight,
  Volume2,
  VolumeX
} from 'lucide-react';

import './EngineLoader.css';

const assets = `${import.meta.env.BASE_URL}assets/`;

export default function EngineLoader({ onComplete }) {

  const [phase, setPhase] = useState('idle');
  const [muted, setMuted] = useState(false);
  const [fallback, setFallback] = useState(false);

  const video = useRef(null);
  const audio = useRef(null);

  const timer = useRef(null);
  const exit = useRef(null);
  const light = useRef(null);

  const locked = useRef(false);
  const done = useRef(false);

  function finish() {
    if (done.current) return;

    done.current = true;

    clearTimeout(timer.current);
    clearTimeout(light.current);

    audio.current?.pause();
    video.current?.pause();

    setPhase('exit');

    exit.current = setTimeout(onComplete, 600);
  }

  function start() {
    if (locked.current || done.current) return;

    locked.current = true;
    setPhase('running');

    video.current?.play().catch(() => {});
    audio.current?.play().catch(() => {});

    light.current = setTimeout(() => {
      setFallback(true);
    }, 1750);

    timer.current = setTimeout(finish, 5300);
  }

  useEffect(() => {
    return () => {
      [timer, exit, light].forEach(ref => {
        clearTimeout(ref.current);
      });
    };
  }, []);

  return (
    <section
      className={`ti-ignition ti-${phase}`}
      aria-label="Showroom introduction"
    >

      <audio
        ref={audio}
        src={`${assets}audio/engine-start.mp3`}
        muted={muted}
        preload="auto"
      />

      {/* TOP BRAND */}

      <div className="ti-top">

        <a
          className="ti-brand"
          href="#/"
          onClick={finish}
        >
          TIYARA <em>MOTORS</em>

          <small>THE ART OF DRIVING</small>
        </a>

        <button
          type="button"
          className="ti-skip"
          onClick={finish}
        >
          Skip intro
          <ArrowRight size={18} />
        </button>

      </div>

      {/* MAIN SHOWROOM */}

      <div className="ti-layout">

        {/* DEFENDER IMAGE & VIDEO */}

        <div className="ti-car">

          <img
            src={`${assets}images/loader/defender-${fallback ? 'on' : 'off'}.webp`}
            alt="Red Land Rover Defender"
            fetchPriority="high"
          />

          <video
            ref={video}
            src={`${assets}videos/defender-ignition.mp4`}
            muted
            playsInline
            preload="auto"
            onEnded={finish}
            onPlaying={e => {
              e.currentTarget.style.opacity = 1;
            }}
            onError={e => {
              e.currentTarget.style.opacity = 0;
            }}
          />

          <div className="ti-car-label">
            <span>01 / SHOWROOM EXPERIENCE</span>
            <strong>DEFENDER</strong>
          </div>

        </div>

        {/* ENGINE CONTROL */}

        <div className="ti-control">

          <div className="ti-kicker">
            <span />

            {phase === 'idle'
              ? 'READY TO IGNITE'
              : 'IGNITION ACTIVE'}

            <span />
          </div>

          <h1>
            Your Journey
            <em>Starts Here.</em>
          </h1>

          <p>
            Experience the drive before the journey begins.
          </p>

          <div className="ti-engine-wrap">

            <button
              type="button"
              className="ti-start"
              onClick={start}
              disabled={phase !== 'idle'}
              aria-label="Start engine and enter showroom"
            >

              <Power size={38} />

              <small>ENGINE</small>

              <strong>
                {phase === 'idle' ? 'START' : 'ON'}
              </strong>

            </button>

          </div>

          <div className="ti-hint" aria-live="polite">

            <span />

            {phase === 'idle'
              ? 'PRESS TO ENTER SHOWROOM'
              : 'WELCOME TO TIYARA MOTORS'}

            <span />

          </div>

          <div className="ti-progress">
            <i />
          </div>

        </div>

      </div>

      {/* BOTTOM */}

      <div className="ti-bottom">

        <span>
          TIYARA MOTORS (PVT) LTD · SRI LANKA
        </span>

        <button
          type="button"
          aria-label={
            muted
              ? 'Unmute engine sound'
              : 'Mute engine sound'
          }
          onClick={() => setMuted(v => !v)}
        >
          {muted
            ? <VolumeX size={19} />
            : <Volume2 size={19} />}
        </button>

      </div>

    </section>
  );
}
