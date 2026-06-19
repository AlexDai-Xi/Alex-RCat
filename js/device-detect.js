// 检测是否为移动设备
function isMobileDevice() {
    return (typeof window.orientation !== "undefined") || (navigator.userAgent.indexOf('IEMobile') !== -1);
}

// 检测是否为电脑端浏览器
function isDesktop() {
    const userAgent = navigator.userAgent.toLowerCase();
    const mobileAgents = ['android', 'iphone', 'ipad', 'ipod', 'blackberry', 'windows phone'];
    return !mobileAgents.some(agent => userAgent.includes(agent));
}

// 页面加载时检查设备类型
function checkDevice() {
    if (isDesktop()) {
        // 电脑端显示禁止使用提示
        document.body.innerHTML = `
            <div style="
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                min-height: 100vh;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                color: white;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                text-align: center;
                padding: 2rem;
            ">
                <h1 style="font-size: 2.5rem; margin-bottom: 1rem;">🚫 禁止使用</h1>
                <p style="font-size: 1.2rem; margin-bottom: 2rem;">本应用仅允许在手机端使用</p>
                <div style="
                    background: rgba(255, 255, 255, 0.2);
                    padding: 1.5rem;
                    border-radius: 12px;
                    backdrop-filter: blur(10px);
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
                ">
                    <p style="margin: 0;">请使用手机浏览器访问</p>
                    <p style="margin: 0.5rem 0 0 0;">本应用专为移动设备设计</p>
                </div>
            </div>
        `;
    }
}

// 监听页面加载完成后执行检测
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkDevice);
} else {
    checkDevice();
}