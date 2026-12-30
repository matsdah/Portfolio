import sceneSmallImage from '~/assets/scene-small.png';
import sceneImage from '~/assets/scene.png';
import { useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PixelIcon } from '~/components/pixel-icon';
import { Window } from '~/components/window';
import config from '~/config.json';
import { useI18n } from '~/i18n';
import { bitmapToPath } from '~/utils/bitmap';
import { pixelSize } from '~/utils/style';
import {
  brush,
  copyPicture,
  createPicture,
  eachPoint,
  erase,
  fill,
  getPixel,
  line,
  overlay,
  patternRows,
  patterns,
  pencil,
  plant,
  render,
  shape,
  spray,
} from './paint-engine';
import styles from './paint.module.css';

const tools = [
  'hand',
  'plant',
  'pencil',
  'brush',
  'spray',
  'fill',
  'line',
  'eraser',
  'rect',
  'rectFill',
  'oval',
  'ovalFill',
];
const sizes = [1, 2, 4, 8];
const shapeTools = ['line', 'rect', 'rectFill', 'oval', 'ovalFill'];
const DISSOLVE_DURATION = 900;
const UNDO_LIMIT = 30;

export const Paint = ({ id }) => {
  const [tool, setTool] = useState('plant');
  const [pattern, setPattern] = useState('grey');
  const [size, setSize] = useState(2);
  const [canUndo, setCanUndo] = useState(false);
  const { t } = useI18n();
  const { paint } = t.home;
  const reduceMotion = useReducedMotion();
  const frameRef = useRef();
  const canvasRef = useRef();
  const picture = useRef();
  const scenes = useRef();
  const history = useRef([]);
  const stroke = useRef();
  const renderFrame = useRef();
  const dissolveFrame = useRef();

  const draw = useCallback(() => {
    cancelAnimationFrame(renderFrame.current);
    cancelAnimationFrame(dissolveFrame.current);
    renderFrame.current = requestAnimationFrame(() => {
      render(canvasRef.current.getContext('2d'), picture.current);
    });
  }, []);

  /**
   * Blank page with the opening scene in its bottom right corner
   */
  const createOpening = useCallback((width, height) => {
    const { large, small } = scenes.current;
    const opening = createPicture(width, height);
    overlay(opening, width < 540 || height < 220 ? small : large);
    return opening;
  }, []);

  // Match the picture to the window, keeping anything that's been drawn
  const resize = useCallback(() => {
    const { width: frameWidth, height: frameHeight } =
      frameRef.current.getBoundingClientRect();
    if (!frameWidth || !scenes.current) return false;

    const pixel = pixelSize(frameWidth > 1900 ? 3 : 2);
    const width = Math.ceil(frameWidth / pixel);
    const height = Math.ceil(frameHeight / pixel);
    const canvas = canvasRef.current;
    canvas.style.width = `${width * pixel}px`;
    canvas.style.height = `${height * pixel}px`;
    if (canvas.width === width && canvas.height === height && picture.current) {
      return false;
    }

    const next = createOpening(width, height);
    if (history.current.length) overlay(next, picture.current);
    picture.current = next;
    canvas.width = width;
    canvas.height = height;
    return true;
  }, [createOpening]);

  // Load the opening scene and dissolve it in
  useEffect(() => {
    let cancelled = false;
    let observer;

    const start = async () => {
      const [large, small] = await Promise.all([
        loadPicture(sceneImage),
        loadPicture(sceneSmallImage),
      ]);
      if (cancelled) return;

      scenes.current = { large, small };
      resize();
      canvasRef.current.dataset.ready = 'true';

      if (reduceMotion) {
        draw();
      } else {
        const context = canvasRef.current.getContext('2d');
        const startTime = performance.now();
        const step = now => {
          const progress = Math.min((now - startTime) / DISSOLVE_DURATION, 1);
          if (picture.current) render(context, picture.current, progress);
          if (progress < 1) dissolveFrame.current = requestAnimationFrame(step);
        };
        dissolveFrame.current = requestAnimationFrame(step);
      }

      observer = new ResizeObserver(() => {
        if (resize()) draw();
      });
      observer.observe(frameRef.current);
    };

    start();

    return () => {
      cancelled = true;
      observer?.disconnect();
      cancelAnimationFrame(renderFrame.current);
      cancelAnimationFrame(dissolveFrame.current);
    };
  }, [draw, reduceMotion, resize]);

  // Drawing would get in the way of scrolling on touch screens, so it's opt in there
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) setTool('hand');
  }, []);

  const remember = () => {
    history.current.push(copyPicture(picture.current));
    if (history.current.length > UNDO_LIMIT) history.current.shift();
    setCanUndo(true);
  };

  const getPoint = event => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: Math.floor(((event.clientX - rect.left) / rect.width) * canvas.width),
      y: Math.floor(((event.clientY - rect.top) / rect.height) * canvas.height),
    };
  };

  const applyStroke = (from, to) => {
    const target = picture.current;
    const options = { size, pattern };

    switch (tool) {
      case 'pencil':
        pencil(target, from, to, stroke.current.value);
        break;
      case 'brush':
        brush(target, from, to, options);
        break;
      case 'eraser':
        erase(target, from, to, options);
        break;
      case 'spray':
        spray(target, to, options);
        break;
      case 'plant':
        // Space the plants out along the path
        eachPoint(from, to, (x, y) => {
          const { x: lastX, y: lastY } = stroke.current.plant || { x: -99, y: -99 };
          if (Math.hypot(x - lastX, y - lastY) < 6 + size) return;
          stroke.current.plant = { x, y };
          plant(target, { x, y }, options);
        });
        break;
      default:
        // Shapes are redrawn from the untouched picture on every move
        target.ink.set(history.current.at(-1).ink);
        if (tool === 'line') {
          line(target, stroke.current.start, to, options);
        } else {
          shape(target, stroke.current.start, to, {
            ...options,
            oval: tool.startsWith('oval'),
            filled: tool.endsWith('Fill'),
          });
        }
    }

    draw();
  };

  const handlePointerDown = event => {
    if (event.button !== 0 || !picture.current) return;

    if (tool === 'hand') {
      // Touch screens already scroll by dragging
      if (event.pointerType === 'touch') return;
      event.currentTarget.setPointerCapture(event.pointerId);
      stroke.current = { scrollFrom: event.clientY };
      return;
    }

    const point = getPoint(event);
    remember();

    if (tool === 'fill') {
      fill(picture.current, point, { pattern });
      draw();
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    stroke.current = {
      start: point,
      last: point,
      // The pencil erases when it starts on black
      value: getPixel(picture.current, point.x, point.y) ? 0 : 1,
    };
    applyStroke(point, point);
  };

  const handlePointerMove = event => {
    if (!stroke.current) return;

    if (tool === 'hand') {
      window.scrollBy({
        top: stroke.current.scrollFrom - event.clientY,
        behavior: 'instant',
      });
      stroke.current.scrollFrom = event.clientY;
      return;
    }

    const coalesced = shapeTools.includes(tool)
      ? []
      : event.nativeEvent.getCoalescedEvents?.() || [];

    for (const moveEvent of coalesced.length ? coalesced : [event]) {
      const point = getPoint(moveEvent);
      applyStroke(stroke.current.last, point);
      stroke.current.last = point;
    }
  };

  const handlePointerEnd = () => {
    stroke.current = null;
  };

  const handleUndo = () => {
    const previous = history.current.pop();
    if (!previous) return;
    overlay(picture.current, previous);
    setCanUndo(history.current.length > 0);
    draw();
  };

  const handleReset = () => {
    if (!picture.current) return;
    remember();
    picture.current = createOpening(picture.current.width, picture.current.height);
    draw();
  };

  const handleSave = () => {
    if (!picture.current) return;
    const { width, height } = picture.current;
    const source = document.createElement('canvas');
    source.width = width;
    source.height = height;
    render(source.getContext('2d'), picture.current);

    // Double the size so it stays sharp in image viewers
    const output = document.createElement('canvas');
    output.width = width * 2;
    output.height = height * 2;
    const context = output.getContext('2d');
    context.imageSmoothingEnabled = false;
    context.drawImage(source, 0, 0, output.width, output.height);
    output.toBlob(blob => {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${paint.fileName}.png`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    });
  };

  return (
    <Window
      id={id}
      title={paint.title}
      className={styles.window}
      bodyClassName={styles.body}
    >
      <div className={styles.frame} ref={frameRef}>
        <canvas
          role="img"
          aria-label={paint.canvas}
          className={styles.canvas}
          data-tool={tool}
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
        />
        <div className={styles.intro}>
          <h1 className={styles.name}>{config.name}</h1>
          <p className={styles.tagline}>{t.home.tagline}</p>
        </div>
      </div>
      <fieldset className={styles.tools}>
        <legend className={styles.legend}>{paint.tools}</legend>
        {tools.map(key => (
          <label key={key} className={styles.tool} title={paint.toolNames[key]}>
            <input
              type="radio"
              className={styles.radio}
              name="tool"
              value={key}
              aria-label={paint.toolNames[key]}
              checked={tool === key}
              onChange={() => setTool(key)}
            />
            <PixelIcon icon={key} />
          </label>
        ))}
      </fieldset>
      <fieldset className={styles.sizes}>
        <legend className={styles.legend}>{paint.sizes}</legend>
        {sizes.map((value, index) => (
          <label key={value} className={styles.size}>
            <input
              type="radio"
              className={styles.radio}
              name="size"
              value={value}
              aria-label={paint.sizeNames[index]}
              checked={size === value}
              onChange={() => setSize(value)}
            />
            <span className={styles.sizeLine} style={{ height: value * 2 }} />
          </label>
        ))}
      </fieldset>
      <fieldset className={styles.patterns}>
        <legend className={styles.legend}>{paint.patterns}</legend>
        {Object.keys(patterns).map(key => (
          <label key={key} className={styles.pattern} title={paint.patternNames[key]}>
            <input
              type="radio"
              className={styles.radio}
              name="pattern"
              value={key}
              aria-label={paint.patternNames[key]}
              checked={pattern === key}
              onChange={() => setPattern(key)}
            />
            <Swatch pattern={key} />
          </label>
        ))}
      </fieldset>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.action}
          onClick={handleUndo}
          disabled={!canUndo}
        >
          {paint.undo}
        </button>
        <button type="button" className={styles.action} onClick={handleReset}>
          {paint.reset}
        </button>
        <button type="button" className={styles.action} onClick={handleSave}>
          {paint.save}
        </button>
      </div>
    </Window>
  );
};

const Swatch = ({ pattern }) => {
  const id = `pattern-${pattern}`;
  const path = useMemo(() => bitmapToPath(patternRows(pattern)), [pattern]);

  return (
    <svg aria-hidden className={styles.swatch} shapeRendering="crispEdges">
      <pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse">
        <path d={path} fill="currentColor" />
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
};

/**
 * Read a black and white image into a picture
 */
async function loadPicture(src) {
  const image = new Image();
  image.src = src;
  await image.decode();

  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const context = canvas.getContext('2d');
  context.drawImage(image, 0, 0);

  const picture = createPicture(canvas.width, canvas.height);
  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < picture.ink.length; i++) picture.ink[i] = data[i * 4] < 128 ? 1 : 0;
  return picture;
}
