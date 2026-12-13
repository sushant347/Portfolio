import React, { useEffect, useRef, useState } from 'react';
import { Github, Instagram, Mail, ArrowDownRight, Download, MapPin } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import mePhoto from '../components/images/MePhotoo.webp';
import whiteWalkingVideo from '../components/images/hero_walk_white.mp4';
import blackWalkingVideo from '../components/images/hero_walk_black.mp4';
import whiteWalkingOpening from '../components/images/hero_walk_white_opening.webp';
import blackWalkingOpening from '../components/images/hero_walk_black_opening.webp';
import { contactEmailLink } from '../contactDetails';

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
    'attribute vec2 position; varying vec2 uv; void main() { gl_Position = vec4(position, 0.0, 1.0); uv = position * 0.5 + 0.5; }',
  );
  const fragmentShader = compileShader(
    gl.FRAGMENT_SHADER,
    'precision mediump float; uniform sampler2D videoFrame; varying vec2 uv; void main() { vec3 color = texture2D(videoFrame, vec2(uv.x * 0.5, uv.y)).rgb; float alpha = texture2D(videoFrame, vec2(0.5 + uv.x * 0.5, uv.y)).r; gl_FragColor = vec4(color, alpha); }',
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
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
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
    const pace = () => {
      if (Number.isFinite(video.duration))
        video.playbackRate = Math.min(16, Math.max(0.25, video.duration / 4.5));
    };
    video.addEventListener('loadedmetadata', pace);
    pace();
    video.muted = true;
    video.play()?.catch(handleFailure);

    return () => {
      active = false;
      stopFrames();
      video.removeEventListener('playing', handlePlaying);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('error', handleFailure);
      canvas.removeEventListener('webglcontextlost', handleFailure);
      video.removeEventListener('loadedmetadata', pace);
      video.pause();
      renderer.dispose();
    };
  }, [cropWalkingFrame, showPortrait]);

  return (
    <div
      className={cropWalkingFrame ? 'portrait walk-crop' : 'portrait'}
      style={cropWalkingFrame ? { '--hero-walk-scale': LIGHT_WALK_SCALE } : undefined}
    >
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
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`hero-walk-frame${hasFrame ? '' : ' invisible'}`}
          />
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

  const initialTheme = useRef(theme);
  const [still, setStill] = useState(false);
  useEffect(() => {
    if (theme !== initialTheme.current || reduceMotion) setStill(true);
  }, [theme, reduceMotion]);

  return <HeroWalk theme={theme} reduceMotion={still || reduceMotion || theme !== initialTheme.current} />;
});

const localTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kathmandu',
  hour: '2-digit',
  minute: '2-digit',
});

function NepalTime() {
  const [time, setTime] = useState(() => localTime.format(new Date()));
  useEffect(() => {
    const timer = window.setInterval(() => setTime(localTime.format(new Date())), 10000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <span className="location">
      <MapPin size={15} /> Kathmandu, Nepal <span>{time} NPT</span>
    </span>
  );
}

export default function Home() {
  const [download, setDownload] = useState('');
  const handleDownloadCV = async () => {
    setDownload('Preparing résumé…');
    try {
      const { downloadCv } = await import('../downloadCv');
      await downloadCv();
      setDownload('');
    } catch {
      setDownload('Download failed. Try again.');
    }
  };

  return (
    <section id="home" aria-labelledby="intro-name">
      <div className="wrap hero">
        <div className="intro">
          <div className="availability">
            <span /> Sushant Gautam · Kathmandu
          </div>
          <h1 id="intro-name">
            Aspiring
            <br /> AI Engineer<span>.</span>
          </h1>
          <p className="role">Applied machine learning and full-stack development.</p>
          <p className="intro-copy">
            I turn complex data into tools people can use. I build and evaluate machine learning models,
            connect them to Python APIs, and design React interfaces that make the results easy to understand.
          </p>
          <div className="actions">
            <a href="#gallery" className="button primary">
              Explore my work <ArrowDownRight />
            </a>
            <button className="button" onClick={handleDownloadCV} type="button">
              Download résumé <Download />
            </button>
          </div>
          <p className="key-hint">Open to internships, junior roles, and freelance projects.</p>
          <span role="status">{download}</span>
        </div>
        <div className="portrait-art">
          <div className="sun" aria-hidden="true" />
          <HeroPortrait />
        </div>
      </div>
      <div className="wrap hero-foot">
        <NepalTime />
        <div className="inline-links">
          <a href="https://github.com/sushant347" aria-label="GitHub">
            <Github />
            <span>GitHub</span>
          </a>
          <a href="https://www.instagram.com/sushantgautam258/" aria-label="Instagram">
            <Instagram />
            <span>Instagram</span>
          </a>
          <a href={contactEmailLink} aria-label="Email">
            <Mail />
            <span>Email</span>
          </a>
        </div>
      </div>
    </section>
  );
}
