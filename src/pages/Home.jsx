import React, { useEffect, useRef, useState } from 'react';
import { Github, Instagram, Mail, Phone, ExternalLink, Download } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import mePhoto from '../components/images/MePhotoo.webp';
import whiteWalkingVideo from '../components/images/hero_walk_white.mp4';
import blackWalkingVideo from '../components/images/hero_walk_black.mp4';
import whiteWalkingOpening from '../components/images/hero_walk_white_opening.webp';
import blackWalkingOpening from '../components/images/hero_walk_black_opening.webp';

const roles = [
  'Full Stack Developer',
  'AI Engineer',
  'Machine Learning Builder',
  'Computer Engineer',
];

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const LIGHT_WALK_SCALE = 1.28;

const getLightWalkScale = (progress) => {
  const settle = Math.max(0, Math.min(1, (progress - 0.4) / 0.45));
  const eased = settle * settle * (3 - 2 * settle);
  return 1 + (LIGHT_WALK_SCALE - 1) * (1 - eased);
};

const getPrefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia(REDUCED_MOTION_QUERY).matches;

const createStackedAlphaRenderer = (canvas) => {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: false,
    preserveDrawingBuffer: true,
    powerPreference: 'low-power',
  });
  if (!gl) throw new Error('WebGL is unavailable');

  const compileShader = (type, source) => {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('Unable to create hero video shader');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(message || 'Unable to compile hero video shader');
    }
    return shader;
  };

  const vertexShader = compileShader(
    gl.VERTEX_SHADER,
    'attribute vec2 position; varying vec2 uv; void main() { gl_Position = vec4(position, 0.0, 1.0); uv = position * 0.5 + 0.5; }'
  );
  const fragmentShader = compileShader(
    gl.FRAGMENT_SHADER,
    'precision mediump float; uniform sampler2D videoFrame; varying vec2 uv; void main() { vec3 color = texture2D(videoFrame, vec2(uv.x * 0.5, uv.y)).rgb; float alpha = texture2D(videoFrame, vec2(0.5 + uv.x * 0.5, uv.y)).r; gl_FragColor = vec4(color, alpha); }'
  );
  const program = gl.createProgram();
  if (!program) throw new Error('Unable to create hero video program');
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(message || 'Unable to link hero video program');
  }

  const position = gl.getAttribLocation(program, 'position');
  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  if (position < 0 || !buffer || !texture) {
    gl.deleteProgram(program);
    throw new Error('Unable to initialize hero video renderer');
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.uniform1i(gl.getUniformLocation(program, 'videoFrame'), 0);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

  return {
    draw(video) {
      const width = Math.floor(video.videoWidth / 2);
      const height = video.videoHeight;
      if (!width || !height || video.readyState < 2) return false;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return true;
    },
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
};

const HeroWalk = ({ theme, reduceMotion }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [hasFrame, setHasFrame] = useState(false);
  const [failed, setFailed] = useState(false);
  const isDark = theme === 'dark';
  const showPortrait = reduceMotion || failed;
  const cropWalkingFrame = !isDark && !showPortrait;

  useEffect(() => {
    if (showPortrait) return undefined;
    const video = videoRef.current;
    const canvas = canvasRef.current;

    let renderer;
    try {
      renderer = createStackedAlphaRenderer(canvas);
    } catch {
      setFailed(true);
      return undefined;
    }

    let active = true;
    let frameId;
    let lastFrameTime;
    const hasVideoFrameCallback = typeof video.requestVideoFrameCallback === 'function';
    const requestFrame = hasVideoFrameCallback
      ? video.requestVideoFrameCallback.bind(video)
      : window.requestAnimationFrame.bind(window);
    const cancelFrame = hasVideoFrameCallback
      ? video.cancelVideoFrameCallback.bind(video)
      : window.cancelAnimationFrame.bind(window);

    const paintFrame = () => {
      if (video.currentTime === lastFrameTime || !renderer.draw(video)) return;
      if (cropWalkingFrame && Number.isFinite(video.duration)) {
        const scale = getLightWalkScale(video.currentTime / video.duration);
        canvas.style.setProperty('--hero-walk-scale', scale.toFixed(4));
      }
      if (lastFrameTime === undefined) setHasFrame(true);
      lastFrameTime = video.currentTime;
    };
    const stopFrames = () => {
      if (frameId !== undefined) cancelFrame(frameId);
      frameId = undefined;
    };
    const drawNextFrame = () => {
      paintFrame();
      frameId = requestFrame(drawNextFrame);
    };
    const handlePlaying = () => {
      paintFrame();
      if (frameId === undefined) frameId = requestFrame(drawNextFrame);
    };
    const handleEnded = () => {
      stopFrames();
      paintFrame();
    };
    const handleFailure = () => {
      if (active) setFailed(true);
    };

    video.addEventListener('playing', handlePlaying);
    video.addEventListener('ended', handleEnded);
    video.addEventListener('error', handleFailure);
    canvas.addEventListener('webglcontextlost', handleFailure);
    video.muted = true;
    video.play()?.catch(handleFailure);

    return () => {
      active = false;
      stopFrames();
      video.removeEventListener('playing', handlePlaying);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('error', handleFailure);
      canvas.removeEventListener('webglcontextlost', handleFailure);
      video.pause();
      renderer.dispose();
    };
  }, [cropWalkingFrame, showPortrait]);

  return (
    <div
      className={`relative max-w-full lg:h-full${cropWalkingFrame ? ' hero-walk-crop' : ''}`}
      style={cropWalkingFrame ? { '--hero-walk-scale': LIGHT_WALK_SCALE } : undefined}
    >
      <div aria-hidden="true" className="aspect-[908/1349] w-[210px] max-w-full sm:w-[300px] lg:h-[98%] lg:w-auto" />
      <img
        src={showPortrait ? mePhoto : isDark ? blackWalkingOpening : whiteWalkingOpening}
        alt="Sushant Gautam"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className={`hero-walk-frame select-none${showPortrait ? ' hero-walk-portrait' : ''}${hasFrame && !showPortrait ? ' opacity-0' : ''}`}
        draggable={false}
      />
      {!showPortrait && (
        <>
          <canvas ref={canvasRef} aria-hidden="true" className={`hero-walk-frame${hasFrame ? '' : ' invisible'}`} />
          <video
            ref={videoRef}
            src={isDark ? blackWalkingVideo : whiteWalkingVideo}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            aria-hidden="true"
            className="pointer-events-none absolute h-px w-px opacity-0"
          />
        </>
      )}
      <style>{`
        .hero-walk-frame {
          position: absolute;
          bottom: 0;
          left: 50%;
          width: auto;
          max-width: none;
          height: 100%;
          transform: translateX(-50%);
          pointer-events: none;
        }
        .hero-walk-crop {
          --hero-walk-bottom-inset: 0px;
          clip-path: inset(0 -100vw var(--hero-walk-bottom-inset));
        }
        .hero-walk-crop .hero-walk-frame {
          bottom: var(--hero-walk-bottom-inset);
          height: calc(100% - var(--hero-walk-bottom-inset));
          max-width: calc(100% + 3rem);
          object-fit: contain;
          object-position: center bottom;
          transform: translateX(-50%) scale(var(--hero-walk-scale));
          transform-origin: top center;
        }
        @media (min-width: 1024px) {
          .hero-walk-crop {
            --hero-walk-bottom-inset: 5rem;
          }
        }
        .hero-walk-portrait {
          max-width: 100%;
          height: 98%;
          object-fit: contain;
          object-position: bottom;
        }
      `}</style>
    </div>
  );
};

const HeroPortrait = React.memo(function HeroPortrait() {
  const { theme } = useTheme();
  const [reduceMotion, setReduceMotion] = useState(getPrefersReducedMotion);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia(REDUCED_MOTION_QUERY);
    const onChange = (event) => setReduceMotion(event.matches);
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', onChange);
      else mq.removeListener(onChange);
    };
  }, []);

  return <HeroWalk key={`${theme}-${reduceMotion}`} theme={theme} reduceMotion={reduceMotion} />;
});

const Home = () => {
  const [currentRole, setCurrentRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];
      setCurrentRole(
        isDeleting
          ? fullText.substring(0, currentRole.length - 1)
          : fullText.substring(0, currentRole.length + 1)
      );
      setTypingSpeed(isDeleting ? 50 : 150);
      if (!isDeleting && currentRole === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentRole === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };
    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentRole, isDeleting, loopNum, typingSpeed]);

  const socialLinks = [
    { icon: Github,    url: 'https://github.com/sushant347',                    label: 'GitHub'    },
    { icon: Instagram, url: 'https://www.instagram.com/sushantgautam258/',      label: 'Instagram' },
    { icon: Mail,      url: 'mailto:sushantgautam98677@gmail.com',              label: 'Email'     },
    { icon: Phone,     url: 'tel:+9779869465432',                               label: 'Phone'     },
  ];

  const handleNavClick = (e, path) => {
    e.preventDefault();
    const el = document.getElementById(path.substring(1));
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleDownloadCV = async () => {
    const { downloadCv } = await import('../downloadCv');
    downloadCv();
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden lg:h-screen section-shell"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* ── MAIN CONTAINER ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 lg:h-full">
        <div className="flex flex-col lg:flex-row lg:h-full">

          {/* ══ RIGHT: PHOTO — order-1 on mobile so it appears at top ══ */}
          <div
            className="order-1 lg:order-2 w-full lg:w-[44%] flex items-end justify-center lg:justify-end pt-10 lg:pt-0 lg:h-full relative"
          >
            <HeroPortrait />
          </div>

          {/* ══ LEFT: TEXT — order-2 on mobile so it appears below photo ══ */}
          <div className="order-2 lg:order-1 w-full lg:w-[56%] flex flex-col justify-center items-center lg:items-start text-center lg:text-left pt-3 pb-12 lg:py-0 gap-5 lg:gap-6">

            {/* Badge */}
            <div
              data-aos="fade-down"
              data-aos-delay="100"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase"
              style={{
                background: 'rgba(34, 197, 94, 0.12)',
                color: '#16a34a',
                border: '1px solid rgba(34, 197, 94, 0.28)',
              }}
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#22c55e' }} />
              Available for Work
            </div>

            {/* Name */}
            <div data-aos="fade-right" data-aos-delay="150">
              <h1
                className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05]"
                style={{ color: 'var(--text-primary)' }}
              >
                Sushant <span style={{ color: 'var(--accent-color)' }}>Gautam</span>
              </h1>
            </div>

            {/* Typing Role */}
            <div
              data-aos="fade-left"
              data-aos-delay="250"
              className="flex items-center justify-center lg:justify-start gap-2 text-lg sm:text-xl md:text-2xl"
            >
              <span style={{ color: 'var(--text-secondary)' }}>I&apos;m a</span>
              <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                {currentRole}
                <span
                  className="animate-blink ml-0.5 inline-block w-[3px] h-6 align-middle"
                  style={{ background: 'var(--accent-color)' }}
                />
              </span>
            </div>

            {/* Description */}
            <p
              data-aos="fade-left"
              data-aos-delay="350"
              className="text-sm sm:text-base md:text-[1.05rem] leading-[1.9] max-w-xl mx-auto lg:mx-0"
              style={{ color: 'var(--text-secondary)', textAlign: 'justify' }}
            >
              I build user-focused web applications with React, Django, and practical AI integration.
              I enjoy turning ideas into reliable, maintainable, and polished digital products.
            </p>
            <p
              data-aos="fade-left"
              data-aos-delay="400"
              className="text-sm sm:text-base md:text-[1.02rem] leading-[1.9] max-w-xl mx-auto lg:mx-0"
              style={{ color: 'var(--text-secondary)', textAlign: 'justify' }}
            >
              Based in Nepal, I focus on full stack web apps, AI-powered products, and project work that combines strong engineering with practical machine learning.
            </p>

            {/* Buttons */}
            <div
              data-aos="fade-up"
              data-aos-delay="500"
              className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-center lg:justify-start"
            >
              <button
                onClick={(e) => handleNavClick(e, '#contact')}
                className="flex items-center justify-center gap-2 px-7 py-3 sm:px-8 sm:py-3.5 rounded-full font-bold text-white transition-all duration-300 hover:scale-105 hover:brightness-110 active:scale-95 w-full sm:w-auto"
                style={{ background: 'var(--accent-color)', boxShadow: '0 12px 26px -18px var(--shadow-color)' }}
              >
                Contact Me <ExternalLink size={16} />
              </button>
              <button
                type="button"
                onClick={handleDownloadCV}
                className="flex items-center justify-center gap-2 px-7 py-3 sm:px-8 sm:py-3.5 rounded-full font-bold transition-all duration-300 hover:bg-[var(--bg-secondary)] hover:scale-105 active:scale-95 w-full sm:w-auto"
                style={{ border: '2px solid var(--border-color)', color: 'var(--text-primary)' }}
              >
                Download CV <Download size={16} />
              </button>
            </div>

            {/* Social Links */}
            <div
              data-aos="fade-up"
              data-aos-delay="600"
              className="flex items-center gap-4 justify-center lg:justify-start"
            >
              {socialLinks.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.url}
                    target={s.url.startsWith('http') ? '_blank' : undefined}
                    rel={s.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={s.label}
                    className="social-icon-btn w-10 h-10 flex items-center justify-center rounded-full duration-300 hover:-translate-y-1"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>

          </div>

        </div>
      </div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .animate-blink { animation: blink 1s step-end infinite; }
        .hero-photo { filter: none; }
      `}</style>
    </section>
  );
};

export default Home;
