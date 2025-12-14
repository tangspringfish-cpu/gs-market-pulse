import React from 'react';
import { WeeklyReport, WeeklyEvent } from '../types';
import { Calendar, CheckCircle, TrendingUp, AlertCircle } from 'lucide-react';

interface WeeklyViewProps {
  data: WeeklyReport;
}

const WeeklyView: React.FC<WeeklyViewProps> = ({ data }) => {

  const renderEventList = (events: WeeklyEvent[]) => (
    <ul className="space-y-3">
      {events.map((e, i) => (
        <li key={i} className="flex items-start">
          <span className={`mt-1 w-2 h-2 rounded-full mr-3 flex-shrink-0 ${e.importance === 'High' ? 'bg-red-500' : e.importance === 'Medium' ? 'bg-amber-400' : 'bg-blue-300'}`} />
          <div className="flex-1">
            <span className="block text-xs font-bold text-gray-500 uppercase tracking-wide">{e.day}</span>
            <span className="text-gray-800 font-medium">{e.event}</span>
          </div>
        </li>
      ))}
      {events.length === 0 && <li className="text-gray-400 italic text-sm">暂无重要事件</li>}
    </ul>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-12">
      
      {/* Header */}
      <div className="text-center mb-8" data-pdf-section>
        <span className="inline-block px-3 py-1 bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-wider mb-2">市场展望</span>
        <h1 className="text-3xl font-bold text-gray-900">{data.weekOf}</h1>
        <div className="mt-6 p-6 bg-white border border-gray-200 shadow-md text-left">
           <div className="flex items-center text-[#0F4C81] mb-2 font-bold">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>本周市场总结</span>
           </div>
           <p className="text-gray-700 leading-relaxed">{data.marketSummary}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Macro Calendar */}
        <div className="bg-white p-6 shadow-sm border-t-4 border-t-[#0F4C81]" data-pdf-section>
           <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
             <Calendar className="w-5 h-5 text-gray-500 mr-2" /> 宏观数据
           </h3>
           {renderEventList(data.macroOutlook)}
        </div>

        {/* Earnings Calendar */}
        <div className="bg-white p-6 shadow-sm border-t-4 border-t-[#0F4C81]" data-pdf-section>
           <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
             <TrendingUp className="w-5 h-5 text-gray-500 mr-2" /> 重点财报
           </h3>
           {renderEventList(data.earningsCalendar)}
        </div>

        {/* Fed & Central Banks */}
        <div className="bg-white p-6 shadow-sm border-t-4 border-t-gray-400" data-pdf-section>
           <h3 className="text-lg font-bold text-gray-900 mb-4">央行动态</h3>
           {renderEventList(data.fedActivities)}
        </div>

         {/* Corporate Actions */}
         <div className="bg-white p-6 shadow-sm border-t-4 border-t-gray-400" data-pdf-section>
           <h3 className="text-lg font-bold text-gray-900 mb-4">公司活动</h3>
           {renderEventList(data.companyEvents)}
        </div>
      </div>

      {/* Industry Events - Full Width */}
      <section data-pdf-section>
         <div className="bg-blue-50 p-6 border border-blue-100">
           <h3 className="text-lg font-bold text-[#0F4C81] mb-4">行业活动</h3>
           {renderEventList(data.industryEvents)}
         </div>
      </section>

      {/* Key Takeaway */}
      <section className="bg-[#0F4C81] text-white p-8 shadow-lg text-center" data-pdf-section>
        <AlertCircle className="w-10 h-10 mx-auto mb-4 text-amber-400" />
        <h2 className="text-xl font-bold uppercase tracking-widest text-blue-200 mb-2">下周市场核心</h2>
        <p className="text-xl md:text-2xl font-medium leading-normal">
          "{data.keyTakeaway}"
        </p>
      </section>

    </div>
  );
};

export default WeeklyView;