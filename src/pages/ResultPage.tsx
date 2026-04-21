import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';

const ResultPage: React.FC = () => {
  const navigate = useNavigate();
  const records = useGameStore((state) => state.records);
  const clearRecords = useGameStore((state) => state.clearRecords);

  // 获取最新的游戏记录
  const latestRecord = records[0];

  if (!latestRecord) {
    navigate('/');
    return null;
  }

  const accuracy = latestRecord.totalCount > 0 
    ? Math.round((latestRecord.correctCount / latestRecord.totalCount) * 100)
    : 0;

  const handlePlayAgain = () => {
    navigate('/');
  };

  const handleClearRecords = () => {
    if (window.confirm('确定要清除所有游戏记录吗？')) {
      clearRecords();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-100 to-yellow-50 p-4 md:p-8">
      {/* 头部 */}
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-amber-700 mb-4 font-serif">
          游戏结果
        </h1>
      </header>

      {/* 结果卡片 */}
      <div className="max-w-4xl mx-auto mb-12">
        <div className="relative">
          {/* 卷轴效果 */}
          <div className="absolute inset-0 bg-amber-100 rounded-lg transform rotate-1"></div>
          <div className="relative bg-white rounded-lg shadow-lg p-8 border-2 border-amber-300">
            <div className="text-center">
              {/* 游戏模式 */}
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-700 mb-2">
                  {latestRecord.mode === 'fill' ? '成语填空' : '图片猜成语'}
                </h2>
                <p className="text-gray-600">
                  {new Date(latestRecord.timestamp).toLocaleString()}
                </p>
              </div>

              {/* 得分统计 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                  <p className="text-gray-600 mb-1">得分</p>
                  <p className="text-3xl font-bold text-amber-700">{latestRecord.score}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <p className="text-gray-600 mb-1">正确率</p>
                  <p className="text-3xl font-bold text-green-700">{accuracy}%</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <p className="text-gray-600 mb-1">用时</p>
                  <p className="text-3xl font-bold text-blue-700">{latestRecord.timeUsed}秒</p>
                </div>
              </div>

              {/* 详细数据 */}
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-8">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-600">答对题数</p>
                    <p className="text-xl font-bold text-green-700">{latestRecord.correctCount}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">总题数</p>
                    <p className="text-xl font-bold text-gray-700">{latestRecord.totalCount}</p>
                  </div>
                </div>
              </div>

              {/* 评价 */}
              <div className="mb-8">
                <p className="text-xl font-bold text-gray-700 mb-2">评价</p>
                <div className="bg-white p-4 rounded-lg border border-amber-200">
                  {accuracy >= 90 && (
                    <p className="text-green-700">太棒了！你是成语大师！</p>
                  )}
                  {accuracy >= 70 && accuracy < 90 && (
                    <p className="text-blue-700">很好！继续努力！</p>
                  )}
                  {accuracy >= 50 && accuracy < 70 && (
                    <p className="text-amber-700">不错！加油！</p>
                  )}
                  {accuracy < 50 && (
                    <p className="text-red-700">需要多加练习哦！</p>
                  )}
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex flex-col md:flex-row gap-4">
                <button
                  className="flex-1 py-3 px-6 rounded-lg bg-amber-500 text-white font-bold hover:bg-amber-600 transition-colors duration-300"
                  onClick={handlePlayAgain}
                >
                  再玩一次
                </button>
                <button
                  className="flex-1 py-3 px-6 rounded-lg bg-gray-500 text-white font-bold hover:bg-gray-600 transition-colors duration-300"
                  onClick={handleClearRecords}
                >
                  清除记录
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 历史记录 */}
      <div className="max-w-4xl mx-auto mb-12">
        <h2 className="text-2xl font-bold text-amber-700 mb-4 text-center">
          历史记录
        </h2>
        <div className="bg-white rounded-lg shadow-md p-4 border border-amber-200">
          {records.length > 1 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-amber-50">
                    <th className="py-2 px-4 text-left border-b">模式</th>
                    <th className="py-2 px-4 text-left border-b">得分</th>
                    <th className="py-2 px-4 text-left border-b">正确率</th>
                    <th className="py-2 px-4 text-left border-b">用时</th>
                    <th className="py-2 px-4 text-left border-b">时间</th>
                  </tr>
                </thead>
                <tbody>
                  {records.slice(1).map((record) => {
                    const recordAccuracy = record.totalCount > 0 
                      ? Math.round((record.correctCount / record.totalCount) * 100)
                      : 0;
                    return (
                      <tr key={record.id} className="hover:bg-amber-50">
                        <td className="py-2 px-4 border-b">
                          {record.mode === 'fill' ? '成语填空' : '图片猜成语'}
                        </td>
                        <td className="py-2 px-4 border-b font-bold">
                          {record.score}
                        </td>
                        <td className="py-2 px-4 border-b">
                          {recordAccuracy}%
                        </td>
                        <td className="py-2 px-4 border-b">
                          {record.timeUsed}秒
                        </td>
                        <td className="py-2 px-4 border-b">
                          {new Date(record.timestamp).toLocaleString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-center text-gray-600 py-4">
              暂无历史记录
            </p>
          )}
        </div>
      </div>

      {/* 底部 */}
      <footer className="text-center text-gray-500 mt-16">
        <p>© 2026 中国成语故事游戏 - 传承中华文化</p>
      </footer>
    </div>
  );
};

export default ResultPage;
