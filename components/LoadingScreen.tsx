import React from 'react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-6">
      <div className="relative w-16 h-16">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-gray-200 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-[#0F4C81] rounded-full border-t-transparent animate-spin"></div>
      </div>
      <div className="text-center">
        <h3 className="text-lg font-bold text-[#0F4C81] animate-pulse">正在分析市场数据</h3>
        <p className="text-sm text-gray-500 mt-2">扫描新闻 • 聚合财报 • 模型预测</p>
      </div>
    </div>
  );
};

export default LoadingScreen;