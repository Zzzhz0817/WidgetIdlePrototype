import { create } from 'zustand';
import widgetsConfig from '../config/widgets.json';
import upgradesConfig from '../config/upgrades.json';

// 大数字表示（科学计数法）
export interface BigNumber {
  mantissa: number; // 尾数 1.0 - 9.999...
  exponent: number; // 指数
}

// 小组件接口
export interface OwnedWidget {
  id: string;
  type: string;
  level: number;
  gridPosition: { row: number; col: number };
  totalProduced: number;
  specialUpgrades: string[]; // IDs of purchased special upgrades
}

// 游戏状态接口
interface GameState {
  // 货币系统
  widgets: BigNumber;
  totalWidgetsEarned: BigNumber;
  totalClicks: number;
  
  // 点击按钮
  clickLevel: number;
  clickValue: number;
  clickUpgrades: {
    aftershock: boolean;
    enhancedAftershock: boolean;
    expandedZone: boolean;
    rapidFire: boolean;
    globalClicking: boolean;
  };
  
  // 小组件
  ownedWidgets: OwnedWidget[];
  nextWidgetPosition: { row: number; col: number };
  
  // 生产统计
  widgetsPerSecond: number;
  lastUpdateTime: number;
  
  // UI 状态
  shopOpen: boolean;
  settingsOpen: boolean;
  
  // 设置
  settings: {
    audio: {
      musicVolume: number;
      sfxVolume: number;
    };
    visual: {
      animationsEnabled: boolean;
    };
    research: {
      totalTimeWithAnimations: number;
      totalTimeWithoutAnimations: number;
      switchCount: number;
      lastSwitchTime: number;
    };
  };
  
  // 动作
  addWidgets: (amount: BigNumber | number) => void;
  subtractWidgets: (amount: BigNumber | number) => boolean;
  canAfford: (cost: BigNumber | number) => boolean;
  click: () => void;
  toggleShop: () => void;
  toggleSettings: () => void;
  updateSettings: (settings: Partial<typeof GameState.prototype.settings>) => void;
  
  // 购买和升级
  purchaseWidget: (widgetType: string) => boolean;
  upgradeWidget: (widgetId: string) => boolean;
  upgradeClick: () => boolean;
  purchaseSpecialUpgrade: (upgradeId: string) => boolean;
  
  // 生产系统
  updateProduction: () => void;
  calculateWidgetsPerSecond: () => number;
  
  // 存档
  saveGame: () => Promise<void>;
  loadGame: () => Promise<void>;
}

// 大数字工具函数
export const BigNumberUtils = {
  // 创建大数字
  create: (value: number): BigNumber => {
    if (value === 0) return { mantissa: 0, exponent: 0 };
    const exponent = Math.floor(Math.log10(Math.abs(value)));
    const mantissa = value / Math.pow(10, exponent);
    return { mantissa, exponent };
  },
  
  // 转换为普通数字（仅用于显示小数值）
  toNumber: (bn: BigNumber): number => {
    return bn.mantissa * Math.pow(10, bn.exponent);
  },
  
  // 加法
  add: (a: BigNumber, b: BigNumber): BigNumber => {
    if (a.exponent === b.exponent) {
      return BigNumberUtils.create(
        BigNumberUtils.toNumber(a) + BigNumberUtils.toNumber(b)
      );
    }
    const aNum = BigNumberUtils.toNumber(a);
    const bNum = BigNumberUtils.toNumber(b);
    return BigNumberUtils.create(aNum + bNum);
  },
  
  // 减法
  subtract: (a: BigNumber, b: BigNumber): BigNumber => {
    const aNum = BigNumberUtils.toNumber(a);
    const bNum = BigNumberUtils.toNumber(b);
    return BigNumberUtils.create(Math.max(0, aNum - bNum));
  },
  
  // 比较：a >= b
  greaterOrEqual: (a: BigNumber, b: BigNumber): boolean => {
    if (a.exponent !== b.exponent) {
      return a.exponent > b.exponent;
    }
    return a.mantissa >= b.mantissa;
  },
  
  // 格式化显示（带颜色）
  format: (bn: BigNumber): { text: string; color: string } => {
    const colorLevel = Math.floor(bn.exponent / 6); // 每 6 个数量级换一次颜色
    const colors = ['red', 'orange', 'yellow', 'green', 'cyan', 'blue', 'purple'];
    const color = colors[Math.min(colorLevel, colors.length - 1)];
    
    const displayValue = bn.mantissa * Math.pow(10, bn.exponent % 6);
    const text = Math.floor(displayValue).toLocaleString('en-US');
    
    return { text, color };
  },
};

// 创建游戏状态 Store
export const useGameStore = create<GameState>((set, get) => ({
  // 初始状态
  widgets: { mantissa: 0, exponent: 0 },
  totalWidgetsEarned: { mantissa: 0, exponent: 0 },
  totalClicks: 0,
  
  clickLevel: 1,
  clickValue: 1,
  clickUpgrades: {
    aftershock: false,
    enhancedAftershock: false,
    expandedZone: false,
    rapidFire: false,
    globalClicking: false,
  },
  
  ownedWidgets: [],
  nextWidgetPosition: { row: 3, col: 0 }, // Start after fixed top rows
  
  widgetsPerSecond: 0,
  lastUpdateTime: Date.now(),
  
  shopOpen: false,
  settingsOpen: false,
  
  settings: {
    audio: {
      musicVolume: 0.7,
      sfxVolume: 0.8,
    },
    visual: {
      animationsEnabled: true,
    },
    research: {
      totalTimeWithAnimations: 0,
      totalTimeWithoutAnimations: 0,
      switchCount: 0,
      lastSwitchTime: Date.now(),
    },
  },
  
  // 动作实现
  addWidgets: (amount) => {
    const amountBN = typeof amount === 'number' ? BigNumberUtils.create(amount) : amount;
    set((state) => ({
      widgets: BigNumberUtils.add(state.widgets, amountBN),
      totalWidgetsEarned: BigNumberUtils.add(state.totalWidgetsEarned, amountBN),
    }));
  },
  
  subtractWidgets: (amount) => {
    const state = get();
    const amountBN = typeof amount === 'number' ? BigNumberUtils.create(amount) : amount;
    
    if (!BigNumberUtils.greaterOrEqual(state.widgets, amountBN)) {
      return false;
    }
    
    set({
      widgets: BigNumberUtils.subtract(state.widgets, amountBN),
    });
    return true;
  },
  
  canAfford: (cost) => {
    const state = get();
    const costBN = typeof cost === 'number' ? BigNumberUtils.create(cost) : cost;
    return BigNumberUtils.greaterOrEqual(state.widgets, costBN);
  },
  
  click: () => {
    const state = get();
    state.addWidgets(state.clickValue);
    set({ totalClicks: state.totalClicks + 1 });
    
    // TODO: 触发余震效果（如已解锁）
    // TODO: 播放音效
  },
  
  toggleShop: () => set((state) => ({ 
    shopOpen: !state.shopOpen,
    settingsOpen: false, // 关闭设置
  })),
  
  toggleSettings: () => set((state) => ({ 
    settingsOpen: !state.settingsOpen,
    shopOpen: false, // 关闭商店
  })),
  
  updateSettings: (newSettings) => {
    set((state) => {
      const updated = {
        settings: {
          ...state.settings,
          ...newSettings,
        },
      };
      
      // 如果动画设置发生变化，记录用于对比研究
      if (newSettings.visual?.animationsEnabled !== undefined &&
          newSettings.visual.animationsEnabled !== state.settings.visual.animationsEnabled) {
        const now = Date.now();
        const elapsed = now - state.settings.research.lastSwitchTime;
        
        if (state.settings.visual.animationsEnabled) {
          // 从开启切换到关闭
          updated.settings.research = {
            ...state.settings.research,
            totalTimeWithAnimations: state.settings.research.totalTimeWithAnimations + elapsed,
            switchCount: state.settings.research.switchCount + 1,
            lastSwitchTime: now,
          };
        } else {
          // 从关闭切换到开启
          updated.settings.research = {
            ...state.settings.research,
            totalTimeWithoutAnimations: state.settings.research.totalTimeWithoutAnimations + elapsed,
            switchCount: state.settings.research.switchCount + 1,
            lastSwitchTime: now,
          };
        }
      }
      
      return updated;
    });
    
    // 保存设置
    const state = get();
    if (window.electronAPI) {
      window.electronAPI.saveSettings(state.settings);
    }
  },
  
  saveGame: async () => {
    const state = get();
    const saveData = {
      version: '0.1.0',
      lastSaveTime: Date.now(),
      widgets: state.widgets,
      totalWidgetsEarned: state.totalWidgetsEarned,
      totalClicks: state.totalClicks,
      clickLevel: state.clickLevel,
      clickValue: state.clickValue,
      ownedWidgets: state.ownedWidgets,
      settings: state.settings,
    };
    
    if (window.electronAPI) {
      await window.electronAPI.saveGame(saveData);
    } else {
      // 开发环境使用 localStorage
      localStorage.setItem('widget-idle-save', JSON.stringify(saveData));
    }
  },
  
  loadGame: async () => {
    let saveData;
    
    if (window.electronAPI) {
      saveData = await window.electronAPI.loadGame();
    } else {
      // 开发环境使用 localStorage
      const saved = localStorage.getItem('widget-idle-save');
      if (saved) {
        saveData = JSON.parse(saved);
      }
    }
    
    if (saveData) {
      set({
        widgets: saveData.widgets,
        totalWidgetsEarned: saveData.totalWidgetsEarned,
        totalClicks: saveData.totalClicks,
        clickLevel: saveData.clickLevel,
        clickValue: saveData.clickValue,
        clickUpgrades: saveData.clickUpgrades || { 
          aftershock: false, 
          enhancedAftershock: false, 
          expandedZone: false, 
          rapidFire: false, 
          globalClicking: false 
        },
        ownedWidgets: (saveData.ownedWidgets || []).map((w: any) => ({
          ...w,
          specialUpgrades: w.specialUpgrades || []
        })),
        nextWidgetPosition: saveData.nextWidgetPosition || { row: 3, col: 0 },
        settings: saveData.settings,
      });
    }
  },
  
  // 购买小组件
  purchaseWidget: (widgetType: string) => {
    const state = get();
    const config = widgetsConfig.widgets.find(w => w.id === widgetType);
    
    if (!config) return false;
    
    // Check if this is the next widget in sequence
    const ownedCount = state.ownedWidgets.length;
    if (config.unlockOrder !== ownedCount + 1) return false;
    
    // Check if can afford
    if (!state.canAfford(config.initialCost)) return false;
    
    // Deduct cost
    if (!state.subtractWidgets(config.initialCost)) return false;
    
    // Create new widget
    const newWidget: OwnedWidget = {
      id: `${widgetType}_${Date.now()}`,
      type: widgetType,
      level: 1,
      gridPosition: { ...state.nextWidgetPosition },
      totalProduced: 0,
      specialUpgrades: [],
    };
    
    // Calculate next position
    const nextPos = { ...state.nextWidgetPosition };
    nextPos.col += config.gridSize.width;
    if (nextPos.col >= 4) {
      nextPos.col = 0;
      nextPos.row += 1;
    }
    
    set({
      ownedWidgets: [...state.ownedWidgets, newWidget],
      nextWidgetPosition: nextPos,
    });
    
    get().saveGame();
    return true;
  },
  
  // 升级小组件
  upgradeWidget: (widgetId: string) => {
    const state = get();
    const widget = state.ownedWidgets.find(w => w.id === widgetId);
    if (!widget) return false;
    
    const config = widgetsConfig.widgets.find(w => w.id === widget.type);
    if (!config) return false;
    
    // Calculate upgrade cost
    const cost = config.upgrades.basic.baseCost * Math.pow(config.upgrades.basic.costMultiplier, widget.level);
    
    if (!state.canAfford(cost)) return false;
    if (!state.subtractWidgets(cost)) return false;
    
    // Upgrade widget
    set({
      ownedWidgets: state.ownedWidgets.map(w =>
        w.id === widgetId ? { ...w, level: w.level + 1 } : w
      ),
    });
    
    get().saveGame();
    return true;
  },
  
  // 升级点击
  upgradeClick: () => {
    const state = get();
    const config = upgradesConfig.clickButton.basic;
    
    // Calculate cost
    const cost = config.baseCost * Math.pow(config.costMultiplier, state.clickLevel);
    
    if (!state.canAfford(cost)) return false;
    if (!state.subtractWidgets(cost)) return false;
    
    // Upgrade - click value formula: Level + 1
    const newLevel = state.clickLevel + 1;
    set({
      clickLevel: newLevel,
      clickValue: newLevel,
    });
    
    get().saveGame();
    return true;
  },
  
  // 购买特殊升级
  purchaseSpecialUpgrade: (upgradeId: string) => {
    const state = get();
    
    // Check click button special upgrades
    const clickSpecial = upgradesConfig.clickButton.special.find(u => u.id === upgradeId);
    if (clickSpecial) {
      if (state.clickLevel < clickSpecial.requiredLevel) return false;
      if (!state.canAfford(clickSpecial.cost)) return false;
      if (!state.subtractWidgets(clickSpecial.cost)) return false;
      
      // Apply upgrade
      const upgrades = { ...state.clickUpgrades };
      if (upgradeId === 'click_aftershock') upgrades.aftershock = true;
      if (upgradeId === 'click_enhanced_aftershock') upgrades.enhancedAftershock = true;
      if (upgradeId === 'click_expanded_zone') upgrades.expandedZone = true;
      if (upgradeId === 'click_rapid_fire') upgrades.rapidFire = true;
      if (upgradeId === 'click_global_clicking') upgrades.globalClicking = true;
      
      set({ clickUpgrades: upgrades });
      get().saveGame();
      return true;
    }
    
    // Check widget special upgrades
    for (const widget of state.ownedWidgets) {
      const config = widgetsConfig.widgets.find(w => w.id === widget.type);
      if (!config) continue;
      
      const specialUpgrade = config.upgrades.special.find((u: any) => u.id === upgradeId);
      if (specialUpgrade) {
        // Check requirements
        if (widget.level < specialUpgrade.requiredLevel) return false;
        if (widget.specialUpgrades.includes(upgradeId)) return false; // Already owned
        if (!state.canAfford(specialUpgrade.cost)) return false;
        if (!state.subtractWidgets(specialUpgrade.cost)) return false;
        
        // Apply upgrade
        set({
          ownedWidgets: state.ownedWidgets.map(w => 
            w.id === widget.id 
              ? { ...w, specialUpgrades: [...w.specialUpgrades, upgradeId] }
              : w
          )
        });
        
        get().calculateWidgetsPerSecond();
        get().saveGame();
        return true;
      }
    }
    
    return false;
  },
  
  // 自动生产系统
  updateProduction: () => {
    const state = get();
    const now = Date.now();
    const deltaTime = (now - state.lastUpdateTime) / 1000; // seconds
    
    if (deltaTime < 0.1) return; // Update at most 10 times per second
    
    // Calculate production
    const production = state.calculateWidgetsPerSecond();
    const produced = production * deltaTime;
    
    if (produced > 0) {
      state.addWidgets(produced);
      
      // Update individual widget stats
      set({
        ownedWidgets: state.ownedWidgets.map(widget => {
          const config = widgetsConfig.widgets.find(w => w.id === widget.type);
          if (!config) return widget;
          
          // Calculate production: Base WpS × Level × (2^special_upgrades)
          const specialMultiplier = Math.pow(2, widget.specialUpgrades.length);
          const widgetProduction = config.baseProduction * widget.level * specialMultiplier;
          const widgetProduced = widgetProduction * deltaTime;
          
          return {
            ...widget,
            totalProduced: widget.totalProduced + widgetProduced,
          };
        }),
        lastUpdateTime: now,
      });
    } else {
      set({ lastUpdateTime: now });
    }
  },
  
  // 计算每秒生产
  calculateWidgetsPerSecond: () => {
    const state = get();
    let total = 0;
    
    state.ownedWidgets.forEach(widget => {
      const config = widgetsConfig.widgets.find(w => w.id === widget.type);
      if (config) {
        // Calculate production: Base WpS × Level × (2^special_upgrades)
        const specialMultiplier = Math.pow(2, widget.specialUpgrades.length);
        const production = config.baseProduction * widget.level * specialMultiplier;
        total += production;
      }
    });
    
    set({ widgetsPerSecond: total });
    return total;
  },
}));
