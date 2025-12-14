import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface NewsCardProps {
  index: number;
  title: string;
  analysis: string;
  source?: string;
}

const NewsCard: React.FC<NewsCardProps> = ({ index, title, analysis, source }) => {
  return (
    <div className="bg-white p-5 border-l-4 border-[#0F4C81] shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-bold text-gray-900 leading-tight">
          <span className="text-[#0F4C81] mr-2">#{index + 1}</span>
          {title}
        </h3>
        {source && (
          <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {source}
          </span>
        )}
      </div>
      <p className="text-sm text-gray-700 leading-relaxed font-normal">
        <span className="font-semibold text-[#7399C6]">深度解析:</span> {analysis}
      </p>
    </div>
  );
};

export default NewsCard;