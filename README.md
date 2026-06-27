# 目录结构：
```
    hk-node/  
        server.js # Express 后端（替代 main.go）  
        package.json # 后端依赖（express）  
        frontend/ # React前端（与原项目相同）  
        src/ # App.jsx / App.css / main.jsx / localCatalog.js  
        public/ # favicon.png / .glb 模型  
        package.json  
        vite.config.js  
        index.html
```

启动方式：

开发模式（后端 + 前端同时起）：

# 终端1：启动后端

cd ~/cyb/codding/hk-node && MINIMAX_API_KEY=xxx npm run dev

# 终端2：启动前端（代理到:3000）

cd ~/cyb/codding/hk-node/frontend && npm run dev

生产模式：  
 cd ~/cyb/codding/hk-node/frontend && npm run build # 构建到 ../static  
 cd ~/cyb/codding/hk-node && MINIMAX_API_KEY=xxx npm start

环境变量与原Go 版本一致：MINIMAX_API_KEY、ZHIHU_COOKIE、SITE_URL、PORT。
