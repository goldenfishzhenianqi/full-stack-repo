#!/bin/bash

# 离线记账本 - 一键启动脚本

echo "======================================"
echo "     离线记账本 - 启动服务"
echo "======================================"

# 获取脚本所在目录
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_DIR="$( dirname "$SCRIPT_DIR" )"

# 进入项目目录
cd "$PROJECT_DIR"

# 检查后端依赖
if [ ! -d "backend/node_modules" ]; then
    echo "正在安装后端依赖..."
    cd backend
    npm install
    cd ..
fi

# 检查前端依赖
if [ ! -d "frontend/node_modules" ]; then
    echo "正在安装前端依赖..."
    cd frontend
    npm install
    cd ..
fi

echo ""
echo "正在启动服务..."
echo ""

# 启动后端
echo "[后端] 启动 Node.js API 服务..."
cd backend
npm run dev &
BACKEND_PID=$!
cd ..

# 等待后端启动
sleep 3

# 启动前端
echo "[前端] 启动 Umi 开发服务器..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "======================================"
echo "     服务已启动"
echo "======================================"
echo ""
echo "后端 API:  http://localhost:3000"
echo "前端应用：http://localhost:8000"
echo ""
echo "按 Ctrl+C 停止所有服务"
echo ""

# 等待用户中断
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; echo '服务已停止'; exit" INT

# 等待子进程
wait