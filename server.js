const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');

// 确保数据目录存在
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

// 中间件
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// 用户数据文件路径
function getUsersFile() {
    return path.join(DATA_DIR, 'users.json');
}

function getRecordsFile() {
    return path.join(DATA_DIR, 'records.json');
}

// 读取用户数据
function getUsers() {
    const file = getUsersFile();
    if (fs.existsSync(file)) {
        return JSON.parse(fs.readFileSync(file, 'utf8'));
    }
    return {
        'sunjing': '100aaa',
        'daichunsheng': '101aab',
        'daiwie': '102aac',
        'daiximing': '103aad',
        'guanliyuan': 'D@vid322'
    };
}

// 保存用户数据
function saveUsers(users) {
    fs.writeFileSync(getUsersFile(), JSON.stringify(users, null, 2));
}

// 读取计时记录
function getRecords() {
    const file = getRecordsFile();
    if (fs.existsSync(file)) {
        return JSON.parse(fs.readFileSync(file, 'utf8'));
    }
    return [];
}

// 保存计时记录
function saveRecords(records) {
    fs.writeFileSync(getRecordsFile(), JSON.stringify(records, null, 2));
}

// 验证token
function verifyToken(req, res, next) {
    const token = req.headers['authorization'];
    if (!token) {
        return res.status(401).json({ error: '未授权' });
    }

    try {
        const decoded = JSON.parse(Buffer.from(token, 'base64').toString());
        const users = getUsers();

        if (!users[decoded.username] || users[decoded.username] !== decoded.password) {
            return res.status(401).json({ error: '无效的凭证' });
        }

        req.user = decoded;
        next();
    } catch (e) {
        return res.status(401).json({ error: '无效的令牌' });
    }
}

// 生成token
function generateToken(username, password) {
    return Buffer.from(JSON.stringify({ username, password })).toString('base64');
}

// API路由

// 登录
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    const users = getUsers();

    if (users[username] && users[username] === password) {
        const token = generateToken(username, password);
        res.json({ success: true, token, username });
    } else {
        res.status(401).json({ success: false, error: '用户名或密码错误' });
    }
});

// 注册
app.post('/api/register', (req, res) => {
    const { username, password } = req.body;
    const users = getUsers();

    if (!username || !password) {
        return res.status(400).json({ error: '用户名和密码不能为空' });
    }

    if (password.length < 6) {
        return res.status(400).json({ error: '密码长度不能少于6位' });
    }

    if (users[username]) {
        return res.status(400).json({ error: '用户名已存在' });
    }

    users[username] = password;
    saveUsers(users);

    const token = generateToken(username, password);
    res.json({ success: true, token, username });
});

// 获取计时记录
app.get('/api/records', verifyToken, (req, res) => {
    const records = getRecords();
    const userRecords = records.filter(r => r.username === req.user.username);
    res.json(userRecords);
});

// 保存计时记录
app.post('/api/records', verifyToken, (req, res) => {
    const { duration, date, startTime, endTime } = req.body;

    if (duration === undefined || !date) {
        return res.status(400).json({ error: '缺少必要参数' });
    }

    const records = getRecords();
    records.push({
        id: Date.now().toString(),
        username: req.user.username,
        duration,
        date,
        startTime,
        endTime,
        createdAt: new Date().toISOString()
    });

    saveRecords(records);
    res.json({ success: true });
});

// 删除计时记录
app.delete('/api/records/:id', verifyToken, (req, res) => {
    const { id } = req.params;
    let records = getRecords();
    records = records.filter(r => !(r.id === id && r.username === req.user.username));
    saveRecords(records);
    res.json({ success: true });
});

// 清空用户计时记录
app.delete('/api/records', verifyToken, (req, res) => {
    let records = getRecords();
    records = records.filter(r => r.username !== req.user.username);
    saveRecords(records);
    res.json({ success: true });
});

// 获取用户统计数据
app.get('/api/stats', verifyToken, (req, res) => {
    const records = getRecords();
    const userRecords = records.filter(r => r.username === req.user.username);

    const totalDays = new Set(userRecords.map(r => r.date)).size;
    const totalRecords = userRecords.length;
    const totalDuration = userRecords.reduce((sum, r) => sum + r.duration, 0);

    res.json({
        totalDays,
        totalRecords,
        totalDuration
    });
});

// 注销账户
app.delete('/api/account', verifyToken, (req, res) => {
    const users = getUsers();
    delete users[req.user.username];
    saveUsers(users);

    let records = getRecords();
    records = records.filter(r => r.username !== req.user.username);
    saveRecords(records);

    res.json({ success: true });
});

// 通用路由 - 放在最后
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});