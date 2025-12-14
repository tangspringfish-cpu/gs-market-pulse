import React from 'react';
import { DailyReport, EarningsInfo } from '../types';
import NewsCard from './NewsCard';
import { TrendingUp, Activity, DollarSign, Briefcase, BarChart2, Globe } from 'lucide-react';

interface DailyViewProps {
  data: DailyReport;
}

const DailyView: React.FC<DailyViewProps> = ({ data }) => {
  
  const renderEarningsList = (items: EarningsInfo[], emptyText: string) => {
    if (items.length === 0) {
      return <div className="text-gray-400 text-sm italic p-2">{emptyText}</div>;
    }
    return (
      <div className="space-y-3">
        {items.map((e, i) => (
          <div key={i} className="bg-gray-50 p-3 rounded border border-gray-100" data-pdf-section>
            <div className="flex justify-between items-center mb-1">
              <span className="font-bold text-[#0F4C81]">{e.ticker}</span>
              <span className="text-xs text-gray-500">{e.name}</span>
            </div>
            <p className="text-xs text-gray-700 leading-snug">{e.outlook}</p>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      
      {/* Header Info */}
      <div className="text-center mb-8" data-pdf-section>
        <span className="inline-block px-3 py-1 bg-blue-50 text-[#0F4C81] text-xs font-bold uppercase tracking-wider mb-2">盘前简报</span>
        <h1 className="text-3xl font-bold text-gray-900">{data.date}</h1>
      </div>

      {/* 1. Top News */}
      <section data-pdf-section>
        <div className="flex items-center mb-4 border-b-2 border-[#0F4C81] pb-2">
          <Globe className="w-6 h-6 text-[#0F4C81] mr-2" />
          <h2 className="text-xl font-bold text-gray-800">今日头条</h2>
        </div>
        <div className="grid gap-4">
          {data.topNews.map((news, idx) => (
            <div key={idx} data-pdf-section>
              <NewsCard index={idx} {...news} />
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* 2. Macro Data */}
        <section data-pdf-section>
          <div className="flex items-center mb-4 border-b border-gray-300 pb-2">
            <Activity className="w-5 h-5 text-[#0F4C81] mr-2" />
            <h2 className="text-lg font-bold text-gray-800">今日宏观</h2>
          </div>
          <div className="bg-white border border-gray-200 shadow-sm overflow-hidden">
            <table className="min-w-full text-sm">
              <thead className="bg-[#0F4C81] text-white">
                <tr>
                  <th className="px-4 py-2 text-left">时间</th>
                  <th className="px-4 py-2 text-left">事件</th>
                  <th className="px-4 py-2 text-left">预期</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.macroData.map((item, idx) => (
                  <tr key={idx} className="hover:bg-blue-50">
                    <td className="px-4 py-3 font-medium text-gray-600">{item.time}</td>
                    <td className="px-4 py-3 font-semibold text-gray-800">
                      {item.event}
                      <div className="text-xs text-gray-500 font-normal mt-1">{item.significance}</div>
                    </td>
                    <td className="px-4 py-3 text-[#0F4C81]">{item.expected}</td>
                  </tr>
                ))}
                {data.macroData.length === 0 && (
                  <tr><td colSpan={3} className="p-4 text-center text-gray-500">今日无重要数据</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. FOMC Update */}
        <section data-pdf-section>
          <div className="flex items-center mb-4 border-b border-gray-300 pb-2">
            <Briefcase className="w-5 h-5 text-[#0F4C81] mr-2" />
            <h2 className="text-lg font-bold text-gray-800">美联储动态</h2>
          </div>
          <div className="bg-[#F8FAFC] border-l-4 border-amber-500 p-5 shadow-sm">
            <p className="text-gray-700 leading-relaxed">{data.fomcUpdate}</p>
          </div>
        </section>
      </div>

      {/* 4. Earnings (Updated Layout) */}
      <section data-pdf-section>
        <div className="flex items-center mb-4 border-b border-gray-300 pb-2">
          <DollarSign className="w-5 h-5 text-[#0F4C81] mr-2" />
          <h2 className="text-lg font-bold text-gray-800">财报关注</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 border border-gray-200 shadow-sm" data-pdf-section>
            <h3 className="text-sm font-bold text-gray-500 uppercase mb-3 border-b pb-1">☀ 盘前发布</h3>
            {renderEarningsList(data.earnings.preMarket, "今日盘前无重点财报")}
          </div>
          <div className="bg-white p-4 border border-gray-200 shadow-sm" data-pdf-section>
            <h3 className="text-sm font-bold text-gray-500 uppercase mb-3 border-b pb-1">🌙 盘后发布</h3>
             {renderEarningsList(data.earnings.afterHours, "今日盘后无重点财报")}
          </div>
        </div>
      </section>

      {/* 5. Pre-Market Movers */}
      <section data-pdf-section>
        <div className="flex items-center mb-4 border-b border-gray-300 pb-2">
          <TrendingUp className="w-5 h-5 text-[#0F4C81] mr-2" />
          <h2 className="text-lg font-bold text-gray-800">盘前涨跌榜</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.preMarketMovers.map((mover, idx) => (
            <div key={idx} className="bg-white p-4 border-t-4 border-t-[#0F4C81] shadow-sm" data-pdf-section>
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-black text-gray-800">{mover.ticker}</span>
                <span className={`text-sm font-bold px-2 py-1 rounded ${mover.change.includes('-') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                  {mover.change}
                </span>
              </div>
              <p className="text-xs text-gray-600 line-clamp-2">{mover.reason}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Industry Hotspots (Updated Layout for 6+ items) */}
      <section data-pdf-section>
        <div className="flex items-center mb-4 border-b border-gray-300 pb-2">
          <BarChart2 className="w-5 h-5 text-[#0F4C81] mr-2" />
          <h2 className="text-lg font-bold text-gray-800">行业热点</h2>
        </div>
        <div className="bg-gradient-to-r from-[#0F4C81] to-[#1e5f99] text-white p-6 shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {data.industryHotspots.map((hotspot, idx) => (
               <div key={idx} className="border-b md:border-b-0 md:border-l-2 md:pl-4 border-blue-400/30 pb-4 md:pb-0 last:border-b-0" data-pdf-section>
                 <h3 className="font-bold text-amber-400 mb-1">{hotspot.sector}</h3>
                 <p className="text-blue-50 text-sm opacity-90">{hotspot.summary}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default DailyView;