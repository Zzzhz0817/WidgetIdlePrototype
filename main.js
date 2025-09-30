const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// 读取数值配置表
const balancePath = path.join(__dirname, 'balance.json');
let balanceConfig = null;
try {
  const raw = fs.readFileSync(balancePath, 'utf-8');
  balanceConfig = JSON.parse(raw);
} catch (err) {
  console.error('Failed to read balance.json:', err);
  balanceConfig = {
    click: { maxLevel: 1, levels: [{ level: 1, value: 1, cost: null }] },
    clock: { maxLevel: 1, levels: [{ level: 1, value: 1, cost: null }] },
    moon: { maxLevel: 1, levels: [{ level: 1, value: 0.1, cost: null }] },
    pomodoro: { maxLevel: 1, levels: [{ level: 1, value: 0.5, cost: null }] }
  };
}

let counterWindow = null;
let storeWindow = null;
let currentWidgets = 0; // 全局 Widgets 计数

// 根据 balanceConfig 构造初始升级状态
function buildInitialUpgradeStates() {
  const result = {};
  for (const key of Object.keys(balanceConfig)) {
    const cfg = balanceConfig[key];
    const levelEntry = cfg.levels.find(l => l.level === 1) || cfg.levels[0];
    const nextLevelEntry = cfg.levels.find(l => l.level === 2) || cfg.levels[1];
    result[key] = {
      level: 1,
      value: levelEntry ? levelEntry.value : 0,
      nextCost: levelEntry ? levelEntry.cost : null,
      maxLevel: cfg.maxLevel || (cfg.levels ? cfg.levels.length : 1)
    };
    // 若 level 1 的 cost 表示购买到 2 级的费用；若为空则视为满级无法升级
    if (typeof result[key].nextCost === 'undefined') {
      result[key].nextCost = nextLevelEntry ? nextLevelEntry.cost : null;
    }
  }
  return result;
}

let upgradeStates = buildInitialUpgradeStates();

let pomodoroWindow = null;

function createClockWindow () {
  const mainWindow = new BrowserWindow({
    width: 250, // 调整宽度以适应新样式
    height: 120, // 调整高度以适应新样式
    frame: false, // 无边框
    transparent: true, // 透明背景
    alwaysOnTop: true, // 保持在最上层
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
      contextIsolation: false,
    }
  });

  mainWindow.loadFile('index.html');

  // Open the DevTools.
  // mainWindow.webContents.openDevTools();
}

function createCounterWindow() {
  counterWindow = new BrowserWindow({
    width: 200, // 计数器窗口的宽度
    height: 150, // 计数器窗口的高度
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    x: 300, // 可以在这里设置初始位置，避免与时间组件重叠
    y: 100,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
      contextIsolation: false,
    }
  });

  counterWindow.loadFile('counter.html');
}

function createMoonPhaseWindow() {
  const moonPhaseWindow = new BrowserWindow({
    width: 150, // 月相窗口的宽度
    height: 150, // 月相窗口的高度
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    x: 550, // 初始位置，避免重叠
    y: 100,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
      contextIsolation: false,
    }
  });

  moonPhaseWindow.loadFile('moonphase.html');
}

function createStoreWindow() {
  if (storeWindow) {
    storeWindow.focus();
    return;
  }

  storeWindow = new BrowserWindow({
    width: 400,
    height: 600,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    x: 800,
    y: 100,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
      contextIsolation: false,
    }
  });

  storeWindow.loadFile('store.html');

  storeWindow.on('closed', () => {
    storeWindow = null;
  });
}

function createPomodoroWindow() {
  pomodoroWindow = new BrowserWindow({
    width: 200, // 番茄钟窗口的宽度
    height: 250, // 番茄钟窗口的高度
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    x: 1000, // 初始位置，避免重叠
    y: 100,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
      contextIsolation: false,
    }
  });

  pomodoroWindow.loadFile('pomodoro.html');

  pomodoroWindow.on('closed', () => {
    pomodoroWindow = null;
  });
}

// IPC 处理程序，接收来自渲染进程的计数增加请求
ipcMain.on('increment-counter', (event, value) => {
  currentWidgets += value;
  if (counterWindow) {
    counterWindow.webContents.send('update-counter', value);
    counterWindow.webContents.send('update-total-widgets', currentWidgets); // 发送总 widgets 数量
  }
  if (storeWindow) {
    storeWindow.webContents.send('update-total-widgets', currentWidgets); // 发送总 widgets 数量
  }
});

// IPC 处理程序，用于打开商店窗口
ipcMain.on('open-store', () => {
  createStoreWindow();
});

// IPC 处理程序，用于商店获取升级状态
ipcMain.on('get-upgrade-status', (event) => {
  event.sender.send('upgrade-status', upgradeStates);
  event.sender.send('update-total-widgets', currentWidgets); // 发送当前 widgets 数量给商店
});

// IPC 处理程序，用于处理商店购买升级请求
ipcMain.on('buy-upgrade', (event, type) => {
  if (!upgradeStates[type]) return;

  const upgrade = upgradeStates[type];

  // 已满级或无下一级费用
  if (upgrade.level >= upgrade.maxLevel || upgrade.nextCost == null) {
    return;
  }

  if (currentWidgets >= upgrade.nextCost) {
    currentWidgets -= upgrade.nextCost; // 扣除 Widgets

    // 进入下一级
    const cfg = balanceConfig[type];
    const nextLevel = upgrade.level + 1;
    const nextEntry = cfg.levels.find(l => l.level === nextLevel);
    upgrade.level = nextLevel;
    upgrade.value = nextEntry ? nextEntry.value : upgrade.value;
    const afterNextEntry = cfg.levels.find(l => l.level === nextLevel + 1);
    upgrade.nextCost = afterNextEntry ? afterNextEntry.cost : null;

    // 通知商店页面更新显示和总 Widgets 数量
    if (storeWindow) {
      storeWindow.webContents.send('upgrade-status', upgradeStates);
      storeWindow.webContents.send('update-total-widgets', currentWidgets);
    }

    // 通知计数器更新其点击值
    if (type === 'click' && counterWindow) {
      counterWindow.webContents.send('update-click-value', upgrade.value);
    }

    // 广播升级后的产出值给所有窗口，确保它们更新自己的产出率
    BrowserWindow.getAllWindows().forEach(win => {
      win.webContents.send('update-upgrade-values', upgradeStates);
    });
  } else {
    // 通知商店 Widgets 不足
    if (storeWindow) {
      storeWindow.webContents.send('insufficient-widgets');
    }
  }
});

// IPC 处理程序，用于获取初始点击值
ipcMain.handle('get-initial-click-value', () => {
  return upgradeStates.click.value;
});

// IPC 处理程序，用于获取初始时钟产出值
ipcMain.handle('get-initial-clock-value', () => {
  return upgradeStates.clock.value;
});

// IPC 处理程序，用于获取初始月相产出值
ipcMain.handle('get-initial-moon-value', () => {
  return upgradeStates.moon.value;
});

// IPC 处理程序，用于获取当前 Widgets 数量
ipcMain.handle('get-current-widgets', () => {
  return currentWidgets;
});

// IPC 处理程序，用于获取初始番茄钟产出值
ipcMain.handle('get-initial-pomodoro-value', () => {
  return upgradeStates.pomodoro.value;
});

// IPC 处理程序，用于番茄钟开始专注模式
ipcMain.on('pomodoro-start-focus', (event, rewardValue) => {
    // 这里可以处理一些主进程的逻辑，例如记录专注时长
    // 当前只是简单地存储奖励值，等待请求
    if (pomodoroWindow) {
        pomodoroWindow.rewardValue = rewardValue;
    }
});

// IPC 处理程序，用于番茄钟结束专注模式
ipcMain.on('pomodoro-end-focus', () => {
    // 专注模式结束，可以通知番茄钟准备奖励
    if (pomodoroWindow) {
        pomodoroWindow.webContents.send('pomodoro-ready-for-reward');
    }
});

// IPC 处理程序，用于番茄钟请求奖励
ipcMain.on('pomodoro-request-reward', () => {
    if (pomodoroWindow && pomodoroWindow.rewardValue) {
        currentWidgets += pomodoroWindow.rewardValue;
        // 通知计数器和商店更新 Widgets 数量
        if (counterWindow) {
            counterWindow.webContents.send('update-total-widgets', currentWidgets);
        }
        if (storeWindow) {
            storeWindow.webContents.send('update-total-widgets', currentWidgets);
        }
        pomodoroWindow.rewardValue = 0; // 重置奖励值
    }
});

app.whenReady().then(() => {
  createClockWindow();
  createCounterWindow();
  createMoonPhaseWindow();
  createPomodoroWindow(); // 创建番茄钟窗口
  // createStoreWindow(); // 暂时不自动打开商店，通过按钮打开

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createClockWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
