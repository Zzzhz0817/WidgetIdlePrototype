@echo off
echo ========================================
echo   Widget Idle - 启动脚本
echo ========================================
echo.

echo [1/2] 编译 Electron TypeScript 文件...
call npm run build:electron-dev

if %errorlevel% neq 0 (
    echo.
    echo ❌ 编译失败！请检查错误信息。
    pause
    exit /b 1
)

echo.
echo ✅ 编译成功！
echo.
echo [2/2] 启动开发服务器...
echo.
call npm run dev

pause

