#!/bin/bash

# API 测试脚本

BASE_URL="http://localhost:3000/api"

echo "======================================"
echo "     离线记账本 API 测试"
echo "======================================"
echo ""

# 测试健康检查
echo "1. 测试健康检查..."
curl -s "$BASE_URL/health" | jq .
echo ""

# 获取分类列表
echo "2. 获取分类列表..."
curl -s "$BASE_URL/categories" | jq '.data | length'
echo "   (应返回分类数量)"
echo ""

# 获取支出分类
echo "3. 获取支出分类..."
curl -s "$BASE_URL/categories?type=expense" | jq '.data[].name'
echo ""

# 获取收入分类
echo "4. 获取收入分类..."
curl -s "$BASE_URL/categories?type=income" | jq '.data[].name'
echo ""

# 创建测试账单
echo "5. 创建测试账单..."
curl -s -X POST "$BASE_URL/bills" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "expense",
    "amount": 50.00,
    "category_id": 1,
    "note": "测试账单 - 午餐",
    "bill_date": "2024-01-15"
  }' | jq '.data'
echo ""

# 获取账单列表
echo "6. 获取账单列表..."
curl -s "$BASE_URL/bills" | jq '.data'
echo ""

# 获取统计概览
echo "7. 获取统计概览..."
curl -s "$BASE_URL/stats/summary" | jq '.data'
echo ""

# 获取分类统计
echo "8. 获取分类统计..."
curl -s "$BASE_URL/stats/by-category?type=expense" | jq '.data'
echo ""

echo "======================================"
echo "     测试完成"
echo "======================================"