import React, { useState, useEffect } from 'react';
import { fetchDailyReport, fetchWeeklyReport } from './services/geminiService';
import { DailyReport, WeeklyReport, ViewMode } from './types';
import DailyView from './components/DailyView';
import WeeklyView from './components/WeeklyView';
import SubscriptionModal from './components/SubscriptionModal';
import LoadingScreen from './components/LoadingScreen';
import { Bell, Menu, FileText, Calendar, RefreshCw, Download, Loader2 } from 'lucide-react';
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

const App: React.FC = () => {
  const [mode, setMode] = useState<ViewMode>(ViewMode.DAILY);
  const [dailyData, setDailyData] = useState<DailyReport | null>(null);
  const [weeklyData, setWeeklyData] = useState<WeeklyReport | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const loadData = async (targetMode: ViewMode) => {
    setLoading(true);
    setError(null);
    try {
      if (targetMode === ViewMode.DAILY) {
        if (!dailyData) {
            const data = await fetchDailyReport();
            setDailyData(data);
        }
      } else {
        if (!weeklyData) {
            const data = await fetchWeeklyReport();
            setWeeklyData(data);
        }
      }
    } catch (err) {
      setError("无法获取市场情报。请检查网络或API限制。");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(mode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const handleDownloadPDF = async () => {
    const reportContent = document.getElementById('report-content');
    if (!reportContent) return;

    setDownloading(true);
    try {
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = 210;
      const pageHeight = 297;
      const margin = 15; 
      const contentWidth = pageWidth - (margin * 2);
      let currentY = margin;

      // Select all elements marked for PDF generation
      // This linearizes the content (e.g. grid items become a vertical list)
      // which is safer for PDF pagination.
      const sections = Array.from(reportContent.querySelectorAll('[data-pdf-section]')) as HTMLElement[];

      for (const section of sections) {
        // Skip hidden elements or empty ones
        if (section.style.display === 'none' || section.offsetHeight === 0) continue;

        // Render each section individually
        const canvas = await html2canvas(section, {
          scale: 2, // Higher resolution for clarity
          useCORS: true,
          logging: false,
          backgroundColor: '#ffffff', // Force white background
          onclone: (clonedDoc) => {
             // Ensure cloned elements are visible and animations are disabled
             const clonedEl = clonedDoc.querySelector(`[data-pdf-section]`) as HTMLElement;
             if(clonedEl) {
               clonedEl.style.animation = 'none';
               clonedEl.style.opacity = '1';
             }
          }
        });

        const imgData = canvas.toDataURL('image/png');
        const imgWidthPx = canvas.width;
        const imgHeightPx = canvas.height;
        
        // Calculate dimensions in PDF
        const pdfImgWidth = contentWidth;
        const pdfImgHeight = (imgHeightPx * contentWidth) / imgWidthPx;

        // Page break logic
        if (currentY + pdfImgHeight > pageHeight - margin) {
           // If the element fits on a fresh page, just add a page.
           // If the element is taller than a whole page, we still add a page and start at top.
           // (Splitting a single image across pages is complex, but our sections are granular enough to avoid this)
           if (currentY > margin) {
             pdf.addPage();
             currentY = margin;
           }
        }

        pdf.addImage(imgData, 'PNG', margin, currentY, pdfImgWidth, pdfImgHeight);
        currentY += pdfImgHeight + 5; // Add spacing
      }

      const fileName = mode === ViewMode.DAILY 
        ? `GS_Market_Pulse_Daily_${new Date().toISOString().split('T')[0]}.pdf`
        : `GS_Market_Pulse_Weekly_${new Date().toISOString().split('T')[0]}.pdf`;

      pdf.save(fileName);
    } catch (err) {
      console.error("PDF generation failed", err);
      alert("PDF 生成失败，请稍后重试。");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F4F6]">
      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-[#0F4C81] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white/10 flex items-center justify-center">
                 <span className="font-serif font-bold text-xl tracking-tighter">GS</span>
              </div>
              <span className="font-bold text-lg tracking-wide hidden sm:block">MARKET PULSE</span>
            </div>
            
            <div className="flex items-center space-x-2 sm:space-x-6">
              <nav className="flex space-x-1 bg-[#083358] p-1 rounded-md">
                <button
                  onClick={() => setMode(ViewMode.DAILY)}
                  className={`px-4 py-1.5 text-sm font-medium transition-all rounded-sm flex items-center ${
                    mode === ViewMode.DAILY 
                    ? 'bg-white text-[#0F4C81] shadow-sm' 
                    : 'text-blue-200 hover:text-white'
                  }`}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  每日简报
                </button>
                <button
                  onClick={() => setMode(ViewMode.WEEKLY)}
                  className={`px-4 py-1.5 text-sm font-medium transition-all rounded-sm flex items-center ${
                    mode === ViewMode.WEEKLY 
                    ? 'bg-white text-[#0F4C81] shadow-sm' 
                    : 'text-blue-200 hover:text-white'
                  }`}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  每周展望
                </button>
              </nav>

              <div className="flex items-center space-x-2 border-l border-white/20 pl-4 ml-2">
                 {/* PDF Download Button */}
                 <button
                  onClick={handleDownloadPDF}
                  disabled={loading || downloading || (!dailyData && !weeklyData)}
                  className="p-2 text-blue-200 hover:text-white transition-colors relative disabled:opacity-50 disabled:cursor-not-allowed group"
                  title="下载 PDF 报告"
                >
                  {downloading ? (
                     <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                     <Download className="w-6 h-6" />
                  )}
                  <span className="hidden group-hover:block absolute top-full mt-2 right-0 bg-gray-800 text-xs px-2 py-1 rounded whitespace-nowrap">
                    下载 PDF
                  </span>
                </button>

                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="p-2 text-blue-200 hover:text-white transition-colors relative"
                  aria-label="Subscribe"
                >
                  <Bell className="w-6 h-6" />
                  <span className="absolute top-1 right-2 w-2 h-2 bg-amber-400 rounded-full"></span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 sm:p-8">
        <div className="max-w-7xl mx-auto">
          
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Menu className="h-5 w-5 text-red-400" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                  <button onClick={() => loadData(mode)} className="mt-2 text-sm font-bold text-red-700 hover:underline flex items-center">
                    <RefreshCw className="w-3 h-3 mr-1" /> 重试
                  </button>
                </div>
              </div>
            </div>
          )}

          {loading ? (
            <LoadingScreen />
          ) : (
            <div id="report-content" className="bg-[#F3F4F6] p-4 sm:p-6 rounded-lg">
              {mode === ViewMode.DAILY && dailyData && <DailyView data={dailyData} />}
              {mode === ViewMode.WEEKLY && weeklyData && <WeeklyView data={weeklyData} />}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-500">
            由 Gemini AI 与实时市场数据驱动
          </p>
          <p className="text-xs text-gray-400 mt-2">
            免责声明：本应用提供的摘要仅供参考，不构成投资建议。
          </p>
          <p className="text-xs text-gray-300 mt-4 font-serif">
            GS MARKET PULSE © {new Date().getFullYear()}
          </p>
        </div>
      </footer>

      <SubscriptionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default App;