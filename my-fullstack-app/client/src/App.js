// client/src/App.js
import React, { useState } from 'react';

function App() {
  const [message, setMessage] = useState('');

  const fetchMessage = async () => {
    const res = await fetch('/api/message');
    const data = await res.json();
    setMessage(data.message);
  };

  return (
    <div>
      <h1>React + Express Fullstack App</h1>
      <button onClick={fetchMessage}>Get Message from Backend</button>
      <p>{message}</p>
    </div>
  );
}

export default App;
