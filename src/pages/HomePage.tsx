import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { imageIdioms } from '../data/idioms';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const startGame = useGameStore((state) => state.startGame);
  const [showRules, setShowRules] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  const handleStartFillBlankGame = () => {
    startGame('fill');
    navigate('/game/fill');
  };

  const handleStartImageGame = () => {
    // 开始预加载图片
    setIsLoading(true);
    setLoadingProgress(0);
    
    const imageUrls = imageIdioms.map(item => item.imageUrl);
    let loadedCount = 0;
    
    imageUrls.forEach((url, index) => {
      const img = new Image();
      img.onload = () => {
        loadedCount++;
        setLoadingProgress(Math.round((loadedCount / imageUrls.length) * 100));
        
        if (loadedCount === imageUrls.length) {
          // 所有图片加载完成
          setIsLoading(false);
          startGame('image');
          navigate('/game/image');
        }
      };
      img.onerror = () => {
        // 图片加载失败也继续
        loadedCount++;
        setLoadingProgress(Math.round((loadedCount / imageUrls.length) * 100));
        
        if (loadedCount === imageUrls.length) {
          setIsLoading(false);
          startGame('image');
          navigate('/game/image');
        }
      };
      img.src = url;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-100 to-amber-50 p-4 md:p-8">
      {/* 加载状态 */}
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full text-center">
            <h3 className="text-xl font-bold text-red-700 mb-4">正在加载图片...</h3>
            <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
              <div 
                className="bg-red-500 h-4 rounded-full transition-all duration-300" 
                style={{ width: `${loadingProgress}%` }}
              ></div>
            </div>
            <p className="text-gray-600">{loadingProgress}%</p>
          </div>
        </div>
      )}
      
      {/* 头部 */}
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-red-700 mb-4 font-serif">
          中国成语故事游戏
        </h1>
        <p className="text-lg md:text-xl text-gray-600">
          在游戏中学习成语，感受中华文化的魅力
        </p>
      </header>

      {/* 游戏模式选择 */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* 成语填空模式 */}
        <div 
          className="bg-white rounded-lg shadow-lg p-6 border-2 border-amber-300 cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
          onClick={handleStartFillBlankGame}
        >
          <div className="text-center">
            <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-3xl font-bold">填</span>
            </div>
            <h2 className="text-2xl font-bold text-red-700 mb-2">成语填空</h2>
            <p className="text-gray-600">
              给出一个成语，但是有个别字空缺，选择提示字去填空
            </p>
          </div>
        </div>

        {/* 图片猜成语模式 */}
        <div 
          className="bg-white rounded-lg shadow-lg p-6 border-2 border-cyan-300 cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
          onClick={handleStartImageGame}
        >
          <div className="text-center">
            <div className="w-24 h-24 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-3xl font-bold">图</span>
            </div>
            <h2 className="text-2xl font-bold text-cyan-700 mb-2">图片猜成语</h2>
            <p className="text-gray-600">
              给出一张图片，根据图片示意去填出成语
            </p>
          </div>
        </div>
      </div>

      {/* 规则介绍 */}
      <div className="max-w-4xl mx-auto mb-8">
        <button
          className="w-full bg-amber-600 text-white py-3 px-6 rounded-lg font-bold hover:bg-amber-700 transition-colors duration-300"
          onClick={() => setShowRules(!showRules)}
        >
          {showRules ? '收起规则' : '游戏规则'}
        </button>

        {showRules && (
          <div className="mt-4 bg-white rounded-lg p-6 shadow-md border border-amber-200">
            <h3 className="text-xl font-bold text-amber-700 mb-3">游戏规则</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-red-700">成语填空模式：</h4>
                <ul className="list-disc pl-5 text-gray-700">
                  <li>系统会给出一个带有空缺的成语</li>
                  <li>下方会提供几个提示字供选择</li>
                  <li>选择正确的字填空，答对得分</li>
                  <li>每道题有时间限制</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-cyan-700">图片猜成语模式：</h4>
                <ul className="list-disc pl-5 text-gray-700">
                  <li>系统会显示一张图片</li>
                  <li>根据图片内容猜出对应的成语</li>
                  <li>在输入框中输入成语，答对得分</li>
                  <li>每道题有时间限制</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-700">计分规则：</h4>
                <ul className="list-disc pl-5 text-gray-700">
                  <li>每答对一题得10分</li>
                  <li>使用提示会扣除2分</li>
                  <li>完成游戏后会显示总得分和正确率</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 底部 */}
      <footer className="text-center text-gray-500 mt-16">
        <p>© 2026 中国成语故事游戏 - 传承中华文化</p>
      </footer>
    </div>
  );
};

export default HomePage;
