import React from 'react';
import { Card, Rate, Button, Tag, message } from 'antd';
import { ShoppingCartOutlined, EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../stores/useStore';

const { Meta } = Card;

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useStore();

  const handleViewDetail = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
    message.success(`${product.name} 已加入购物车`);
  };

  return (
    <Card
      hoverable
      style={{ height: '100%' }}
      cover={
        <img 
          alt={product.name} 
          src={product.image} 
          style={{ 
            height: 200, 
            objectFit: 'cover',
            cursor: 'pointer'
          }}
          onClick={handleViewDetail}
        />
      }
      actions={[
        <Button 
          type="primary" 
          icon={<ShoppingCartOutlined />}
          onClick={handleAddToCart}
          block
        >
          加入购物车
        </Button>,
        <Button 
          icon={<EyeOutlined />}
          onClick={handleViewDetail}
          block
        >
          查看详情
        </Button>
      ]}
    >
      <Meta
        title={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span style={{ flex: 1, marginRight: 8 }}>{product.name}</span>
            <Tag color="red" style={{ margin: 0, whiteSpace: 'nowrap' }}>￥{product.price}</Tag>
          </div>
        }
        description={
          <div style={{ marginTop: 8 }}>
            <div style={{ 
              color: '#666', 
              fontSize: '12px',
              marginBottom: 8,
              height: 36,
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical'
            }}>
              {product.description}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Rate disabled defaultValue={product.rating} size="small" />
              <span style={{ fontSize: '12px', color: '#999' }}>销量: {product.sales}</span>
            </div>
            {product.stock < 10 && (
              <Tag color="orange" style={{ marginTop: 8, fontSize: '10px' }}>
                仅剩{product.stock}件
              </Tag>
            )}
          </div>
        }
      />
    </Card>
  );
}
