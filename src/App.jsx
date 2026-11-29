import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <h1>欢迎使用 Demo App</h1>
      <p>这是一个由 Vite 和 React 创建的示例项目。</p>
      <button onClick={() => setCount((value) => value + 1)}>
        点击次数：{count}
      </button>
    </main>
  )
}
