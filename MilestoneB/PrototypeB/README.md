# Widget Idle

一款桌面放置游戏，结合功能性小组件。

## 技术栈

- **Electron** - 桌面应用框架
- **React** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Zustand** - 状态管理

## 开发环境设置

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

这将同时启动：
- Vite 开发服务器（React 热重载）
- Electron 应用

### 构建生产版本

```bash
npm run build
npm run build:electron
```

生产版本将输出到 `release` 文件夹。

## 项目结构

```
PrototypeB/
├── electron/              # Electron 主进程和 preload
│   ├── main.ts           # 主进程入口
│   └── preload.ts        # 预加载脚本
├── src/                  # React 应用源码
│   ├── components/       # React 组件
│   ├── store/           # Zustand 状态管理
│   ├── App.tsx          # 主应用组件
│   ├── App.css          # 应用样式
│   ├── main.tsx         # React 入口
│   └── index.css        # 全局样式（新拟态风格）
├── index.html           # HTML 入口
├── package.json         # 项目配置
├── tsconfig.json        # TypeScript 配置
└── vite.config.ts       # Vite 配置
```

## 核心功能

### 已实现（第 1 阶段）

✅ **窗口系统**
- 无边框圆角窗口
- 窗口置顶
- 自动定位到屏幕右上角
- 窗口尺寸：屏幕宽度的 1/5

✅ **货币系统**
- 大数字支持（最大 10^42）
- 颜色进阶显示（红→橙→黄→绿→青→蓝→紫）
- 科学计数法存储

✅ **点击按钮系统**
- 基础点击功能
- 点击统计
- 新拟态风格 UI

✅ **设置系统**
- 音乐音量控制
- 音效音量控制
- 动态效果开关
- 对比研究数据记录

✅ **UI 基础**
- 新拟态（Neumorphism）设计风格
- 网格布局系统框架
- 商店菜单框架
- 设置菜单

✅ **存档系统基础**
- 自动保存（每 30 秒）
- 本地存储支持

### 待实现

⏳ **小组件系统**（第 4-5 周）
- 时钟 (1×1)
- 电量监测 (1×1)
- 番茄钟 (2×2)
- 待办清单 (2×2)
- 小恐龙跑酷 (1×3)

⏳ **商店系统**（第 3 周）
- 购买新组件
- 基础升级
- 特殊升级
- 全局升级

⏳ **点击按钮升级**（第 7 周）
- 余震效果
- 扩大点击区域
- 键盘输入支持
- 等等...

## 开发计划

详细开发计划请参阅 `MilestoneB_Development_Plan.md`

当前进度：**第 1 阶段完成**（基础框架）

## 对比研究功能

游戏包含动态效果开关，用于研究动画对用户体验的影响：

- **开启**：所有动画和过渡效果正常播放
- **关闭**：跳过所有视觉动画，直接显示最终状态

研究数据自动记录在设置中。

## 新拟态设计风格

游戏采用新拟态（Neumorphism）设计风格：

- **背景色**: #E0E5EC（浅灰蓝）
- **阴影**: 双层阴影创造浮雕效果
- **圆角**: 柔和的圆角设计
- **按钮**: 凸起/凹陷效果

## 调试

开发模式下会自动打开 DevTools。

可以在 `electron/main.ts` 中修改：
```typescript
mainWindow.webContents.openDevTools();
```

## 许可证

MIT

