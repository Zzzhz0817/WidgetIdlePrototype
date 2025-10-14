# Widget Idle - 开发指南

## 🚀 快速开始

### 1. 安装 Node.js
确保安装了 Node.js 18+ 版本：
```bash
node --version  # 应该显示 v18.0.0 或更高
```

### 2. 安装依赖
```bash
npm install
```

### 3. 启动开发环境
```bash
npm run dev
```

这会启动：
- **Vite 开发服务器** (http://localhost:5173)
- **Electron 应用** (自动加载)

## 📁 项目结构详解

### Electron 主进程 (`electron/`)

**`main.ts`** - 主进程入口
- 创建和管理应用窗口
- 处理系统级操作（电池、文件IO等）
- IPC 通信处理

**`preload.ts`** - 预加载脚本
- 在渲染进程和主进程之间建立安全的通信桥梁
- 暴露有限的 Node.js API 给渲染进程

### React 应用 (`src/`)

**`App.tsx`** - 主应用组件
- 组装所有 UI 组件
- 处理全局逻辑（自动保存等）

**`store/gameStore.ts`** - 游戏状态管理
- 使用 Zustand 管理游戏状态
- 包含所有游戏数据和操作
- 大数字工具函数

**`components/`** - React 组件
- `WidgetDisplay` - 构件数量显示
- `ClickButton` - 点击按钮
- `ShopButton` / `SettingsButton` - 顶部按钮
- `ShopMenu` - 商店菜单
- `SettingsMenu` - 设置菜单
- `GridLayout` - 网格布局

### 样式 (`*.css`)

所有样式使用新拟态（Neumorphism）设计风格：
- 全局变量定义在 `src/index.css`
- 组件样式独立在各自的 CSS 文件中

## 🎨 新拟态设计规范

### 颜色变量
```css
--bg-color: #E0E5EC;         /* 背景色 */
--highlight: #FFFFFF;        /* 高光 */
--shadow-dark: #A3B1C6;      /* 深色阴影 */
--shadow-light: #BECBD9;     /* 浅色阴影 */
--text-color: #4A5568;       /* 文字颜色 */
```

### 阴影效果
```css
/* 凸起效果 */
box-shadow: 9px 9px 16px rgba(163, 177, 198, 0.6),
           -9px -9px 16px rgba(255, 255, 255, 0.5);

/* 凹陷效果 */
box-shadow: inset 4px 4px 8px rgba(163, 177, 198, 0.6),
           inset -4px -4px 8px rgba(255, 255, 255, 0.5);
```

## 🔧 状态管理

### 使用 Zustand Store

```typescript
import { useGameStore } from '@/store/gameStore';

function MyComponent() {
  // 获取状态
  const widgets = useGameStore((state) => state.widgets);
  
  // 获取操作
  const addWidgets = useGameStore((state) => state.addWidgets);
  
  // 使用
  const handleClick = () => {
    addWidgets(10);
  };
  
  return <div>{widgets.mantissa}</div>;
}
```

### 大数字处理

```typescript
import { BigNumberUtils } from '@/store/gameStore';

// 创建大数字
const num = BigNumberUtils.create(1000000);

// 加法
const sum = BigNumberUtils.add(num1, num2);

// 格式化显示
const { text, color } = BigNumberUtils.format(num);
```

## 🎮 游戏机制实现

### 添加新的小组件

1. **创建组件文件** `src/components/widgets/MyWidget.tsx`
```typescript
export default function MyWidget() {
  return (
    <div className="my-widget neomorph-card">
      {/* 组件内容 */}
    </div>
  );
}
```

2. **创建样式文件** `src/components/widgets/MyWidget.css`

3. **在 GridLayout 中注册组件**

4. **在配置文件中定义数据**（将来实现）

### 添加新的商店升级

1. **定义升级配置**（将来在 JSON 配置文件中）

2. **在 ShopMenu 中渲染升级项**

3. **实现购买逻辑**

## 🔍 调试技巧

### React DevTools
开发模式下会自动打开 Chrome DevTools，可以查看：
- React 组件树
- State 变化
- Network 请求

### Zustand DevTools
安装 Redux DevTools 扩展后可以查看 Zustand Store 的变化。

### 日志输出
```typescript
console.log('[DEBUG]', 'Your message', data);
```

## 🧪 动画开关功能

### 检测动画是否启用
```typescript
const animationsEnabled = useGameStore(
  (state) => state.settings.visual.animationsEnabled
);

// 条件应用类名
<div className={animationsEnabled ? 'animated' : ''}></div>
```

### 动画 CSS 规范
```css
/* 有动画的元素 */
.my-element.animated {
  transition: all 0.3s ease;
}

/* 无动画模式下禁用 */
.no-animations .my-element.animated {
  transition: none !important;
}
```

## 📦 构建生产版本

### 构建步骤

1. **构建 React 应用**
```bash
npm run build
```

2. **打包 Electron 应用**
```bash
npm run build:electron
```

3. **输出**
- Windows: `release/Widget Idle Setup.exe`

## 🐛 常见问题

### Q: Electron 窗口无法打开
A: 检查 `electron/main.ts` 中的路径配置，确保开发/生产模式切换正确。

### Q: 样式没有应用
A: 确保导入了 CSS 文件，检查类名是否正确。

### Q: 状态更新不生效
A: Zustand 需要返回新对象才能触发更新，使用 `set()` 正确更新状态。

### Q: 大数字显示不正确
A: 检查 `BigNumberUtils.format()` 的逻辑，确保科学计数法计算正确。

## 📝 开发规范

### 代码风格
- 使用 TypeScript 严格模式
- 组件名使用 PascalCase
- 文件名与组件名一致
- CSS 类名使用 kebab-case

### 提交信息
- `feat:` 新功能
- `fix:` Bug 修复
- `style:` 样式调整
- `refactor:` 重构
- `docs:` 文档更新

### 组件设计原则
1. **单一职责**：每个组件只做一件事
2. **可复用**：通用组件抽离
3. **性能优化**：避免不必要的重渲染
4. **类型安全**：充分利用 TypeScript

## 🎯 下一步开发任务

根据 `MilestoneB_Development_Plan.md`：

### 第 2 周（当前）
- [ ] 完善点击按钮功能（余震效果）
- [ ] 实现商店 UI 和购买逻辑
- [ ] 完善小组件基础框架

### 第 3 周
- [ ] 完成设置系统功能
- [ ] 实现音效系统
- [ ] 完成统一动画管理器

### 第 4-5 周
- [ ] 开发时钟小组件
- [ ] 开发电量监测小组件
- [ ] 实现自动生产系统

## 📚 参考资料

- [Electron 文档](https://www.electronjs.org/docs)
- [React 文档](https://react.dev/)
- [Zustand 文档](https://github.com/pmndrs/zustand)
- [Vite 文档](https://vitejs.dev/)
- [新拟态设计指南](https://neumorphism.io/)

---

## 💡 提示

- 保持代码整洁和注释完整
- 经常测试游戏功能
- 记录遇到的问题和解决方案
- 遵循开发计划的时间线

祝开发顺利！🎉

