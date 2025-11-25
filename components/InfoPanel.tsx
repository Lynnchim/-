import React, { useEffect, useState } from 'react';
import { LocationNode, AIInsight } from '../types';
import { fetchLocationInsights } from '../services/geminiService';
import { REGION_COLORS } from '../constants';
import { MapPin, Box, Sparkles, X } from 'lucide-react';

interface InfoPanelProps {
  location: LocationNode | null;
  onClose: () => void;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ location, onClose }) => {
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (location) {
      setLoading(true);
      setInsight(null);
      fetchLocationInsights(location.name, location.region)
        .then(data => {
          setInsight(data);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [location]);

  if (!location) {
    return (
      <div className="hidden md:flex flex-col items-center justify-center h-full text-stone-500 p-8 border-l border-stone-200 bg-white/80 backdrop-blur-sm">
        <MapPin size={48} className="mb-4 opacity-50" />
        <p className="text-center font-serif text-lg">点击地图上的地点以查看详情。</p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-stone-50 p-6 border-l border-stone-200 shadow-xl relative animate-fadeIn">
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-full hover:bg-stone-200 transition-colors"
      >
        <X size={20} className="text-stone-600" />
      </button>

      <div className="mb-6">
        <span 
          className="px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider"
          style={{ backgroundColor: REGION_COLORS[location.region] }}
        >
          {location.region}
        </span>
        <h2 className="text-3xl font-serif font-bold text-stone-800 mt-2 mb-1">{location.name}</h2>
        <p className="text-stone-600 italic border-b border-stone-200 pb-4">{location.description}</p>
      </div>

      {/* AI Insights Section */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-stone-100 mb-6">
        <h3 className="flex items-center text-indigo-600 font-bold mb-2">
          <Sparkles size={18} className="mr-2" />
          Gemini 历史洞察
        </h3>
        {loading ? (
          <div className="space-y-2 animate-pulse">
            <div className="h-4 bg-stone-200 rounded w-3/4"></div>
            <div className="h-4 bg-stone-200 rounded w-full"></div>
            <div className="h-4 bg-stone-200 rounded w-5/6"></div>
          </div>
        ) : (
          <div className="text-sm text-stone-700 space-y-3">
            <p>{insight?.summary}</p>
            <div className="bg-indigo-50 p-3 rounded text-indigo-800 border-l-4 border-indigo-300">
              <strong>冷知识：</strong> {insight?.funFact}
            </div>
          </div>
        )}
      </div>

      {/* Products Section */}
      <div className="mb-6">
        <h3 className="flex items-center text-stone-800 font-bold mb-3 border-b border-stone-200 pb-1">
          <Box size={18} className="mr-2" />
          主要特产
        </h3>
        <div className="grid grid-cols-1 gap-3">
          {location.products.map((prod, idx) => (
            <div key={idx} className="flex items-center bg-white p-3 rounded shadow-sm hover:shadow-md transition-shadow">
              <span className="text-2xl mr-3">{prod.icon}</span>
              <div>
                <p className="font-bold text-stone-800 text-sm">{prod.name}</p>
                <p className="text-xs text-stone-500">{prod.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Landmarks Section */}
      <div>
        <h3 className="flex items-center text-stone-800 font-bold mb-3 border-b border-stone-200 pb-1">
          <MapPin size={18} className="mr-2" />
          著名景点
        </h3>
        <ul className="list-disc list-inside text-sm text-stone-700 space-y-1">
          {location.landmarks.map((mark, idx) => (
            <li key={idx}>{mark}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default InfoPanel;