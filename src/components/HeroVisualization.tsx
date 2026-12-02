import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  computePolarPoint,
  RESEARCH_PROCESS_STAGES,
  ResearchStageId,
} from '../lib/portfolioLogic';

interface HeroVisualizationProps {
  pointerOffset: { x: number; y: number };
}

const CENTER_X = 230;
const CENTER_Y = 176;
const LOOP_RADIUS = 104;
const INNER_GUIDE_RADIUS = 50;

const LOOP_STAGES = RESEARCH_PROCESS_STAGES.filter(
  (s) => s.id !== 'insight' && typeof s.angleDeg === 'number',
);
const INSIGHT_STAGE = RESEARCH_PROCESS_STAGES.find((s) => s.id === 'insight')!;

function describeClockwiseArc(
  cx: number,
  cy: number,
  radius: number,
  startDeg: number,
  endDeg: number,
): string {
  const start = computePolarPoint(cx, cy, radius, startDeg);
  const end = computePolarPoint(cx, cy, radius, endDeg);
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 0 1 ${end.x} ${end.y}`;
}

export function HeroVisualization({ pointerOffset }: HeroVisualizationProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<ResearchStageId>('question');
  const [focusedId, setFocusedId] = useState<ResearchStageId | null>(null);
  const [smooth, setSmooth] = useState({ x: 0, y: 0 });
  const targetRef = useRef(pointerOffset);
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    targetRef.current = pointerOffset;
    if (prefersReducedMotion) {
      setSmooth({ x: 0, y: 0 });
      return;
    }

    if (rafRef.current !== null) return;

    const tick = () => {
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;
      currentRef.current = {
        x: currentRef.current.x + dx * 0.14,
        y: currentRef.current.y + dy * 0.14,
      };
      setSmooth({ ...currentRef.current });

      if (Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [pointerOffset, prefersReducedMotion]);

  const activeStage =
    RESEARCH_PROCESS_STAGES.find((s) => s.id === activeId) ?? RESEARCH_PROCESS_STAGES[0];

  const guideShiftX = prefersReducedMotion ? 0 : smooth.x * 4;
  const guideShiftY = prefersReducedMotion ? 0 : smooth.y * 4;

  const nodePositions = LOOP_STAGES.map((stage) => {
    const pos = computePolarPoint(CENTER_X, CENTER_Y, LOOP_RADIUS, stage.angleDeg!);
    // Offset labels radially outward so they clear the loop circle.
    const labelPos = computePolarPoint(CENTER_X, CENTER_Y, LOOP_RADIUS + 26, stage.angleDeg!);
    const isRight = Math.cos((stage.angleDeg! * Math.PI) / 180) > 0.25;
    const isLeft = Math.cos((stage.angleDeg! * Math.PI) / 180) < -0.25;
    const textAnchor: 'start' | 'end' | 'middle' = isRight
      ? 'start'
      : isLeft
        ? 'end'
        : 'middle';
    return { stage, pos, labelPos, textAnchor };
  });

  const handleStageKeyDown = (
    e: React.KeyboardEvent,
    id: ResearchStageId,
  ) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveId(id);
      return;
    }
    const order = RESEARCH_PROCESS_STAGES.map((s) => s.id);
    const currentIdx = order.indexOf(id);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveId(order[(currentIdx + 1) % order.length]);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveId(order[(currentIdx - 1 + order.length) % order.length]);
    }
  };

  return (
    <div
      data-testid="hero-visualization"
      className="w-full max-w-[460px] select-none"
    >
      <div className="border border-[#DCDDD5] bg-[#F7F7F2]">
        <div className="flex items-center justify-between border-b border-[#DCDDD5] px-3.5 py-2">
          <span className="font-mono text-xs tracking-[0.1em] text-[#656A67] uppercase">
            RESEARCH PROCESS / ITERATION 01
          </span>
          <span className="font-mono text-xs text-[#485BFF] tabular-nums">
            {activeStage.step}
          </span>
        </div>

        <div className="p-2 sm:p-3">
          <svg
            viewBox="0 0 460 330"
            className="w-full h-auto overflow-visible"
            role="group"
            aria-label="Interactive research process loop with five iterative stages around central insight"
          >
            <defs>
              <marker
                id="iter-arrow-muted"
                viewBox="0 0 8 8"
                refX="6"
                refY="4"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto"
              >
                <path d="M 1 1.5 L 6.5 4 L 1 6.5" fill="none" stroke="#17191B" strokeOpacity="0.4" strokeWidth="1.2" />
              </marker>
              <marker
                id="iter-arrow-active"
                viewBox="0 0 8 8"
                refX="6"
                refY="4"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 1 1.5 L 6.5 4 L 1 6.5" fill="none" stroke="#485BFF" strokeWidth="1.4" />
              </marker>
            </defs>

            <g transform={`translate(${guideShiftX}, ${guideShiftY})`} pointerEvents="none">
              <line
                x1="44"
                y1={CENTER_Y}
                x2="416"
                y2={CENTER_Y}
                stroke="#DCDDD5"
                strokeWidth="0.9"
              />
              <line
                x1={CENTER_X}
                y1="28"
                x2={CENTER_X}
                y2="306"
                stroke="#DCDDD5"
                strokeWidth="0.9"
              />
              <circle
                cx={CENTER_X}
                cy={CENTER_Y}
                r={LOOP_RADIUS + 18}
                fill="none"
                stroke="#DCDDD5"
                strokeWidth="0.8"
                strokeDasharray="2 4"
              />
              <circle
                cx={CENTER_X}
                cy={CENTER_Y}
                r={INNER_GUIDE_RADIUS}
                fill="none"
                stroke="#DCDDD5"
                strokeWidth="1"
              />
            </g>

            <g pointerEvents="none">
              {nodePositions.map(({ stage, pos }) => {
                const isSpokeActive =
                  activeId === stage.id || activeId === 'insight';
                return (
                  <line
                    key={`spoke-${stage.id}`}
                    x1={CENTER_X}
                    y1={CENTER_Y}
                    x2={pos.x}
                    y2={pos.y}
                    stroke={isSpokeActive ? '#485BFF' : '#17191B'}
                    strokeOpacity={isSpokeActive ? 0.55 : 0.14}
                    strokeWidth={isSpokeActive ? 1.25 : 0.9}
                    strokeDasharray={isSpokeActive ? 'none' : '2 3'}
                    style={{ transition: 'stroke 200ms ease, stroke-opacity 200ms ease' }}
                  />
                );
              })}

              {LOOP_STAGES.map((stage, idx) => {
                const nextStage = LOOP_STAGES[(idx + 1) % LOOP_STAGES.length];
                const startAngle = stage.angleDeg! + 13;
                const endAngle = stage.angleDeg! + 72 - 13;
                const isArcActive = activeId === stage.id;
                return (
                  <path
                    key={`arc-${stage.id}-${nextStage.id}`}
                    d={describeClockwiseArc(
                      CENTER_X,
                      CENTER_Y,
                      LOOP_RADIUS,
                      startAngle,
                      endAngle,
                    )}
                    fill="none"
                    stroke={isArcActive ? '#485BFF' : '#17191B'}
                    strokeOpacity={isArcActive ? 0.92 : 0.28}
                    strokeWidth={isArcActive ? 1.5 : 1}
                    markerEnd={
                      isArcActive
                        ? 'url(#iter-arrow-active)'
                        : 'url(#iter-arrow-muted)'
                    }
                    style={{ transition: 'stroke 200ms ease, stroke-opacity 200ms ease' }}
                  />
                );
              })}
            </g>

            <g
              transform={`translate(${CENTER_X}, ${CENTER_Y})`}
              role="button"
              tabIndex={0}
              pointerEvents="all"
              aria-pressed={activeId === 'insight'}
              aria-label={`INSIGHT: ${INSIGHT_STAGE.description}`}
              onClick={() => setActiveId('insight')}
              onMouseEnter={() => setActiveId('insight')}
              onFocus={() => {
                setActiveId('insight');
                setFocusedId('insight');
              }}
              onBlur={() => setFocusedId(null)}
              onKeyDown={(e) => handleStageKeyDown(e, 'insight')}
              className="cursor-pointer"
            >
              <circle r="30" fill="#F7F7F2" fillOpacity="0" />
              {focusedId === 'insight' && (
                <circle r="31" fill="none" stroke="#485BFF" strokeWidth="2" pointerEvents="none" />
              )}
              <circle
                r="27"
                fill="#F7F7F2"
                stroke={activeId === 'insight' ? '#485BFF' : '#17191B'}
                strokeWidth={activeId === 'insight' ? 1.5 : 1}
                style={{ transition: 'stroke 180ms ease' }}
              />
              <text
                y="3.5"
                textAnchor="middle"
                fill={activeId === 'insight' ? '#485BFF' : '#17191B'}
                fontSize="9.5"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="500"
                letterSpacing="0.08em"
              >
                INSIGHT
              </text>
            </g>

            {nodePositions.map(({ stage, pos, labelPos, textAnchor }) => {
              const isActive = activeId === stage.id;
              const isFocused = focusedId === stage.id;
              const isTop = stage.id === 'question';
              const labelY = isTop ? labelPos.y + 4 : labelPos.y + 3;

              return (
                <g
                  key={stage.id}
                  role="button"
                  tabIndex={0}
                  pointerEvents="all"
                  aria-pressed={isActive}
                  aria-label={`${stage.step} ${stage.label}: ${stage.description}`}
                  onClick={() => setActiveId(stage.id)}
                  onMouseEnter={() => setActiveId(stage.id)}
                  onFocus={() => {
                    setActiveId(stage.id);
                    setFocusedId(stage.id);
                  }}
                  onBlur={() => setFocusedId(null)}
                  onKeyDown={(e) => handleStageKeyDown(e, stage.id)}
                  className="cursor-pointer"
                >
                  <circle cx={pos.x} cy={pos.y} r="24" fill="#F7F7F2" fillOpacity="0" />

                  {isFocused && (
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="13"
                      fill="none"
                      stroke="#485BFF"
                      strokeWidth="2"
                      pointerEvents="none"
                    />
                  )}

                  {isActive && (
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="11"
                      fill="none"
                      stroke="#485BFF"
                      strokeOpacity="0.35"
                      strokeWidth="1"
                    />
                  )}

                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={isActive ? 5.2 : 4}
                    fill={isActive ? '#485BFF' : '#F7F7F2'}
                    stroke={isActive ? '#485BFF' : '#17191B'}
                    strokeWidth="1.4"
                    style={{ transition: 'fill 180ms ease, stroke 180ms ease' }}
                  />

                  <text
                    x={labelPos.x}
                    y={labelY}
                    textAnchor={textAnchor}
                    fill={isActive ? '#485BFF' : '#17191B'}
                    fontSize="10.5"
                    fontFamily="IBM Plex Mono, monospace"
                    fontWeight={isActive ? '500' : '400'}
                    letterSpacing="0.06em"
                    style={{ transition: 'fill 180ms ease' }}
                  >
                    {stage.step} {stage.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div
          aria-live="polite"
          className="border-t border-[#DCDDD5] px-3.5 py-2.5 min-h-[58px] flex flex-col justify-center"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium tracking-[0.08em] text-[#485BFF]">
              {activeStage.step} / {activeStage.label}
            </span>
            <span className="font-mono text-xs text-[#656A67]">
              {activeId === 'insight' ? 'CENTER' : 'CLOCKWISE LOOP'}
            </span>
          </div>
          <p className="mt-0.5 text-xs leading-snug text-[#17191B]">
            {activeStage.description}
          </p>
        </div>
      </div>
    </div>
  );
}
