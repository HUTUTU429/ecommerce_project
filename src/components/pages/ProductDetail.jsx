import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Row, 
  Col, 
  Card, 
  Button, 
  Rate, 
  Tag, 
  message, 
  Spin, 
  Divider,
  Descriptions,
  Space,
  InputNumber,
  Image,
  Tabs,
  Typography
} from 'antd';
import { 
  ShoppingCartOutlined, 
  ArrowLeftOutlined, 
  HeartOutlined,
  ShareAltOutlined,
  CheckOutlined,
  LoadingOutlined
} from '@ant-design/icons';
import { useStore } from '../../stores/useStore';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { 
    productDetail, 
    productDetailLoading, 
    getProductDetail,
    addToCart 
  } = useStore();
  
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const loadProductDetail = async () => {
      setLoading(true);
      try {
        await getProductDetail(id);
      } catch (error) {
        console.error('加载商品详情失败:', error);
        message.error('商品详情加载失败');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadProductDetail();
    }
  }, [id, getProductDetail]);

  const handleAddToCart = () => {
    if (!productDetail) {
      message.error('商品信息不完整');
      return;
    }
    
    // 检查规格选择
    const specs = {};
    if (productDetail.specifications?.color?.length > 0 && !selectedColor) {
      message.warning('请选择颜色');
      return;
    }
    if (productDetail.specifications?.size?.length > 0 && !selectedSize) {
      message.warning('请选择尺寸');
      return;
    }
    
    if (selectedColor) specs.color = selectedColor;
    if (selectedSize) specs.size = selectedSize;

    addToCart(productDetail, quantity, specs);
    message.success(`${productDetail.name} 已加入购物车`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    // 在实际应用中这里应该跳转到结算页面
    message.info('已加入购物车，即将跳转到结算页面');
  };

  const handleFavorite = () => {
    message.info('已添加到收藏夹');
  };

  const handleShare = () => {
    message.info('分享功能开发中');
  };

  // 修复 Spin 组件使用 - 使用全屏模式或移除 tip 属性
  if (loading || productDetailLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '50vh',
        flexDirection: 'column'
      }}>
        <Spin 
          size="large" 
          indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />}
        />
        <Text style={{ marginTop: 16, fontSize: 16 }}>商品详情加载中...</Text>
      </div>
    );
  }

  if (!productDetail) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '100px 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px'
      }}>
        <Title level={3}>商品不存在或已下架</Title>
        <Button type="primary" onClick={() => navigate('/products')}>
          返回商品列表
        </Button>
      </div>
    );
  }

  // 安全地获取商品规格信息
  const specifications = productDetail.specifications || {};
  const colors = specifications.color || [];
  const sizes = specifications.size || [];
  const images = productDetail.images || [productDetail.image];
  const features = specifications.features || [];

  // 修复 Tabs 使用 - 使用 items 属性替代 TabPane
  const tabItems = [
    {
      key: '1',
      label: '商品详情',
      children: (
        <div style={{ padding: '20px' }}>
          <Title level={4}>商品描述</Title>
          <Text style={{ lineHeight: 1.8, fontSize: '16px', display: 'block', marginBottom: '16px' }}>
            {productDetail.details || productDetail.description || '暂无商品描述'}
          </Text>
          
          {Object.keys(specifications).length > 0 && (
            <>
              <Title level={4} style={{ marginTop: '24px' }}>产品规格</Title>
              <Descriptions bordered column={1} size="middle">
                {specifications.material && (
                  <Descriptions.Item label="面料成分">{specifications.material}</Descriptions.Item>
                )}
                {specifications.style && (
                  <Descriptions.Item label="版型款式">{specifications.style}</Descriptions.Item>
                )}
                <Descriptions.Item label="商品编号">{productDetail.id}</Descriptions.Item>
                <Descriptions.Item label="商品分类">
                  {productDetail.category === 'electronics' ? '电子产品' : 
                   productDetail.category === 'clothing' ? '服装鞋帽' : 
                   productDetail.category === 'books' ? '图书文具' : 
                   productDetail.category}
                </Descriptions.Item>
              </Descriptions>
            </>
          )}
          
          {features.length > 0 && (
            <>
              <Title level={4} style={{ marginTop: '24px' }}>产品特点</Title>
              <Space orientation="vertical" style={{ width: '100%' }}>
                {features.map((feature, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center' }}>
                    <CheckOutlined style={{ color: '#52c41a', marginRight: '8px' }} />
                    <Text>{feature}</Text>
                  </div>
                ))}
              </Space>
            </>
          )}
        </div>
      ),
    },
    {
      key: '2',
      label: '配送信息',
      children: (
        <div style={{ padding: '20px' }}>
          <Title level={4}>配送说明</Title>
          <Text style={{ lineHeight: 1.6, display: 'block', marginBottom: '16px' }}>
            {productDetail.shippingInfo || '全场满299元包邮，支持7天无理由退货'}
          </Text>
          
          <Title level={4} style={{ marginTop: '24px' }}>配送范围</Title>
          <Text style={{ lineHeight: 1.6, display: 'block', marginBottom: '16px' }}>
            全国大部分地区支持配送，偏远地区需额外运费
          </Text>
          
          <Title level={4} style={{ marginTop: '24px' }}>配送时间</Title>
          <Text style={{ lineHeight: 1.6, display: 'block' }}>
            一般1-3个工作日送达，具体时间以物流为准
          </Text>
        </div>
      ),
    },
    {
      key: '3',
      label: `用户评价 (${productDetail.reviews?.length || 0})`,
      children: (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          {productDetail.reviews && productDetail.reviews.length > 0 ? (
            <div>
              {productDetail.reviews.map(review => (
                <Card key={review.id} style={{ marginBottom: '16px', textAlign: 'left' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <Text strong>{review.user}</Text>
                    <Rate disabled value={review.rating} size="small" />
                  </div>
                  <Text style={{ color: '#666' }}>{review.comment}</Text>
                  <Text type="secondary" style={{ display: 'block', marginTop: '8px', fontSize: '12px' }}>
                    {review.date}
                  </Text>
                </Card>
              ))}
            </div>
          ) : (
            <>
              <Text style={{ display: 'block', marginBottom: '16px' }}>暂无用户评价</Text>
              <Button type="primary">成为第一个评价的人</Button>
            </>
          )}
        </div>
      ),
    }
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 0' }}>
      <Button 
        icon={<ArrowLeftOutlined />} 
        onClick={() => navigate(-1)}
        style={{ marginBottom: '24px' }}
      >
        返回
      </Button>

      <Row gutter={[32, 24]}>
        {/* 商品图片区域 */}
        <Col xs={24} lg={12}>
        <Card styles={{ body: { padding: 0 } }} style={{ overflow: 'hidden' }}>

            <div style={{ textAlign: 'center', padding: '20px' }}>
              <Image
                alt={productDetail.name}
                src={images[activeImage]}
                style={{ 
                  width: '100%', 
                  maxHeight: '400px', 
                  objectFit: 'contain'
                }}
                preview={false}
              />
            </div>
            {images.length > 1 && (
              <div style={{ 
                padding: '16px', 
                borderTop: '1px solid #f0f0f0',
                display: 'flex',
                gap: '8px',
                justifyContent: 'center',
                flexWrap: 'wrap'
              }}>
                {images.map((img, index) => (
                  <div
                    key={index}
                    onClick={() => setActiveImage(index)}
                    style={{
                      width: '60px',
                      height: '60px',
                      border: activeImage === index ? '2px solid #1890ff' : '1px solid #d9d9d9',
                      borderRadius: '4px',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      flexShrink: 0
                    }}
                  >
                    <img
                      src={img}
                      alt={`${productDetail.name} ${index + 1}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                ))}
              </div>
            )}
          </Card>
        </Col>

        {/* 商品信息区域 */}
        <Col xs={24} lg={12}>
          <Card>
            <Title level={2} style={{ marginBottom: '8px' }}>{productDetail.name}</Title>
            
            <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center' }}>
              <Rate disabled value={productDetail.rating || 0} />
              <Text style={{ marginLeft: '8px', color: '#666' }}>
                {productDetail.rating || 0} 分 (销量: {productDetail.sales || 0})
              </Text>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <Title level={3} style={{ color: '#ff4d4f', margin: 0 }}>
                ￥{productDetail.price || 0}
              </Title>
              {productDetail.originalPrice && productDetail.originalPrice > productDetail.price && (
                <Text delete type="secondary" style={{ marginLeft: '8px', fontSize: '16px' }}>
                  ￥{productDetail.originalPrice}
                </Text>
              )}
              <Tag color="red" style={{ marginLeft: '8px' }}>限时优惠</Tag>
            </div>

            <Divider />

            {/* 规格选择 */}
            {colors.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <Title level={4}>颜色</Title>
                <Space wrap style={{ marginTop: '8px' }}>
                  {colors.map(color => (
                    <Button
                      key={color}
                      type={selectedColor === color ? 'primary' : 'default'}
                      onClick={() => setSelectedColor(color)}
                    >
                      {selectedColor === color && <CheckOutlined style={{ marginRight: '4px' }} />}
                      {color}
                    </Button>
                  ))}
                </Space>
              </div>
            )}

            {sizes.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <Title level={4}>尺寸</Title>
                <Space wrap style={{ marginTop: '8px' }}>
                  {sizes.map(size => (
                    <Button
                      key={size}
                      type={selectedSize === size ? 'primary' : 'default'}
                      onClick={() => setSelectedSize(size)}
                    >
                      {selectedSize === size && <CheckOutlined style={{ marginRight: '4px' }} />}
                      {size}
                    </Button>
                  ))}
                </Space>
              </div>
            )}

            <div style={{ marginBottom: '24px' }}>
              <Title level={4}>数量</Title>
              <Space>
                <InputNumber
                  min={1}
                  max={productDetail.stock || 10}
                  value={quantity}
                  onChange={setQuantity}
                  style={{ width: '120px' }}
                />
                <Text type="secondary">库存: {productDetail.stock || 0} 件</Text>
              </Space>
            </div>

            <Space size="middle" style={{ width: '100%', marginBottom: '16px' }}>
              <Button 
                type="primary" 
                size="large"
                icon={<ShoppingCartOutlined />}
                onClick={handleAddToCart}
                style={{ flex: 1, height: '50px' }}
              >
                加入购物车
              </Button>
              
              <Button 
                type="primary" 
                size="large"
                danger
                onClick={handleBuyNow}
                style={{ flex: 1, height: '50px' }}
              >
                立即购买
              </Button>
            </Space>

            <Space style={{ width: '100%', justifyContent: 'center' }}>
              <Button icon={<HeartOutlined />} onClick={handleFavorite}>收藏</Button>
              <Button icon={<ShareAltOutlined />} onClick={handleShare}>分享</Button>
            </Space>
          </Card>
        </Col>
      </Row>

      {/* 商品详情标签页 */}
      <Row style={{ marginTop: '32px' }}>
        <Col span={24}>
          <Card>
            <Tabs defaultActiveKey="1" items={tabItems} />
          </Card>
        </Col>
      </Row>
    </div>
  );
}