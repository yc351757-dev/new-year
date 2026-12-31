import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldData from 'world-atlas/countries-110m.json';
import { Clock, Compass, Heart, Moon } from 'lucide-react';
import { useCustomization } from '../context/CustomizationContext';
import {
  calculateDistanceKm,
  formatTimeDifference,
  formatTimeInZone,
} from '../utils/storage';
import { SectionHeader } from './SectionHeader';

const INDIA_ISO = '356';
const INDONESIA_ISO = '360';

export const DistanceMap: React.FC = () => {
  const { config, boyfriendName, girlfriendName } = useCustomization();
  const { distance } = config;
  const [now, setNow] = useState(() => new Date());
  const [hovered, setHovered] = useState<'india' | 'indonesia' | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const km = useMemo(
    () => calculateDistanceKm(distance.fromCoords, distance.toCoords),
    [distance.fromCoords, distance.toCoords]
  );

  const indiaTime = formatTimeInZone(now, distance.fromTimezone);
  const indoTime = formatTimeInZone(now, distance.toTimezone);
  const timeDiff = formatTimeDifference(now, distance.fromTimezone, distance.toTimezone);

  // Build real projected map focused on Asia / Indian Ocean (India ↔ Indonesia)
  const mapGeometry = useMemo(() => {
    const width = 920;
    const height = 470;
    const projection = geoMercator()
      .center([101, 11])
      .scale(465)
      .translate([width / 2, height / 2]);

    const pathGen = geoPath(projection);
    const topology = worldData as unknown as Topology<{ countries: GeometryCollection }>;
    const countries = feature(topology, topology.objects.countries);

    const fromPt = projection(distance.fromCoords) ?? [267, 82];
    const toPt = projection(distance.toCoords) ?? [507, 375];

    // Smooth elevated romantic curve between India & Indonesia
    const midX = (fromPt[0] + toPt[0]) / 2;
    const midY = (fromPt[1] + toPt[1]) / 2 - 80;
    const arcPath = `M ${fromPt[0]} ${fromPt[1]} Q ${midX} ${midY} ${toPt[0]} ${toPt[1]}`;

    return { width, height, countries, pathGen, fromPt, toPt, arcPath, midX, midY };
  }, [distance.fromCoords, distance.toCoords]);

  return (
    <section id="distance" className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Chapter III • Across The Miles"
          title="Our Distance — India to Indonesia"
          subtitle="Two pinpoints on the map, thousands of kilometres of ocean between us, and one glowing thread that never breaks."
          editTab="distance"
        />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="glass-card relative overflow-hidden rounded-[2rem] p-4 sm:p-7 md:p-9"
        >
          {/* Top live stats bar */}
          <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {/* India Clock */}
            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-pink-200/80">
                  {distance.fromFlag} {distance.fromCountry}
                </p>
                <p className="mt-0.5 text-sm font-medium text-white/90">{boyfriendName}</p>
              </div>
              <div className="text-right">
                <p className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#fff5ec] sm:text-base">
                  <Clock className="h-3.5 w-3.5 text-pink-300" />
                  {indiaTime}
                </p>
                <p className="text-[10px] text-white/50">Local time (IST)</p>
              </div>
            </div>

            {/* Distance & Time Difference */}
            <div className="flex flex-col items-center justify-center rounded-2xl border border-pink-200/25 bg-gradient-to-r from-pink-400/12 via-purple-400/12 to-pink-400/12 px-4 py-3 text-center">
              <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-pink-200">
                <Compass className="h-3.5 w-3.5" />
                <span>Distance Apart</span>
              </div>
              <p className="mt-0.5 font-display text-2xl font-bold text-romantic sm:text-3xl">
                {km.toLocaleString()} km
              </p>
              <p className="text-[11px] text-[#f5e6f0]/75">
                Time difference: <strong className="text-pink-200">{timeDiff}</strong>
              </p>
            </div>

            {/* Indonesia Clock */}
            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-purple-200/85">
                  {distance.toFlag} {distance.toCountry}
                </p>
                <p className="mt-0.5 text-sm font-medium text-white/90">{girlfriendName}</p>
              </div>
              <div className="text-right">
                <p className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#fff5ec] sm:text-base">
                  <Clock className="h-3.5 w-3.5 text-purple-300" />
                  {indoTime}
                </p>
                <p className="text-[10px] text-white/50">Local time (WIB)</p>
              </div>
            </div>
          </div>

          {/* Real Vector World Map */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(ellipse_at_center,_rgba(76,29,149,0.28)_0%,_rgba(17,10,34,0.92)_70%)]">
            {/* Subtle decorative crescent moon in top-right of map */}
            <div className="pointer-events-none absolute right-5 top-4 hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] text-[#fde6d8]/80 backdrop-blur-md sm:flex">
              <Moon className="h-3.5 w-3.5 fill-[#fde6d8] text-[#fde6d8]" />
              <span>Same Moon Above Us</span>
            </div>

            <svg
              viewBox={`0 0 ${mapGeometry.width} ${mapGeometry.height}`}
              className="h-auto w-full"
              role="img"
              aria-label="Animated map connecting India and Indonesia with a glowing heart arc"
            >
              <defs>
                <linearGradient id="loveArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f9a8d4" />
                  <stop offset="50%" stopColor="#fff5ec" />
                  <stop offset="100%" stopColor="#c4b5fd" />
                </linearGradient>
                <filter id="glowLine" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <radialGradient id="indiaFill" cx="50%" cy="50%" r="70%">
                  <stop offset="0%" stopColor="#f7a8c4" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#c05c8c" stopOpacity="0.58" />
                </radialGradient>
                <radialGradient id="indoFill" cx="50%" cy="50%" r="70%">
                  <stop offset="0%" stopColor="#d8b4fe" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#7c5bb8" stopOpacity="0.58" />
                </radialGradient>
              </defs>

              {/* Soft grid lines */}
              <g opacity="0.09" stroke="#fff5ec" strokeWidth="1">
                {[100, 200, 300, 400].map((y) => (
                  <line key={`h-${y}`} x1="0" y1={y} x2={mapGeometry.width} y2={y} strokeDasharray="4 8" />
                ))}
                {[160, 320, 480, 640, 800].map((x) => (
                  <line key={`v-${x}`} x1={x} y1="0" x2={x} y2={mapGeometry.height} strokeDasharray="4 8" />
                ))}
              </g>

              {/* Countries */}
              <g>
                {mapGeometry.countries.features.map((feat, idx) => {
                  const id = String(feat.id ?? idx);
                  const isIndia = id === INDIA_ISO;
                  const isIndo = id === INDONESIA_ISO;
                  const d = mapGeometry.pathGen(feat) ?? '';
                  return (
                    <path
                      key={id}
                      d={d}
                      fill={
                        isIndia
                          ? 'url(#indiaFill)'
                          : isIndo
                            ? 'url(#indoFill)'
                            : 'rgba(255, 245, 236, 0.065)'
                      }
                      stroke={
                        isIndia
                          ? '#fbcfe8'
                          : isIndo
                            ? '#e9d5ff'
                            : 'rgba(255, 245, 236, 0.14)'
                      }
                      strokeWidth={isIndia || isIndo ? 1.6 : 0.7}
                      onMouseEnter={
                        isIndia
                          ? () => setHovered('india')
                          : isIndo
                            ? () => setHovered('indonesia')
                            : undefined
                      }
                      onMouseLeave={() => setHovered(null)}
                      style={{
                        transition: 'filter 0.25s ease, fill-opacity 0.25s ease',
                        filter:
                          (isIndia && hovered === 'india') || (isIndo && hovered === 'indonesia')
                            ? 'drop-shadow(0 0 14px rgba(249,168,212,0.8))'
                            : undefined,
                      }}
                    />
                  );
                })}
              </g>

              {/* Glowing arc shadow */}
              <path
                d={mapGeometry.arcPath}
                fill="none"
                stroke="#f9a8d4"
                strokeWidth="6"
                strokeOpacity="0.28"
                filter="url(#glowLine)"
              />

              {/* Animated glowing dashed line connecting India -> Indonesia */}
              <path
                d={mapGeometry.arcPath}
                fill="none"
                stroke="url(#loveArcGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="10 10"
                className="animate-dash-flow"
                filter="url(#glowLine)"
              />

              {/* Floating glowing heart traveling along the arc */}
              <g filter="url(#glowLine)">
                <text
                  fontSize="16"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#fff5ec"
                >
                  ♥
                  <animateMotion
                    dur="4.8s"
                    repeatCount="indefinite"
                    path={mapGeometry.arcPath}
                  />
                </text>
              </g>

              {/* Midpoint pill label */}
              <g transform={`translate(${mapGeometry.midX}, ${mapGeometry.midY + 34})`}>
                <rect
                  x="-64"
                  y="-14"
                  width="128"
                  height="28"
                  rx="14"
                  fill="rgba(22, 12, 42, 0.88)"
                  stroke="rgba(249, 168, 212, 0.45)"
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="#fff5ec"
                  fontSize="11.5"
                  fontWeight="600"
                  letterSpacing="0.06em"
                >
                  ~{km.toLocaleString()} km of love
                </text>
              </g>

              {/* India Heart Marker */}
              <g
                transform={`translate(${mapGeometry.fromPt[0]}, ${mapGeometry.fromPt[1]})`}
                onMouseEnter={() => setHovered('india')}
                onMouseLeave={() => setHovered(null)}
                className="cursor-pointer"
              >
                <circle r="22" fill="#f9a8d4" opacity="0.2">
                  <animate attributeName="r" values="10;28;10" dur="2.6s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.45;0.02;0.45" dur="2.6s" repeatCount="indefinite" />
                </circle>
                <circle r="11" fill="#fb7185" stroke="#fff5ec" strokeWidth="2" filter="url(#glowLine)" />
                <text textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize="11">
                  ♥
                </text>
                <g transform="translate(0, -30)">
                  <rect x="-56" y="-12" width="112" height="23" rx="11.5" fill="rgba(20, 9, 36, 0.9)" stroke="#fbcfe8" strokeWidth="0.9" />
                  <text textAnchor="middle" dominantBaseline="central" fill="#fff5ec" fontSize="11" fontWeight="600">
                    {distance.fromFlag} {boyfriendName}
                  </text>
                </g>
              </g>

              {/* Indonesia Heart Marker */}
              <g
                transform={`translate(${mapGeometry.toPt[0]}, ${mapGeometry.toPt[1]})`}
                onMouseEnter={() => setHovered('indonesia')}
                onMouseLeave={() => setHovered(null)}
                className="cursor-pointer"
              >
                <circle r="22" fill="#c4b5fd" opacity="0.2">
                  <animate attributeName="r" values="10;28;10" dur="2.6s" begin="0.8s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.45;0.02;0.45" dur="2.6s" begin="0.8s" repeatCount="indefinite" />
                </circle>
                <circle r="11" fill="#a855f7" stroke="#fff5ec" strokeWidth="2" filter="url(#glowLine)" />
                <text textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize="11">
                  ♥
                </text>
                <g transform="translate(0, 32)">
                  <rect x="-60" y="-12" width="120" height="23" rx="11.5" fill="rgba(20, 9, 36, 0.9)" stroke="#e9d5ff" strokeWidth="0.9" />
                  <text textAnchor="middle" dominantBaseline="central" fill="#fff5ec" fontSize="11" fontWeight="600">
                    {distance.toFlag} {girlfriendName}
                  </text>
                </g>
              </g>
            </svg>
          </div>

          {/* Romantic Quote */}
          <div className="mt-7 text-center">
            <p className="mx-auto max-w-2xl font-display text-2xl italic leading-snug text-gold-rose sm:text-3xl">
              &ldquo;{distance.message}&rdquo;
            </p>
            <div className="mt-3 inline-flex items-center gap-2 text-xs text-white/50">
              <Heart className="h-3.5 w-3.5 fill-pink-300/70 text-pink-300/70" />
              <span>{distance.note}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
