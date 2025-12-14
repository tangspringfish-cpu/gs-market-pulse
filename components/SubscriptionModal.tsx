import React, { useState } from 'react';
import { X, Mail, Check } from 'lucide-react';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, send to backend
    setTimeout(() => {
        setSubscribed(true);
    }, 500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md p-8 relative shadow-2xl border-t-8 border-[#0F4C81]">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {!subscribed ? (
          <>
            <div className="text-center mb-6">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-[#0F4C81]" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">市场脉搏，每日必达</h2>
              <p className="text-gray-600 mt-2">
                每天早晨第一时间获取盘前简报和每周市场展望。
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">电子邮箱</label>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-[#0F4C81] focus:border-[#0F4C81] outline-none transition-all"
                  placeholder="name@company.com"
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-[#0F4C81] text-white font-bold py-3 hover:bg-[#0c3b66] transition-colors"
              >
                免费订阅
              </button>
            </form>
            <p className="text-xs text-center text-gray-400 mt-4">
              拒绝垃圾邮件，随时退订。
            </p>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">订阅成功！</h3>
            <p className="text-gray-600 mb-6">请留意您的收件箱以获取最新报告。</p>
            <button 
              onClick={onClose}
              className="px-6 py-2 bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
            >
              关闭
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubscriptionModal;