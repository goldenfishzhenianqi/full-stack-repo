#!/bin/bash

# 后端开发启动脚本 - 自动清理端口并启动

echo "======================================"
echo "     离线记账本 - 后端服务"
echo "======================================"

# 清理占用 3000 端口的进程
echo "正在检查并清理 3000 端口..."
PORT_3000_PID=$(lsof -ti:3000 2>/dev/null)
if [ ! -z "$PORT_3000_PID" ]; then
    echo "发现占用 3000 端口的进程 (PID: $PORT_3000_PID)，正在清理..."
    kill -9 $PORT_3000_PID 2>/dev/null
    sleep 1
    echo "已清理端口"
else
    echo "3000 端口可用"
fi

echo ""
echo "正在启动后端服务..."
echo ""

# 启动服务
npm run dev