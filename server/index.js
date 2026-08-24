import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// 内存版待办数据（演示用，重启服务会重置）
let todos = [
  { id: 1, title: '体验前后端联调', done: false },
  { id: 2, title: '把项目推送到 GitHub', done: false },
];
let nextId = 3;

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// 问候接口：前端可传 ?name=xxx
app.get('/api/hello', (req, res) => {
  const name = req.query.name || '开发者';
  res.json({ message: `你好，${name}！这是来自后端的问候。` });
});

// 获取待办列表
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

// 新增待办
app.post('/api/todos', (req, res) => {
  const { title } = req.body || {};
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'title 不能为空' });
  }
  const item = { id: nextId++, title: title.trim(), done: false };
  todos.push(item);
  res.status(201).json(item);
});

app.listen(PORT, () => {
  console.log(`后端服务已启动: http://localhost:${PORT}`);
});
