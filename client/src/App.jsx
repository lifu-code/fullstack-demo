import { useState, useEffect } from 'react';

export default function App() {
  const [greeting, setGreeting] = useState('');
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');

  // 首次加载：拉问候 + 拉待办列表
  useEffect(() => {
    fetch('/api/hello?name=李先生')
      .then((r) => r.json())
      .then((d) => setGreeting(d.message))
      .catch((e) => setGreeting('连接后端失败: ' + e.message));

    fetch('/api/todos')
      .then((r) => r.json())
      .then(setTodos)
      .catch(() => setTodos([]));
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    const item = await res.json();
    setTodos((t) => [...t, item]);
    setTitle('');
  };

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 640, margin: '40px auto', padding: '0 16px' }}>
      <h1>全栈开发体验 Demo</h1>
      <p>{greeting || '加载中...'}</p>

      <h2>待办清单</h2>
      <form onSubmit={addTodo} style={{ marginBottom: 16 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="输入新待办"
          style={{ padding: 8, width: 240 }}
        />
        <button type="submit" style={{ padding: '8px 16px', marginLeft: 8 }}>添加</button>
      </form>

      <ul>
        {todos.map((t) => (
          <li key={t.id}>{t.title}</li>
        ))}
      </ul>
    </div>
  );
}
