import React from 'react';
import { Layout } from 'antd';
import { Routes, Route } from 'react-router-dom';
import Navbar from './common/Navbar';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import ShoppingCart from './business/ShoppingCart';
import { useStore } from '../stores/useStore';

const { Content, Footer } = Layout;

export default function AppLayout() {
  const { cartVisible, setCartVisible } = useStore();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Navbar />
      
      <Content style={{ 
        padding: '0 50px', 
        marginTop: 64, 
        minHeight: 'calc(100vh - 64px - 70px)',
        backgroundColor: '#f5f5f5'
      }}>
        <div style={{ padding: '24px 0' }}>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetail />} /> {/* 添加商品详情路由 */}
            <Route path="/category/:category" element={<ProductList />} />
          </Routes>
        </div>
      </Content>
      
      <Footer style={{ 
        textAlign: 'center', 
        padding: '20px 50px',
        backgroundColor: '#001529',
        color: 'rgba(255, 255, 255, 0.65)'
      }}>
        电商平台 ©2024 Created with React + Ant Design + Zustand
      </Footer>
      
      <ShoppingCart 
        visible={cartVisible} 
        onClose={() => setCartVisible(false)} 
      />
    </Layout>
  );
}