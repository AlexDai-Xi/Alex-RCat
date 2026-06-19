// 底部导航栏功能
function setupNavigation() {
    // 获取当前页面的路径
    const currentPath = window.location.pathname;
    
    // 获取当前页面文件名
    const currentFileName = currentPath.split('/').pop() || 'index.html';
    
    // 导航项 - 只在首页、计时器、设置页面显示导航栏
    const navItems = {
        'index.html': 'home',
        'client.html': 'timer',
        'settings.html': 'settings'
    };
    
    // 检查是否需要显示导航栏（注册和登录页面不显示）
    if (!navItems[currentFileName]) {
        return;
    }
    
    // 添加导航栏到页面底部
    const navBar = `
        <div class="bottom-nav">
            <a href="index.html" class="nav-item ${navItems[currentPath] === 'home' ? 'active' : ''}">
                <div class="nav-icon">🏠</div>
                <div class="nav-text">首页</div>
            </a>
            <a href="client.html" class="nav-item ${navItems[currentPath] === 'timer' ? 'active' : ''}">
                <div class="nav-icon">⏰</div>
                <div class="nav-text">计时器</div>
            </a>
            <a href="settings.html" class="nav-item ${navItems[currentPath] === 'settings' ? 'active' : ''}">
                <div class="nav-icon">⚙️</div>
                <div class="nav-text">设置</div>
            </a>
        </div>
        <style>
            /* 底部导航栏样式 */
            .bottom-nav {
                position: fixed;
                bottom: 0;
                left: 0;
                right: 0;
                background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
                display: flex;
                justify-content: space-around;
                padding: 5px 0;
                box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
                z-index: 1000;
            }
            
            .nav-item {
                display: flex;
                flex-direction: column;
                align-items: center;
                color: white;
                text-decoration: none;
                padding: 5px;
                transition: all 0.3s;
                flex: 1;
            }
            
            .nav-item:hover {
                background: rgba(255, 255, 255, 0.1);
            }
            
            .nav-item.active {
                color: #4facfe;
            }
            
            .nav-icon {
                font-size: 20px;
                margin-bottom: 2px;
            }
            
            .nav-text {
                font-size: 10px;
                font-weight: 600;
            }
            
            /* 主内容区域添加底部边距，避免被导航栏遮挡 */
            body {
                padding-bottom: 55px;
            }
            
            /* 容器添加底部边距 */
            .container {
                margin-bottom: 65px;
            }
        </style>
    `;
    
    // 添加导航栏到页面
    document.body.insertAdjacentHTML('beforeend', navBar);
}

// 页面加载时设置导航栏
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupNavigation);
} else {
    setupNavigation();
}