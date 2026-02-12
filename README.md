# Wujie 微前端 Demo

本项目演示了使用 Wujie 微前端框架集成多个 Vue 应用的完整方案，包括 Vue 2.6 和 Vue 3 版本。

## 项目结构

```
wujie-demo/
├── pnpm-workspace.yaml          # Pnpm 工作区配置
└── packages/
    ├── vue2-cards/              # Vue 2.6 共享卡片组件库（vue-demi 跨版本兼容）
    │   ├── src/
    │   │   ├── Card.vue         # 卡片组件
    │   │   └── index.js         # 组件导出
    │   └── package.json
    │
    ├── vue2-app/                 # Vue 2.6 消费应用
    │   ├── src/
    │   │   ├── App.vue          # 应用入口
    │   │   └── main.js
    │   └── package.json
    │
    ├── vue3-app/                 # Vue 3 消费应用
    │   ├── src/
    │   │   ├── App.vue
    │   │   └── main.js
    │   └── package.json
    │
    ├── wujie-subapp/            # Wujie Vue 3 子应用
    │   ├── src/
    │   │   ├── App.vue
    │   │   └── main.js
    │   └── package.json
    │
    ├── wujie-subapp-vue2/       # Wujie Vue 2.6 子应用（带传参）
    │   ├── src/
    │   │   ├── App.vue
    │   │   ├── main.js
    │   │   └── components/
    │   │       └── RemoteCard.vue  # 可接收参数的远程组件
    │   └── package.json
    │
    └── wujie-host/              # Wujie 主应用
        ├── src/
        │   ├── App.vue          # 主应用入口（含参数控制面板）
        │   ├── main.js
        │   └── components/
        │       └── LocalCard.vue
        └── package.json
```

## 快速开始

### 环境要求

- Node.js >= 16.0.0
- pnpm >= 8.0.0

### 安装依赖

```bash
# 在项目根目录执行
pnpm install
```

## 启动方式

### 前置要求

确保已安装依赖：
```bash
pnpm install
```

### 方式一：批量启动所有应用（推荐）

一键启动主应用 + 所有子应用：
```bash
pnpm dev
```

### 方式二：单独启动

分别启动每个应用：

```bash
# 启动 Wujie 主应用（端口 4000）
pnpm dev:host

# 启动 Wujie Vue 3 子应用（端口 4002）
pnpm dev:subapp

# 启动 Wujie Vue 2.6 子应用（端口 8082）
pnpm dev:subapp-vue2
```

### 停止所有服务

```bash
pnpm stop
```

### 访问地址

| 应用 | 地址 |
|------|------|
| Wujie 主应用 | http://localhost:4000 |
| Wujie Vue 3 子应用 | http://localhost:4002 |
| Wujie Vue 2.6 子应用 | http://localhost:8082 |

## 包结构与依赖关系

```
wujie-demo/
├── pnpm-workspace.yaml          # 工作区配置
├── package.json                 # 根目录脚本
└── packages/
    ├── vue2-cards/              # 📦 共享组件库
    │   ├── src/
    │   │   ├── Card.vue         # 卡片组件
    │   │   └── index.js         # 导出入口
    │   └── package.json
    │
    ├── vue2-app/                # 🔧 Vue 2.6 独立应用
    │   ├── src/
    │   │   ├── App.vue
    │   │   └── main.js
    │   └── package.json
    │
    ├── vue3-app/                # 🔧 Vue 3 独立应用
    │   ├── src/
    │   │   ├── App.vue
    │   │   └── main.js
    │   └── package.json
    │
    ├── wujie-subapp/            # 🚀 Wujie Vue 3 子应用
    │   ├── src/
    │   │   ├── App.vue
    │   │   └── main.js          # Wujie 生命周期入口
    │   └── package.json
    │
    ├── wujie-subapp-vue2/       # 🚀 Wujie Vue 2.6 子应用
    │   ├── src/
    │   │   ├── App.vue
    │   │   ├── main.js          # Wujie 生命周期入口
    │   │   └── components/
    │   │       └── RemoteCard.vue
    │   └── package.json
    │
    └── wujie-host/              # 🏠 Wujie 主应用
        ├── src/
        │   ├── App.vue          # 主应用入口
        │   ├── main.js
        │   └── components/
        │       └── LocalCard.vue
        └── package.json
```

### 模块关联图

```
┌─────────────────────────────────────────────────────────────────┐
│                      wujie-demo (Monorepo)                      │
└─────────────────────────────────────────────────────────────────┘
                                 │
         ┌───────────────────────┼───────────────────────┐
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐
│   vue2-cards    │   │    vue2-app     │   │    vue3-app     │
│   (共享组件库)    │   │  (Vue 2.6 应用)  │   │  (Vue 3 应用)    │
│                 │   │                 │   │                 │
│ 被 vue2-app     │   │ 独立运行         │   │ 独立运行         │
│ 和 vue3-app     │   │ 使用 vue2-cards │   │ 使用 vue2-cards │
│ 引用为依赖       │   │                 │   │                 │
└─────────────────┘   └─────────────────┘   └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                        wujie-host (主应用)                       │
│                        http://localhost:4000                     │
│                                                                 │
│  ┌─────────────────────┐  ┌─────────────────────┐              │
│  │  LocalCard (本地)    │  │  WujieVue 容器       │              │
│  │                     │  │                     │              │
│  │  直接渲染           │  │  嵌入子应用          │              │
│  └─────────────────────┘  └─────────────────────┘              │
└─────────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
              ┌──────────────────┴──────────────────┐
              │                                      │
              ▼                                      ▼
┌─────────────────────────────┐   ┌─────────────────────────────┐
│    wujie-subapp (Vue 3)     │   │   wujie-subapp-vue2 (Vue 2)  │
│    端口: 4002                │   │    端口: 8082                 │
│                             │   │                             │
│  被主应用通过 iframe 加载    │   │  被主应用通过 iframe 加载     │
│                             │   │                             │
│  mount() 接收主应用传参      │   │  mount() 接收主应用传参       │
└─────────────────────────────┘   └─────────────────────────────┘
```

### 依赖说明

| 包名 | 类型 | 依赖 | 说明 |
|------|------|------|------|
| `vue2-cards` | 共享组件库 | vue, vue-demi | 提供跨版本兼容的 Card 组件 |
| `vue2-app` | 独立应用 | vue, vue2-cards | Vue 2.6 消费组件库 |
| `vue3-app` | 独立应用 | vue, vue2-cards | Vue 3 消费组件库 |
| `wujie-host` | 主应用 | vue, wujie-vue3 | 微前端容器，集成子应用 |
| `wujie-subapp` | 子应用 | vue, wujie-vue3 | Vue 3 子应用，可被主应用加载 |
| `wujie-subapp-vue2` | 子应用 | vue, vue-router, wujie-vue2 | Vue 2.6 子应用，支持路由和传参 |

### 工作区特性

使用 pnpm workspace 实现：
- **跨包引用**：`vue2-cards` 通过 `workspace:*` 被其他包引用
- ** hoisting**：根目录安装共享依赖
- **并行开发**：各包可独立开发和测试

## 测试使用说明

### 1. Wujie 主应用测试

访问：http://localhost:4000

#### 功能一：本地组件展示
- 页面左侧显示 LocalCard 组件（Vue 3 本地组件）

#### 功能二：Vue 2.6 子应用（带传参）
- 页面右侧显示 Vue 2.6 远程组件
- **参数控制面板**：
  - 标题：可修改卡片标题
  - 内容：可修改卡片内容
  - 计数：可修改初始计数值
  - 用户名：可修改用户名称
  - 角色：可选择管理员/编辑者/浏览者
- 修改参数后，远程组件会实时更新

#### 功能三：Vue 3 子应用
- 显示 Vue 3 子应用内容

### 2. Wujie 传参机制

#### 主应用 → 子应用传参

```vue
<template>
  <WujieVue
    width="100%"
    height="350px"
    name="subapp-vue2"
    url="http://localhost:8082/"
    :attrs="vue2Params"    <!-- 传递参数对象 -->
    :sync="true"           <!-- 同步状态 -->
  />
</template>

<script setup>
const vue2Params = reactive({
  title: 'Wujie 传参卡片',
  content: '内容描述',
  count: 10,
  userInfo: {
    name: '张三',
    role: 'admin'
  },
  isHighlight: true
})
</script>
```

#### 子应用接收参数

```javascript
// main.js
export async function mount({ data }) {
  // data 包含所有 attrs 传递的属性
  const wujieData = data || {}
  console.log('Received from host:', wujieData)
  
  // 将数据传递给 Vue 实例
  new Vue({
    data: { wujieData },
    render: h => h(App)
  }).$mount('#app')
}
```

### 3. 组件通信

#### 子应用向父应用发送事件

```vue
<!-- RemoteCard.vue -->
<template>
  <div>
    <button @click="handleClick">通知父应用</button>
  </div>
</template>

<script>
export default {
  methods: {
    handleClick() {
      this.$emit('click', {
        timestamp: Date.now(),
        source: 'Vue2.6 RemoteCard'
      })
    }
  }
}
</script>
```

### 4. 组件库使用

#### 在 Vue 2.6 项目中使用

```javascript
// vue2-app/src/App.vue
<template>
  <div>
    <Card title="Vue 2.6 卡片" content="这是卡片内容" />
  </div>
</template>

<script>
import { Card } from 'vue2-cards'

export default {
  components: { Card }
}
</script>
```

#### 在 Vue 3 项目中使用

```javascript
// vue3-app/src/App.vue
<template>
  <div>
    <Card title="Vue 3 卡片" content="这是卡片内容" />
  </div>
</template>

<script setup>
import { Card } from 'vue2-cards'
</script>
```

## 构建部署

### 构建所有应用

```bash
# 构建所有包
pnpm -r build

# 或单独构建
pnpm --filter wujie-host build
pnpm --filter wujie-subapp build
pnpm --filter wujie-subapp-vue2 build
pnpm --filter vue2-cards build
```

### 构建产物

构建完成后，各应用的产物在 `dist/` 目录：

```
packages/wujie-host/dist/          # 主应用
packages/wujie-subapp/dist/        # Vue 3 子应用
packages/wujie-subapp-vue2/dist/   # Vue 2.6 子应用
```

### 部署注意事项

1. **子应用部署**：需要将子应用部署到可访问的 URL
2. **跨域配置**：确保子应用支持跨域访问
3. **路径处理**：生产环境可能需要配置 base path

示例 Nginx 配置：

```nginx
server {
    listen 80;
    
    # 主应用
    location / {
        root /var/www/wujie-host/dist;
        try_files $uri $uri/ /index.html;
    }
    
    # Vue 3 子应用
    location /subapp/ {
        proxy_pass http://localhost:4002/;
    }
    
    # Vue 2.6 子应用
    location /subapp-vue2/ {
        proxy_pass http://localhost:8082/;
    }
}
```

## 开发规范

### 添加新组件

1. 在对应包的 `src/components/` 目录下创建组件
2. 导出组件（如果是共享组件库）

```javascript
// packages/vue2-cards/src/index.js
import Card from './Card.vue'

export { Card }
export default { Card }
```

### 添加新子应用

1. 创建新包目录
2. 配置 `vite.config.js`
3. 实现 Wujie 生命周期

```javascript
// src/main.js
export async function bootstrap() {
  console.log('subapp bootstrap')
}

export async function mount({ data }) {
  // 接收主应用传递的数据
}

export async function unmount({ vm }) {
  // 清理资源
}
```

## 常见问题

### Q1: 子应用加载失败？

检查：
1. 子应用是否正在运行
2. URL 是否正确
3. 端口是否正确

### Q2: 传参不生效？

检查：
1. 是否使用了 `:attrs` 而不是 `attrs`
2. 参数是否为响应式数据
3. 子应用是否正确接收 data 参数

### Q3: 样式污染？

Wujie 默认使用 iframe 沙箱，样式是隔离的。如需共享样式，使用 `:WujieVue` 的 `cssIsolation` 属性。

## 技术栈

- **pnpm**: 包管理器
- **Vite**: 构建工具
- **Vue 2.6**: 前端框架
- **Vue 3**: 前端框架
- **Wujie**: 微前端框架
- **vue-demi**: Vue 2/3 兼容层

## License

MIT
