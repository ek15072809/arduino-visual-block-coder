@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion
@echo Arduino Visual Programming Tool Ver.19.0.0 for Windows
@echo Copyright (C) 2025 ek15072809
@echo.

echo 起動完了！

@echo.

node server.js

:keep_open
ping -n 60 127.0.0.1 >nul
goto keep_open

endlocal