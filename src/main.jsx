import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { WalletProvider } from './contexts/WalletContext.jsx'
import { DataProvider } from './contexts/DataContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <WalletProvider>
        <DataProvider>
          <App />
        </DataProvider>
      </WalletProvider>
    </BrowserRouter>
  </React.StrictMode>,
)