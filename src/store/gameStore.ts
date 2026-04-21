import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface GameState {
  // 游戏设置
  settings: {
    difficulty: 'easy' | 'medium' | 'hard';
    timeLimit: number;
    soundEnabled: boolean;
  };
  
  // 游戏记录
  records: {
    id: string;
    mode: 'fill' | 'image';
    score: number;
    correctCount: number;
    totalCount: number;
    timeUsed: number;
    timestamp: number;
  }[];
  
  // 当前游戏状态
  currentGame: {
    mode: 'fill' | 'image' | null;
    score: number;
    correctCount: number;
    totalCount: number;
    startTime: number | null;
  };
  
  // 操作方法
  setSettings: (settings: Partial<GameState['settings']>) => void;
  startGame: (mode: 'fill' | 'image') => void;
  endGame: () => void;
  addScore: (points: number) => void;
  incrementCorrectCount: () => void;
  incrementTotalCount: () => void;
  clearRecords: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      // 默认设置
      settings: {
        difficulty: 'easy',
        timeLimit: 30,
        soundEnabled: true
      },
      
      // 游戏记录
      records: [],
      
      // 当前游戏状态
      currentGame: {
        mode: null,
        score: 0,
        correctCount: 0,
        totalCount: 0,
        startTime: null
      },
      
      // 设置游戏设置
      setSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings }
      })),
      
      // 开始游戏
      startGame: (mode) => set({
        currentGame: {
          mode,
          score: 0,
          correctCount: 0,
          totalCount: 0,
          startTime: Date.now()
        }
      }),
      
      // 结束游戏
      endGame: () => set((state) => {
        const endTime = Date.now();
        const timeUsed = state.currentGame.startTime 
          ? Math.floor((endTime - state.currentGame.startTime) / 1000)
          : 0;
        
        const newRecord = {
          id: Date.now().toString(),
          mode: state.currentGame.mode,
          score: state.currentGame.score,
          correctCount: state.currentGame.correctCount,
          totalCount: state.currentGame.totalCount,
          timeUsed,
          timestamp: endTime
        };
        
        return {
          records: [newRecord, ...state.records],
          currentGame: {
            mode: null,
            score: 0,
            correctCount: 0,
            totalCount: 0,
            startTime: null
          }
        };
      }),
      
      // 增加分数
      addScore: (points) => set((state) => ({
        currentGame: {
          ...state.currentGame,
          score: state.currentGame.score + points
        }
      })),
      
      // 增加正确答题数
      incrementCorrectCount: () => set((state) => ({
        currentGame: {
          ...state.currentGame,
          correctCount: state.currentGame.correctCount + 1
        }
      })),
      
      // 增加总答题数
      incrementTotalCount: () => set((state) => ({
        currentGame: {
          ...state.currentGame,
          totalCount: state.currentGame.totalCount + 1
        }
      })),
      
      // 清除游戏记录
      clearRecords: () => set({ records: [] })
    }),
    {
      name: 'idiom-game-storage'
    }
  )
);
