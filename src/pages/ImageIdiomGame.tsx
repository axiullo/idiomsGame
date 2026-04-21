import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { imageIdioms } from '../data/idioms';

const ImageIdiomGame: React.FC = () => {
  const navigate = useNavigate();
  const addScore = useGameStore((state) => state.addScore);
  const incrementCorrectCount = useGameStore((state) => state.incrementCorrectCount);
  const incrementTotalCount = useGameStore((state) => state.incrementTotalCount);
  const endGame = useGameStore((state) => state.endGame);
  const score = useGameStore((state) => state.currentGame.score);
  const settings = useGameStore((state) => state.settings);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [timeLeft, setTimeLeft] = useState(settings.timeLimit);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const currentIdiom = imageIdioms[currentQuestion];

  useEffect(() => {
    if (timeLeft > 0 && !isAnswered) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      timerRef.current = timer;
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isAnswered) {
      handleAnswer(userInput);
    }
  }, [timeLeft, isAnswered, userInput]);

  const handleAnswer = (input: string) => {
    incrementTotalCount();
    setIsAnswered(true);
    
    if (input === currentIdiom.idiom) {
      setIsCorrect(true);
      addScore(10);
      incrementCorrectCount();
    } else {
      setIsCorrect(false);
    }

    // 延迟后进入下一题
    const timeoutId = setTimeout(() => {
      if (currentQuestion < imageIdioms.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setUserInput('');
        setShowHint(false);
        setTimeLeft(settings.timeLimit);
        setIsAnswered(false);
        setIsCorrect(false);
      } else {
        // 游戏结束
        endGame();
        navigate('/result');
      }
    }, 1500);
    timerRef.current = timeoutId;
  };

  const handleHint = () => {
    setShowHint(true);
    addScore(-2); // 使用提示扣除2分
  };

  const handleBack = () => {
    // 清理定时器
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (window.confirm('确定要退出游戏吗？')) {
      endGame();
      navigate('/');
    }
  };

  // 组件卸载时清理定时器
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-100 to-blue-50 p-4 md:p-8">
      {/* 头部 */}
      <header className="flex justify-between items-center mb-8">
        <button
          className="bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
          onClick={handleBack}
        >
          返回
        </button>
        <div className="text-center">
          <h1 className="text-3xl font-bold text-cyan-700 font-serif">
            图片猜成语
          </h1>
          <p className="text-gray-600">
            第 {currentQuestion + 1}/{imageIdioms.length} 题
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-3 border-2 border-cyan-300">
          <span className="text-lg font-bold text-cyan-700">得分: {score}</span>
        </div>
      </header>

      {/* 计时 */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="bg-white rounded-lg shadow-md p-4 border border-cyan-200">
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div 
              className="bg-cyan-500 h-4 rounded-full transition-all duration-1000"
              style={{ width: `${(timeLeft / settings.timeLimit) * 100}%` }}
            ></div>
          </div>
          <p className="text-center mt-2 text-gray-600">
            时间: {timeLeft} 秒
          </p>
        </div>
      </div>

      {/* 题目区域 */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-cyan-300">
          {/* 图片显示 */}
          <div className="text-center mb-6">
            <div className="relative inline-block">
              {/* 卷轴边框效果 */}
              <div className="absolute inset-0 bg-amber-100 rounded-lg transform -rotate-1"></div>
              <div className="relative bg-white p-4 rounded-lg shadow-inner border-2 border-amber-300">
                <img 
                  src={currentIdiom.imageUrl} 
                  alt="成语图片" 
                  className="max-w-full h-64 object-contain rounded"
                />
              </div>
            </div>
            
            {/* 提示 */}
            {showHint && (
              <div className="mt-4 bg-amber-50 p-3 rounded-lg border border-amber-200">
                <p className="text-gray-700">{currentIdiom.hint}</p>
              </div>
            )}
          </div>

          {/* 输入区域 */}
          <div className="mb-6">
            <input
              type="text"
              value={userInput}
              onChange={(e) => !isAnswered && setUserInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !isAnswered && handleAnswer(userInput)}
              className={`w-full py-3 px-4 text-xl font-bold text-center rounded-lg border-2 ${isAnswered ? (isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-cyan-300'}`}
              placeholder="请输入成语"
              disabled={isAnswered}
            />
            {isAnswered && !isCorrect && (
              <p className="text-center mt-2 text-red-500">
                正确答案: {currentIdiom.idiom}
              </p>
            )}
          </div>

          {/* 按钮区域 */}
          <div className="flex flex-col md:flex-row gap-4">
            <button
              className={`flex-1 py-3 px-6 rounded-lg font-bold text-lg transition-all duration-300 ${isAnswered ? 'bg-gray-400 cursor-not-allowed' : 'bg-cyan-500 text-white hover:bg-cyan-600'}`}
              onClick={() => !isAnswered && handleAnswer(userInput)}
              disabled={isAnswered}
            >
              提交答案
            </button>
            <button
              className={`flex-1 py-3 px-6 rounded-lg font-bold text-lg transition-all duration-300 ${(showHint || isAnswered) ? 'bg-gray-400 cursor-not-allowed' : 'bg-amber-500 text-white hover:bg-amber-600'}`}
              onClick={handleHint}
              disabled={showHint || isAnswered}
            >
              提示 (-2分)
            </button>
          </div>
        </div>
      </div>

      {/* 底部 */}
      <footer className="text-center text-gray-500 mt-16">
        <p>© 2026 中国成语故事游戏 - 传承中华文化</p>
      </footer>
    </div>
  );
};

export default ImageIdiomGame;
