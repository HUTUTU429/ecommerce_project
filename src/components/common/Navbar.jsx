import React from 'react';
import { Layout, Input, Badge, Button, Menu } from 'antd';
import { ShoppingCartOutlined, HomeOutlined, AppstoreOutlined } from '@ant-design/icons';
import { useStore } from '../../stores/useStore';
import { useNavigate, useLocation } from 'react-router-dom';

const { Header } = Layout;
const { Search } = Input;

export default function Navbar() {
  const { cart, setCartVisible, setFilters } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = (value) => {
    setFilters({ search: value });
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  const menuItems = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: '首页',
      onClick: () => navigate('/')
    },
    {
      key: '/products',
      icon: <AppstoreOutlined />,
      label: '所有商品',
      onClick: () => navigate('/products')
    }
  ];

  return (
    <Header style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      position: 'fixed',
      width: '100%',
      zIndex: 1000,
      top: 0
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ color: 'white', fontSize: '20px', fontWeight: 'bold', marginRight: '40px' }}>
          电商平台
        </div>
        
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          style={{ flex: 1, minWidth: 0, borderBottom: 'none' }}
        />
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <Search 
          placeholder="搜索商品..." 
          onSearch={handleSearch}
          style={{ width: 300 }}
          allowClear
        />
        
        <Badge count={cartCount} size="small">
          <Button 
            type="primary" 
            icon={<ShoppingCartOutlined />}
            onClick={() => setCartVisible(true)}
          >
            购物车
          </Button>
        </Badge>
      </div>
    </Header>
  );
}
