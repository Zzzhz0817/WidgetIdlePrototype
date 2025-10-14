import { app, BrowserWindow, screen, ipcMain } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import * as os from 'os';

let mainWindow: BrowserWindow | null = null;

// 获取用户数据目录
const userDataPath = app.getPath('userData');
const saveFilePath = path.join(userDataPath, 'save_data.json');
const settingsFilePath = path.join(userDataPath, 'settings.json');

function createWindow() {
  const { width: screenWidth, height: screenHeight } = screen.getPrimaryDisplay().workAreaSize;
  
  // 计算窗口尺寸：屏幕宽度的 1/5
  const windowWidth = Math.floor(screenWidth / 5);
  const windowHeight = windowWidth; // 初始 1:1 比例
  
  // 计算窗口位置：右上角
  const windowX = screenWidth - windowWidth - 20;
  const windowY = 50;

  mainWindow = new BrowserWindow({
    width: windowWidth,
    height: windowHeight,
    x: windowX,
    y: windowY,
    minWidth: 300,
    minHeight: 300,
    maxHeight: Math.floor(windowWidth * 3.5), // 最大高度：7:2 比例
    frame: false, // 无边框
    transparent: false,
    alwaysOnTop: true, // 置顶
    resizable: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  // 加载应用
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools(); // 开发模式下打开开发工具
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // 保存窗口位置
  mainWindow.on('moved', () => {
    if (mainWindow) {
      const [x, y] = mainWindow.getPosition();
      // TODO: 保存到配置文件
      console.log('Window moved to:', x, y);
    }
  });
}

// 当 Electron 完成初始化时创建窗口
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// 所有窗口关闭时退出应用（除了 macOS）
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// 拖拽状态
let isDragging = false;
let dragStartWindowPos = { x: 0, y: 0 };
let dragStartMousePos = { x: 0, y: 0 };
let dragWindowSize = { width: 0, height: 0 };

// IPC 处理程序
ipcMain.handle('get-battery-level', async () => {
  // 在 Electron 中没有直接的 API，返回模拟数据
  // 实际应用中需要使用 node 模块或系统调用
  return 0.5; // 50%
});

ipcMain.on('minimize-window', () => {
  if (mainWindow) {
    mainWindow.minimize();
  }
});

ipcMain.on('close-window', () => {
  if (mainWindow) {
    mainWindow.close();
  }
});

ipcMain.on('update-window-height', (_event, height: number) => {
  if (mainWindow) {
    const [width] = mainWindow.getSize();
    const maxHeight = Math.floor(width * 3.5);
    const finalHeight = Math.min(height, maxHeight);
    mainWindow.setSize(width, finalHeight);
  }
});

// 存档系统
ipcMain.handle('save-game', async (_event, data: any) => {
  try {
    fs.writeFileSync(saveFilePath, JSON.stringify(data, null, 2));
    return { success: true };
  } catch (error) {
    console.error('Save game error:', error);
    return { success: false, error };
  }
});

ipcMain.handle('load-game', async () => {
  try {
    if (fs.existsSync(saveFilePath)) {
      const data = fs.readFileSync(saveFilePath, 'utf-8');
      return JSON.parse(data);
    }
    return null;
  } catch (error) {
    console.error('Load game error:', error);
    return null;
  }
});

// 设置系统
ipcMain.handle('save-settings', async (_event, settings: any) => {
  try {
    fs.writeFileSync(settingsFilePath, JSON.stringify(settings, null, 2));
    return { success: true };
  } catch (error) {
    console.error('Save settings error:', error);
    return { success: false, error };
  }
});

ipcMain.handle('load-settings', async () => {
  try {
    if (fs.existsSync(settingsFilePath)) {
      const data = fs.readFileSync(settingsFilePath, 'utf-8');
      return JSON.parse(data);
    }
    return null;
  } catch (error) {
    console.error('Load settings error:', error);
    return null;
  }
});

// 窗口拖拽
ipcMain.on('start-drag', (_event, mouseX: number, mouseY: number) => {
  if (mainWindow) {
    isDragging = true;
    const [windowX, windowY] = mainWindow.getPosition();
    const [width, height] = mainWindow.getSize();
    dragStartWindowPos = { x: windowX, y: windowY };
    dragStartMousePos = { x: mouseX, y: mouseY };
    dragWindowSize = { width, height };
  }
});

ipcMain.on('move-drag', (_event, mouseX: number, mouseY: number) => {
  if (mainWindow && isDragging) {
    const deltaX = mouseX - dragStartMousePos.x;
    const deltaY = mouseY - dragStartMousePos.y;
    const newX = dragStartWindowPos.x + deltaX;
    const newY = dragStartWindowPos.y + deltaY;
    
    // 同时设置位置和大小，确保大小不变
    mainWindow.setBounds({
      x: newX,
      y: newY,
      width: dragWindowSize.width,
      height: dragWindowSize.height
    }, false); // false = don't animate
  }
});

ipcMain.on('end-drag', () => {
  isDragging = false;
});

