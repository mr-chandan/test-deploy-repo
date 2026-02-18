import { useState } from 'react'


function App() {
  const [count, setCount] = useState(0)
  const [backendMessage, setBackendMessage] = useState("");

  const fetchBackendMessage = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/message");
      const data = await res.json();
      setBackendMessage(data.message);
    } catch (err) {
      setBackendMessage("Error connecting to backend");
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <h1>Test Deploy App</h1>
      <p>This app was deployed via Platform API</p>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>
      <button style={{ marginTop: 20 }} onClick={fetchBackendMessage}>
        Get Backend Message
      </button>
      {backendMessage && (
        <div style={{ marginTop: 16, color: '#2d7a2d', fontWeight: 'bold' }}>
          Backend says: {backendMessage}
        </div>
      )}
    </div>
  )
}

export default App
