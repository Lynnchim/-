import React, { useMemo, useState, useEffect } from 'react';
import { LocationNode, Region } from '../types';
import { SILK_ROAD_NODES, REGION_COLORS, LAND_SVG_PATH, SEA_SHAPES, MAP_COUNTRY_LABELS } from '../constants';

interface SilkRoadMapProps {
  onLocationSelect: (location: LocationNode) => void;
  selectedLocationId: string | null;
}

const SilkRoadMap: React.FC<SilkRoadMapProps> = ({ onLocationSelect, selectedLocationId }) => {
  const [camelPosition, setCamelPosition] = useState(0); // 0 to 1 progress along the path
  const [isRiding, setIsRiding] = useState(false);

  // Generate SVG path string from nodes
  const pathData = useMemo(() => {
    if (SILK_ROAD_NODES.length === 0) return "";
    return `M ${SILK_ROAD_NODES[0].x},${SILK_ROAD_NODES[0].y} ` + SILK_ROAD_NODES.slice(1).map(n => `L ${n.x},${n.y}`).join(" ");
  }, []);

  // Camel Animation Logic
  useEffect(() => {
    let animationFrameId: number;
    
    if (isRiding) {
      const duration = 20000; // 20s duration
      const startTime = performance.now();
      const startPos = camelPosition >= 1 ? 0 : camelPosition;

      const animate = (time: number) => {
        const elapsed = time - startTime;
        const progress = Math.min((elapsed / duration) + startPos, 1);
        
        setCamelPosition(progress);

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(animate);
        } else {
          setIsRiding(false);
          setCamelPosition(1);
        }
      };
      
      animationFrameId = requestAnimationFrame(animate);
    }

    return () => cancelAnimationFrame(animationFrameId);
  }, [isRiding, camelPosition]);

  // Calculate coordinates for the camel based on progress
  const getCamelCoords = (progress: number) => {
    const totalSegments = SILK_ROAD_NODES.length - 1;
    const virtualIndex = progress * totalSegments;
    const currentIndex = Math.floor(virtualIndex);
    const nextIndex = Math.min(currentIndex + 1, totalSegments);
    const segmentProgress = virtualIndex - currentIndex;

    const current = SILK_ROAD_NODES[currentIndex];
    const next = SILK_ROAD_NODES[nextIndex];

    if (!current || !next) return { x: SILK_ROAD_NODES[0].x, y: SILK_ROAD_NODES[0].y };

    const x = current.x + (next.x - current.x) * segmentProgress;
    const y = current.y + (next.y - current.y) * segmentProgress;
    return { x, y };
  };

  const camelCoords = getCamelCoords(camelPosition);

  // Adjusted ViewBox for "Zoom In" effect
  const mapWidth = 1200;
  const mapHeight = 500; // Increased height to show more geography
  const mapYStart = 100; // Adjusted start

  return (
    <div className="relative w-full h-full bg-[#a5bfdd] overflow-hidden select-none cursor-grab active:cursor-grabbing">
      {/* Inline styles for path animation */}
      <style>{`
        @keyframes flow {
          0% { stroke-dashoffset: 40; }
          100% { stroke-dashoffset: 0; }
        }
        .path-flow-anim {
          animation: flow 1s linear infinite;
        }
      `}</style>

      {/* SVG Map Container */}
      <svg 
        viewBox={`0 ${mapYStart} ${mapWidth} ${mapHeight}`} 
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="paper-texture">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise" />
            <feDiffuseLighting lightingColor="#f5e6ca" surfaceScale="2">
                <feDistantLight azimuth="45" elevation="60" />
            </feDiffuseLighting>
            <feComposite operator="in" in2="SourceGraphic"/>
          </filter>
          
          <filter id="glow-path" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="shadow-land" x="-20%" y="-20%" width="140%" height="140%">
             <feGaussianBlur in="SourceAlpha" stdDeviation="4"/> 
             <feOffset dx="2" dy="2" result="offsetblur"/>
             <feComponentTransfer>
               <feFuncA type="linear" slope="0.3"/>
             </feComponentTransfer>
             <feMerge> 
               <feMergeNode/>
               <feMergeNode in="SourceGraphic"/> 
             </feMerge>
          </filter>
        </defs>
        
        {/* 1. Sea Background */}
        <rect x="0" y="0" width={mapWidth} height={mapHeight + mapYStart + 100} fill="#bfdbfe" />
        
        {/* 2. Grid Lines (Lat/Long style) */}
        <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
          <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeOpacity="0.3" strokeWidth="1" />
        </pattern>
        <rect x="0" y={mapYStart} width="100%" height={mapHeight} fill="url(#grid)" />

        {/* 3. Landmass Layer */}
        <g filter="url(#shadow-land)">
          <path 
            d={LAND_SVG_PATH} 
            fill="#eaddcf" 
            stroke="#cbbca0" 
            strokeWidth="2"
            filter="url(#paper-texture)"
          />
        </g>

        {/* 4. Sea Cutouts (If any additional detail needed, e.g. deep blue for Black Sea) */}
        {SEA_SHAPES.map((sea, idx) => (
          <path key={idx} d={sea.path} fill="#bfdbfe" stroke="#a5bfdd" strokeWidth="1" opacity="0.8" />
        ))}

        {/* 5. Country Labels (Watermark style) */}
        {MAP_COUNTRY_LABELS.map((label, idx) => (
          <text
            key={idx}
            x={label.x}
            y={label.y}
            textAnchor="middle"
            fill="#8c7354"
            fillOpacity="0.25"
            fontSize={label.fontSize}
            fontFamily="serif"
            className="font-bold tracking-[0.2em]"
            style={{ pointerEvents: 'none', userSelect: 'none' }}
          >
            {label.name}
          </text>
        ))}

        {/* --- Path Layers --- */}
        {/* Base Outline (White Halo) */}
        <path 
          d={pathData} 
          fill="none" 
          stroke="#fff" 
          strokeWidth="24" 
          strokeOpacity="0.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Main Road Body (Brown) */}
        <path 
          d={pathData} 
          fill="none" 
          stroke="#8c7354" 
          strokeWidth="10" 
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-90"
        />

        {/* Glowing Flow Effect (Golden Dashes) */}
        <path 
          d={pathData} 
          fill="none" 
          stroke="#fbbf24" 
          strokeWidth="4" 
          strokeDasharray="8 20"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="path-flow-anim"
          filter="url(#glow-path)"
          opacity="0.9"
        />

        {/* --- Nodes (Cities) --- */}
        {SILK_ROAD_NODES.map((node) => {
          const isSelected = selectedLocationId === node.id;
          return (
            <g 
              key={node.id} 
              onClick={(e) => { e.stopPropagation(); onLocationSelect(node); }}
              className="cursor-pointer transition-all duration-300 hover:opacity-100 group"
              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
            >
              {/* Outer Glow for selection */}
              {isSelected && (
                <circle cx={node.x} cy={node.y} r="40" fill={REGION_COLORS[node.region]} opacity="0.3" className="animate-pulse" />
              )}
              
              {/* City Dot - Shadow */}
              <circle 
                cx={node.x} 
                cy={node.y} 
                r={isSelected ? 16 : 10} 
                fill="rgba(0,0,0,0.3)"
                transform="translate(2, 2)"
              />

              {/* City Dot - Main */}
              <circle 
                cx={node.x} 
                cy={node.y} 
                r={isSelected ? 16 : 10} 
                fill={REGION_COLORS[node.region]} 
                stroke="#fff" 
                strokeWidth="3"
                className="transition-all duration-300 hover:scale-125"
              />

              {/* City Label */}
              <text 
                x={node.x} 
                y={node.y + 35} 
                textAnchor="middle" 
                className={`font-serif fill-stone-800 font-bold transition-all duration-300 ${isSelected ? 'text-[22px] fill-black' : 'text-[16px]'}`}
                style={{ pointerEvents: 'none', textShadow: '0px 2px 4px rgba(255,255,255,0.9)' }}
              >
                {node.name}
              </text>

              {/* Product Icons (Only show first one to avoid clutter, showing on hover or select) */}
              <g transform={`translate(${node.x + 12}, ${node.y - 25})`} className="opacity-90 hover:opacity-100">
                 {node.products.slice(0,1).map((prod, i) => (
                    <text key={i} fontSize="28" className="drop-shadow-sm filter">{prod.icon}</text>
                 ))}
              </g>
            </g>
          );
        })}

        {/* --- Camel Rider --- */}
        <g 
          transform={`translate(${camelCoords.x}, ${camelCoords.y})`} 
          className="transition-transform duration-75 drop-shadow-xl z-20"
        >
          <circle r="24" fill="white" fillOpacity="0.95" stroke="#d97706" strokeWidth="3" />
          <text x="-14" y="8" fontSize="28">🐪</text>
        </g>

        {/* --- Legend --- */}
        <g transform="translate(40, 520)">
           <rect width="400" height="50" rx="10" fill="white" opacity="0.9" stroke="#ccc" />
           <g transform="translate(20, 30)">
             {Object.values(Region).map((region, idx) => (
               <g key={region} transform={`translate(${idx * 95}, 0)`}>
                  <circle r="6" fill={REGION_COLORS[region]} />
                  <text x="12" y="5" fontSize="14" className="font-sans font-bold fill-stone-700">{region}</text>
               </g>
             ))}
           </g>
        </g>
      </svg>
      
      {/* Controls Overlay */}
      <div className="absolute top-4 left-4 bg-white/90 p-3 rounded-xl shadow-lg border border-stone-200 z-10 backdrop-blur-sm">
        <h3 className="font-serif font-bold text-md text-stone-800 mb-2 border-b border-stone-200 pb-1">商队控制台</h3>
        <button
          onClick={() => {
            if (camelPosition >= 1) setCamelPosition(0);
            setIsRiding(!isRiding);
          }}
          className={`w-full flex justify-center items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-sm active:scale-95 ${
            isRiding 
            ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100' 
            : 'bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200'
          }`}
        >
          {isRiding ? '🛑 停止商队' : (camelPosition >= 1 ? '🔄 重置旅程' : '🐪 开始旅程')}
        </button>
      </div>

      <div className="absolute bottom-4 right-4 text-xs font-medium text-stone-500 bg-white/80 px-3 py-1 rounded-full shadow-sm pointer-events-none border border-stone-200">
        🗺️ 历史地图示意图 • 点击圆点查看详情
      </div>
    </div>
  );
};

export default SilkRoadMap;