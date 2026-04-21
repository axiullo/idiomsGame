## 1. Architecture Design
```mermaid
graph TD
  A[前端应用] --> B[React 组件]
  B --> C[游戏逻辑]
  C --> D[数据管理]
  D --> E[本地存储]
```

## 2. Technology Description
- 前端：React@18 + tailwindcss@3 + vite
- 初始化工具：vite-init
- 后端：无（纯前端实现）
- 数据存储：localStorage（存储游戏数据和设置）

## 3. Route Definitions
| 路由 | 用途 |
|-------|---------|
| / | 首页，游戏模式选择 |
| /game/fill | 成语填空游戏 |
| /game/image | 图片猜成语游戏 |
| /result | 游戏结果页面 |

## 4. API Definitions
- 无后端API，所有数据和逻辑在前端实现

## 5. Server Architecture Diagram
- 无后端服务器架构

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
graph LR
  A[游戏数据] --> B[成语数据]
  A --> C[游戏设置]
  A --> D[游戏记录]
  B --> E[成语填空数据]
  B --> F[图片猜成语数据]
```

### 6.2 Data Definition Language
#### 成语填空数据结构
```typescript
interface FillBlankIdiom {
  id: string;
  idiom: string; // 完整成语
  maskedIdiom: string; // 带空缺的成语，用 _ 表示空缺
  hint: string; // 成语解释
  options: string[]; // 提示字选项
  answer: string; // 正确答案
}
```

#### 图片猜成语数据结构
```typescript
interface ImageIdiom {
  id: string;
  idiom: string; // 正确成语
  hint: string; // 成语解释
  imageUrl: string; // 图片URL
  options: string[]; // 可选字
}
```

#### 游戏设置数据结构
```typescript
interface GameSettings {
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit: number; // 每道题的时间限制（秒）
  soundEnabled: boolean;
}
```

#### 游戏记录数据结构
```typescript
interface GameRecord {
  id: string;
  mode: 'fill' | 'image';
  score: number;
  correctCount: number;
  totalCount: number;
  timeUsed: number; // 总用时（秒）
  timestamp: number;
}
```