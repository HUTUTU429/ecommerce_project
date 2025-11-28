import React from 'react';
import { ConfigProvider, App } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import 'antd/dist/reset.css';
import './App.css';

function MyApp() {
  return (
    <ConfigProvider locale={zhCN}>
      <App>
        <Router>
          <div className="App">
            <Layout />
          </div>
        </Router>
      </App>
    </ConfigProvider>
  );
}

export default MyApp;