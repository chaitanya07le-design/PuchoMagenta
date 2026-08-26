import React from 'react';
import ReactDOM from 'react-dom/client';

function TestApp() {
  return React.createElement('div', {
    style: { padding: 40, fontFamily: 'sans-serif', textAlign: 'center', marginTop: 100 }
  }, [
    React.createElement('h1', { style: { color: '#8b5cf6', fontSize: 32 }, key: 1 }, 'PuchoXBI Diagnostics'),
    React.createElement('p', { style: { color: '#666', fontSize: 16, marginTop: 12 }, key: 2 }, 'React is rendering correctly!'),
    React.createElement('p', { style: { color: '#999', fontSize: 13, marginTop: 8 }, key: 3 }, 'If you can see this, the basic setup works. The issue is in the app components.'),
  ]);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  React.createElement(React.StrictMode, null, React.createElement(TestApp))
);