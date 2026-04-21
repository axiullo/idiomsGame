import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';
import { fillBlankIdioms } from '../data/idioms';

const FillBlankGame: React.FC = () => {
  const navigate = useNavigate();
  const addScore = useGameStore((state) => state.addScore);
  const incrementCorrectCount = useGameStore((state) => state.incrementCorrectCount);
  const incrementTotalCount = useGameStore((state) => state.incrementTotalCount);
  const endGame = useGameStore((state) => state.endGame);
  const score = useGameStore((state) => state.currentGame.score);
  const settings = useGameStore((state) => state.settings);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [timeLeft, setTimeLeft] = useState(settings.timeLimit);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const currentIdiom = fillBlankIdioms[currentQuestion];

  useEffect(() => {
    if (timeLeft > 0 && !isAnswered) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      timerRef.current = timer;
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isAnswered) {
      handleAnswer(null);
    }
  }, [timeLeft, isAnswered]);

  const handleAnswer = (option: string | null) => {
    incrementTotalCount();
    setSelectedOption(option);
    setIsAnswered(true);
    
    if (option === currentIdiom.answer) {
      setIsCorrect(true);
      addScore(10);
      incrementCorrectCount();
    } else {
      setIsCorrect(false);
    }

    // 延迟后进入下一题
    const timeoutId = setTimeout(() => {
      if (currentQuestion < fillBlankIdioms.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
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

  const handleHint = () => {
    setShowHint(true);
    addScore(-2); // 使用提示扣除2分
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-100 to-amber-50 p-4 md:p-8">
      {/* 头部 */}
      <header className="flex justify-between items-center mb-8">
        <button
          className="bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
          onClick={handleBack}
        >
          返回
        </button>
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-700 font-serif">
            成语填空
          </h1>
          <p className="text-gray-600">
            第 {currentQuestion + 1}/{fillBlankIdioms.length} 题
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-3 border-2 border-amber-300">
          <span className="text-lg font-bold text-amber-700">得分: {score}</span>
        </div>
      </header>

      {/* 计时 */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="bg-white rounded-lg shadow-md p-4 border border-amber-200">
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div 
              className="bg-amber-500 h-4 rounded-full transition-all duration-1000"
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
        <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-red-300">
          {/* 成语显示 */}
          <div className="text-center mb-6">
            <div className="flex justify-center items-center space-x-2 text-4xl md:text-5xl font-bold text-red-700 mb-4 font-serif">
              {currentIdiom.maskedIdiom.split('').map((char, index) => (
                <span key={index} className="inline-block">
                  {char === '_' ? (
                    <span className={`inline-block w-12 h-16 border-2 border-red-500 rounded-lg flex items-center justify-center ${isAnswered ? (isCorrect ? 'bg-green-100' : 'bg-red-100') : ''}`}>
                      {selectedOption && char === '_' ? selectedOption : ''}
                    </span>
                  ) : (
                    <span className="inline-block w-12 h-16 flex items-center justify-center">
                      {char}
                    </span>
                  )}
                </span>
              ))}
            </div>
            
            {/* 提示 */}
            {showHint && (
              <div className="mt-4 bg-amber-50 p-3 rounded-lg border border-amber-200">
                <p className="text-gray-700">{currentIdiom.hint}</p>
              </div>
            )}
          </div>

          {/* 选项区域 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {currentIdiom.options.map((option) => (
              <button
                key={option}
                className={`py-3 px-4 rounded-lg font-bold text-lg transition-all duration-300 ${isAnswered ? (
                  option === currentIdiom.answer 
                    ? 'bg-green-500 text-white' 
                    : option === selectedOption 
                      ? 'bg-red-500 text-white' 
                      : 'bg-gray-200 text-gray-600 cursor-not-allowed'
                ) : (
                  'bg-white border-2 border-gray-300 hover:bg-gray-100 cursor-pointer'
                )}`}
                onClick={() => !isAnswered && handleAnswer(option)}
                disabled={isAnswered}
              >
                {option}
              </button>
            ))}
          </div>

          {/* 提示按钮 */}
          <div className="mt-6 text-center">
            <button
              className="bg-amber-500 text-white py-2 px-6 rounded-lg hover:bg-amber-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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

export default FillBlankGame;
