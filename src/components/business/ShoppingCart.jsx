import React from 'react';
import { Drawer, List, Button, InputNumber, Space, Typography, Divider, Empty, message, Tag } from 'antd';
import { DeleteOutlined, ShoppingCartOutlined, CloseOutlined } from '@ant-design/icons';
import { useStore } from '../../stores/useStore';

const { Title, Text } = Typography;

export default function ShoppingCart({ visible, onClose }) {
  const { cart, removeFromCart, updateCartQuantity, clearCart } = useStore();

  // 计算总价
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // 处理数量变化
  const handleQuantityChange = (cartId, quantity) => {
    if (quantity < 1) {
      removeFromCart(cartId);
      message.warning('商品已从购物车移除');
    } else {
      updateCartQuantity(cartId, quantity);
    }
  };

  // 处理删除商品
  const handleRemoveItem = (cartId, productName) => {
    removeFromCart(cartId);
    message.success(`已移除 ${productName}`);
  };

  // 处理清空购物车
  const handleClearCart = () => {
    if (cart.length === 0) {
      message.info('购物车已经是空的');
      return;
    }
    clearCart();
    message.success('购物车已清空');
  };

  // 处理结算
  const handleCheckout = () => {
    if (cart.length === 0) {
      message.warning('购物车是空的，请先添加商品');
      return;
    }
    message.success(`结算成功！总金额：￥${totalPrice}`);
    clearCart();
    onClose();
  };

  return (
    <Drawer
      title={
        <Space>
          <ShoppingCartOutlined />
          <span>购物车</span>
          <Tag color="blue">{totalItems} 件商品</Tag>
        </Space>
      }
      placement="right"
      onClose={onClose}
      open={visible}
      size={420}
      closable={false}
      extra={
        <Space>
          <Button 
            type="link" 
            danger 
            onClick={handleClearCart}
            disabled={cart.length === 0}
            size="small"
          >
            清空
          </Button>
          <Button 
            type="text" 
            icon={<CloseOutlined />} 
            onClick={onClose}
            size="small"
          />
        </Space>
      }
    >
      {cart.length === 0 ? (
        <Empty 
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="购物车是空的"
          style={{ marginTop: 60 }}
        >
          <Button type="primary" onClick={onClose}>
            去逛逛
          </Button>
        </Empty>
      ) : (
        <>
          <List
            dataSource={cart}
            renderItem={(item) => (
              <List.Item>
                <div style={{ width: '100%', padding: '8px 0' }}>
                  <Space direction="vertical" style={{ width: '100%' }} size="small">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ flex: 1 }}>
                        <Text strong style={{ fontSize: '14px' }}>{item.name}</Text>
                        <div style={{ marginTop: 4 }}>
                          <Text type="secondary" style={{ fontSize: '12px' }}>单价: ￥{item.price}</Text>
                        </div>
                      </div>
                      <Button
                        type="text"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => handleRemoveItem(item.cartId, item.name)}
                        size="small"
                      />
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <InputNumber
                        min={1}
                        max={99}
                        value={item.quantity}
                        onChange={(value) => handleQuantityChange(item.cartId, value)}
                        size="small"
                        style={{ width: '80px' }}
                      />
                      <Text strong style={{ color: '#ff4d4f' }}>
                        ￥{(item.price * item.quantity).toFixed(2)}
                      </Text>
                    </div>
                  </Space>
                </div>
              </List.Item>
            )}
          />
          
          <Divider />
          
          <div style={{ padding: '0 8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <Text strong style={{ fontSize: '16px' }}>商品总数:</Text>
              <Text strong>{totalItems} 件</Text>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <Title level={4} style={{ margin: 0 }}>总计:</Title>
              <Title level={3} style={{ margin: 0, color: '#ff4d4f' }}>
                ￥{totalPrice.toFixed(2)}
              </Title>
            </div>
            
            <Space direction="vertical" style={{ width: '100%' }} size="middle">
              <Button 
                type="primary" 
                size="large" 
                block 
                onClick={handleCheckout}
                style={{ 
                  height: '50px',
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}
              >
                立即结算 (￥{totalPrice.toFixed(2)})
              </Button>
              
              <Button 
                block 
                onClick={onClose}
                size="large"
              >
                继续购物
              </Button>
            </Space>
          </div>
        </>
      )}
    </Drawer>
  );
}
