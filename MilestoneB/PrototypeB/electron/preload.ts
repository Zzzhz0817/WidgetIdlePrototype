import { contextBridge, ipcRenderer } from 'electron';

// 暴露给渲染进程的 API
contextBridge.exposeInMainWorld('electronAPI', {
  // 系统信息
  getBatteryLevel: () => ipcRenderer.invoke('get-battery-level'),
  
  // 窗口控制
  minimizeWindow: () => ipcRenderer.send('minimize-window'),
  closeWindow: () => ipcRenderer.send('close-window'),
  updateWindowHeight: (height: number) => ipcRenderer.send('update-window-height', height),
  
  // 存档系统
  saveGame: (data: any) => ipcRenderer.invoke('save-game', data),
  loadGame: () => ipcRenderer.invoke('load-game'),
  
  // 设置
  saveSettings: (settings: any) => ipcRenderer.invoke('save-settings', settings),
  loadSettings: () => ipcRenderer.invoke('load-settings'),
  
  // 窗口拖拽
  startDrag: (mouseX: number, mouseY: number) => ipcRenderer.send('start-drag', mouseX, mouseY),
  moveDrag: (mouseX: number, mouseY: number) => ipcRenderer.send('move-drag', mouseX, mouseY),
  endDrag: () => ipcRenderer.send('end-drag'),
});

// TypeScript 类型定义
export interface ElectronAPI {
  getBatteryLevel: () => Promise<number>;
  minimizeWindow: () => void;
  closeWindow: () => void;
  updateWindowHeight: (height: number) => void;
  saveGame: (data: any) => Promise<void>;
  loadGame: () => Promise<any>;
  saveSettings: (settings: any) => Promise<void>;
  loadSettings: () => Promise<any>;
  startDrag: (mouseX: number, mouseY: number) => void;
  moveDrag: (mouseX: number, mouseY: number) => void;
  endDrag: () => void;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

