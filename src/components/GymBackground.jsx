import { FaDumbbell } from 'react-icons/fa';

const dumbbells = [
  { size: 64,  top: '8%',  left: '5%',  rotate: -20, delay: 0   },
  { size: 100, top: '15%', left: '80%', rotate: 30,  delay: 1   },
  { size: 48,  top: '55%', left: '3%',  rotate: 10,  delay: 2   },
  { size: 88,  top: '70%', left: '88%', rotate: -35, delay: 0.5 },
  { size: 56,  top: '40%', left: '92%', rotate: 15,  delay: 3   },
  { size: 72,  top: '85%', left: '20%', rotate: -10, delay: 1.5 },
  { size: 40,  top: '30%', left: '12%', rotate: 40,  delay: 4   },
  { size: 60,  top: '90%', left: '70%', rotate: -25, delay: 2.5 },
];

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: Math.random() * 3 + 1,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  duration: `${Math.random() * 8 + 6}s`,
  delay: `${Math.random() * 5}s`,
}));

export default function GymBackground({ children }) {
  return (
    <div className="gym-bg-root">

      {/* Animated gradient base */}
      <div className="gym-gradient-base" />

      {/* Grid */}
      <div className="gym-grid" />

      {/* Sweeping light beam 1 */}
      <div className="gym-beam gym-beam-1" />
      {/* Sweeping light beam 2 */}
      <div className="gym-beam gym-beam-2" />

      {/* Pulsing glow orbs */}
      <div className="gym-orb gym-orb-1" />
      <div className="gym-orb gym-orb-2" />
      <div className="gym-orb gym-orb-3" />

      {/* Floating particles */}
      {particles.map(p => (
        <div
          key={p.id}
          className="gym-particle"
          style={{
            width: p.size,
            height: p.size,
            top: p.top,
            left: p.left,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}

      {/* Floating dumbbells */}
      {dumbbells.map((d, i) => (
        <FaDumbbell
          key={i}
          className="gym-dumbbell"
          style={{
            fontSize: d.size,
            top: d.top,
            left: d.left,
            transform: `rotate(${d.rotate}deg)`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}

      {/* Vignette */}
      <div className="gym-vignette" />

      {/* Content */}
      <div className="gym-content">
        {children}
      </div>

      <style>{`
        .gym-bg-root {
          position: relative;
          min-height: 100vh;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4rem 1rem;
          background: #09090b;
        }

        /* Animated dark gradient that shifts hue slowly */
        .gym-gradient-base {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #0a0a0a 0%, #1a0a00 40%, #0d0d0d 70%, #1a0500 100%);
          background-size: 400% 400%;
          animation: gradientShift 12s ease infinite;
        }
        @keyframes gradientShift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        /* Grid */
        .gym-grid {
          position: absolute;
          inset: 0;
          opacity: 0.04;
          background-image:
            linear-gradient(#f97316 1px, transparent 1px),
            linear-gradient(90deg, #f97316 1px, transparent 1px);
          background-size: 60px 60px;
        }

        /* Light beams */
        .gym-beam {
          position: absolute;
          width: 300px;
          height: 200%;
          background: linear-gradient(180deg, rgba(249,115,22,0.12) 0%, transparent 70%);
          filter: blur(40px);
          top: -50%;
          transform-origin: top center;
          pointer-events: none;
        }
        .gym-beam-1 {
          left: 20%;
          animation: sweepBeam1 10s ease-in-out infinite;
        }
        .gym-beam-2 {
          left: 60%;
          animation: sweepBeam2 13s ease-in-out infinite;
          opacity: 0.6;
        }
        @keyframes sweepBeam1 {
          0%, 100% { transform: rotate(-15deg); opacity: 0.6; }
          50%       { transform: rotate(15deg);  opacity: 1;   }
        }
        @keyframes sweepBeam2 {
          0%, 100% { transform: rotate(20deg);  opacity: 0.4; }
          50%       { transform: rotate(-10deg); opacity: 0.8; }
        }

        /* Glow orbs */
        .gym-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(80px);
        }
        .gym-orb-1 {
          width: 500px; height: 500px;
          top: -10%; left: 10%;
          background: rgba(249,115,22,0.12);
          animation: pulseOrb 6s ease-in-out infinite;
        }
        .gym-orb-2 {
          width: 400px; height: 400px;
          bottom: -10%; right: 10%;
          background: rgba(234,88,12,0.10);
          animation: pulseOrb 8s ease-in-out 2s infinite;
        }
        .gym-orb-3 {
          width: 300px; height: 300px;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          background: rgba(249,115,22,0.06);
          animation: pulseOrb 5s ease-in-out 1s infinite;
        }
        @keyframes pulseOrb {
          0%, 100% { transform: scale(1);    opacity: 0.7; }
          50%       { transform: scale(1.2);  opacity: 1;   }
        }

        /* Particles */
        .gym-particle {
          position: absolute;
          border-radius: 50%;
          background: rgba(249,115,22,0.6);
          pointer-events: none;
          animation: floatParticle linear infinite;
        }
        @keyframes floatParticle {
          0%   { transform: translateY(0)   rotate(0deg);   opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translateY(-80px) rotate(360deg); opacity: 0; }
        }

        /* Dumbbells */
        .gym-dumbbell {
          position: absolute;
          color: #f97316;
          opacity: 0.06;
          pointer-events: none;
          user-select: none;
          animation: floatDumbbell 9s ease-in-out infinite;
        }
        @keyframes floatDumbbell {
          0%, 100% { transform: translateY(0px);   }
          50%       { transform: translateY(-16px); }
        }

        /* Vignette */
        .gym-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.75) 100%);
          pointer-events: none;
        }

        /* Content */
        .gym-content {
          position: relative;
          z-index: 10;
          width: 100%;
          display: flex;
          justify-content: center;
        }
      `}</style>
    </div>
  );
}
