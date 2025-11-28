import React, { useEffect, useState } from 'react';
import { 
  Row, 
  Col, 
  Spin, 
  Empty, 
  Select, 
  Slider, 
  Button, 
  Card, 
  Pagination, 
  message, 
  Tag,
  Input,
  Space
} from 'antd';
import { 
  FilterOutlined, 
  ReloadOutlined, 
  SearchOutlined,
  FireOutlined
} from '@ant-design/icons';
import { useStore } from '../../stores/useStore';
import ProductCard from '../business/ProductCard';

const { Option } = Select;
const { Search } = Input;

// 使用 Mock.js 生成商品数据
const generateMockProducts = (count = 20) => {
  const categories = [
    { value: 'electronics', label: '电子产品', emoji: '📱' },
    { value: 'clothing', label: '服装鞋帽', emoji: '👕' },
    { value: 'books', label: '图书文具', emoji: '📚' },
    { value: 'home', label: '家居用品', emoji: '🏠' },
    { value: 'sports', label: '运动户外', emoji: '⚽' }
  ];

  const brands = {
    electronics: ['苹果', '三星', '华为', '小米', '索尼', '戴尔', '联想'],
    clothing: ['耐克', '阿迪达斯', '优衣库', '李宁', '安踏', 'ZARA'],
    books: ['商务印书馆', '人民文学', '中信出版', '机械工业'],
    home: ['宜家', 'MUJI', '海尔', '美的'],
    sports: ['耐克', '阿迪达斯', '李宁', '安踏']
  };

  const adjectives = ['新款', '经典', '智能', '便携', '高性能', '舒适', '时尚', '耐用'];
  const nouns = {
    electronics: ['手机', '笔记本电脑', '平板电脑', '耳机', '智能手表', '相机'],
    clothing: ['T恤', '运动鞋', '牛仔裤', '外套', '衬衫', '连衣裙'],
    books: ['小说', '教材', '杂志', '绘本', '工具书'],
    home: ['沙发', '桌子', '椅子', '台灯', '床上用品'],
    sports: ['篮球', '足球', '跑步机', '瑜伽垫', '运动水壶']
  };

  const products = [];
  
  for (let i = 1; i <= count; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const brand = brands[category.value][Math.floor(Math.random() * brands[category.value].length)];
    const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[category.value][Math.floor(Math.random() * nouns[category.value].length)];
    
    const basePrice = Math.floor(Math.random() * 10000) + 100;
    const discount = Math.random() > 0.7; // 30% 概率有折扣
    const originalPrice = discount ? Math.floor(basePrice * (1 + Math.random() * 0.5)) : basePrice;
    
    const product = {
      id: i,
      name: `${brand} ${adjective}${noun}`,
      price: basePrice,
      originalPrice: discount ? originalPrice : null,
      category: category.value,
      description: `这是一款${adjective}的${brand}${noun}，${category.emoji} ${category.label}，品质保证，值得拥有。`,
      image: `https://picsum.photos/300/200?random=${i + 1000}`,
      rating: Number((Math.random() * 1 + 4).toFixed(1)), // 4.0 - 5.0
      sales: Math.floor(Math.random() * 5000) + 100,
      stock: Math.floor(Math.random() * 200) + 10,
      tags: [],
      isNew: Math.random() > 0.8, // 20% 概率是新款
      isHot: Math.random() > 0.7  // 30% 概率是热销
    };

    // 添加标签
    if (product.isNew) product.tags.push('新品');
    if (product.isHot) product.tags.push('热销');
    if (discount) product.tags.push('特价');
    if (product.rating > 4.5) product.tags.push('好评');

    products.push(product);
  }
  
  return products;
};

// 模拟 API 请求
const mockApiRequest = (data, delay = 500) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data);
    }, delay);
  });
};

export default function ProductList() {
  // 安全地获取 store 中的所有状态和函数
  const store = useStore();
  
  // 调试：检查 store 中是否有 setPagination
  console.log('Store keys:', Object.keys(store));
  console.log('setPagination exists:', 'setPagination' in store);
  console.log('setPagination type:', typeof store.setPagination);
  
  // 正确解构所有需要的状态和函数
  const {
    products,
    filteredProducts,
    filters,
    sortBy,
    pagination,
    setProducts,
    setFilters,
    setSortBy
  } = store;
  
  // 安全地获取 setPagination，如果不存在则使用备选方案
  const setPagination = store.setPagination || ((newPagination) => {
    console.warn('setPagination is not available, using fallback');
    // 备选方案：直接更新状态
    useStore.setState({ 
      pagination: { ...store.pagination, ...newPagination }
    });
  });

  const [loading, setLoading] = useState(false);
  const [localSearch, setLocalSearch] = useState('');

  // 使用 Mock.js 初始化商品数据
  useEffect(() => {
    const initProducts = async () => {
      if (products.length > 0) return;
      
      setLoading(true);
      try {
        // 使用 Mock.js 生成数据并模拟网络请求
        const mockData = generateMockProducts(50);
        await mockApiRequest(mockData, 800);
        
        setProducts(mockData);
        console.log('Mock.js 数据生成成功:', mockData.length, '个商品');
      } catch (error) {
        console.error('Mock 数据加载失败:', error);
        message.error('商品数据加载失败');
      } finally {
        setLoading(false);
      }
    };

    initProducts();
  }, [products.length, setProducts]);

  // 处理分类筛选
  const handleCategoryChange = (category) => {
    setFilters({ category: category || '' });
  };

  // 处理价格筛选
  const handlePriceChange = (value) => {
    setFilters({ priceRange: value });
  };

  // 处理排序
  const handleSortChange = (value) => {
    setSortBy(value);
  };

  // 处理搜索
  const handleSearch = (value) => {
    setFilters({ search: value });
    setLocalSearch(value);
  };

  // 重置筛选条件
  const handleResetFilters = () => {
    setFilters({ 
      category: '', 
      priceRange: [0, 10000], 
      search: '' 
    });
    setSortBy('default');
    setLocalSearch('');
    message.info('筛选条件已重置');
  };

  // 修复：安全的处理分页变化
  const handlePageChange = (page, pageSize) => {
    // 检查 setPagination 是否存在且是函数
    if (setPagination && typeof setPagination === 'function') {
      setPagination({
        current: page,
        pageSize: pageSize || pagination.pageSize
      });
    } else {
      // 备选方案：直接更新状态
      console.warn('Using fallback pagination update');
      useStore.setState({
        pagination: {
          ...pagination,
          current: page,
          pageSize: pageSize || pagination.pageSize
        }
      });
    }
  };

  // 获取当前页的商品
  const getCurrentPageProducts = () => {
    const startIndex = (pagination.current - 1) * pagination.pageSize;
    const endIndex = startIndex + pagination.pageSize;
    return filteredProducts.slice(startIndex, endIndex);
  };

  // 快速筛选：热销商品
  const handleHotProductsFilter = () => {
    const hotProducts = products.filter(product => product.sales > 1000);
    setProducts(hotProducts);
    message.info(`已筛选出 ${hotProducts.length} 个热销商品`);
  };

  // 快速筛选：只看有货
  const handleInStockFilter = () => {
    const inStockProducts = products.filter(product => product.stock > 0);
    setProducts(inStockProducts);
    message.info(`已筛选出 ${inStockProducts.length} 个有货商品`);
  };

  // 重新生成数据
  const handleRegenerateData = () => {
    setLoading(true);
    const newData = generateMockProducts(50);
    setProducts(newData);
    setLoading(false);
    message.success('商品数据已重新生成');
  };

  if (loading) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: '100px 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Spin size="large" />
        <div style={{ marginTop: 16, color: '#666' }}>商品加载中...</div>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px 0', maxWidth: '1200px', margin: '0 auto' }}>
      {/* 搜索栏和操作按钮 */}
      <Card style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <Search
            placeholder="搜索商品名称、描述..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            onSearch={handleSearch}
            style={{ flex: 1, minWidth: '200px' }}
            enterButton={<SearchOutlined />}
          />
          <Space>
            <Button 
              icon={<FireOutlined />} 
              onClick={handleHotProductsFilter}
            >
              热销商品
            </Button>
            <Button onClick={handleInStockFilter}>
              只看有货
            </Button>
            <Button 
              type="dashed" 
              onClick={handleRegenerateData}
            >
              重新生成数据
            </Button>
          </Space>
        </div>
      </Card>

      {/* 筛选和排序工具栏 */}
      <Card 
        style={{ marginBottom: '24px' }} 
        title={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '18px', fontWeight: 'bold' }}>
              <FilterOutlined style={{ marginRight: '8px' }} />
              商品筛选 (Mock.js 数据)
            </span>
            <Space>
              <Tag color="green">动态数据</Tag>
              <Button 
                icon={<ReloadOutlined />} 
                onClick={handleResetFilters}
                size="small"
              >
                重置筛选
              </Button>
            </Space>
          </div>
        }
      >
        <Row gutter={[24, 16]} align="middle">
          <Col xs={24} sm={12} md={6}>
            <div>
              <strong>商品分类:</strong>
              <Select
                value={filters.category}
                onChange={handleCategoryChange}
                placeholder="全部分类"
                style={{ width: '100%', marginTop: '8px' }}
                allowClear
              >
                <Option value="electronics">📱 电子产品</Option>
                <Option value="clothing">👕 服装鞋帽</Option>
                <Option value="books">📚 图书文具</Option>
                <Option value="home">🏠 家居用品</Option>
                <Option value="sports">⚽ 运动户外</Option>
              </Select>
            </div>
          </Col>
          
          <Col xs={24} sm={12} md={8}>
            <div>
              <strong>价格范围: ￥{filters.priceRange[0]} - ￥{filters.priceRange[1]}</strong>
              <Slider
                range
                min={0}
                max={10000}
                step={100}
                value={filters.priceRange}
                onChange={handlePriceChange}
                style={{ marginTop: '12px' }}
              />
            </div>
          </Col>
          
          <Col xs={24} sm={12} md={6}>
            <div>
              <strong>排序方式:</strong>
              <Select
                value={sortBy}
                onChange={handleSortChange}
                style={{ width: '100%', marginTop: '8px' }}
              >
                <Option value="default">默认排序</Option>
                <Option value="price_asc">价格从低到高</Option>
                <Option value="price_desc">价格从高到低</Option>
                <Option value="sales">按销量排序</Option>
                <Option value="rating">按评分排序</Option>
              </Select>
            </div>
          </Col>
          
          <Col xs={24} sm={12} md={4}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                backgroundColor: '#f0f8ff', 
                padding: '16px', 
                borderRadius: '8px',
                border: '1px solid #e6f7ff'
              }}>
                <FilterOutlined style={{ fontSize: '24px', color: '#1890ff' }} />
                <div style={{ marginTop: '8px' }}>
                  <Tag color="blue" style={{ fontSize: '14px', margin: 0 }}>
                    找到 {filteredProducts.length} 个商品
                  </Tag>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Card>

      {/* 商品列表 */}
      {filteredProducts.length === 0 ? (
        <Empty 
          description={
            <div>
              <div style={{ fontSize: '16px', marginBottom: '16px' }}>
                暂无符合条件的商品
              </div>
              <Button type="primary" onClick={handleResetFilters}>
                查看所有商品
              </Button>
            </div>
          } 
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          style={{ 
            padding: '80px 0',
            backgroundColor: '#fafafa',
            borderRadius: '8px'
          }}
        />
      ) : (
        <>
          {/* 商品统计信息 */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: '16px',
            padding: '12px 16px',
            backgroundColor: '#f8f9fa',
            borderRadius: '6px'
          }}>
            <span style={{ color: '#666' }}>
              共 <strong>{filteredProducts.length}</strong> 件商品 (Mock.js 动态生成)
            </span>
            <span style={{ color: '#666' }}>
              第 <strong>{pagination.current}</strong> 页 / 共 <strong>{Math.ceil(filteredProducts.length / pagination.pageSize)}</strong> 页
            </span>
          </div>

          <Row gutter={[16, 24]}>
            {getCurrentPageProducts().map(product => (
              <Col key={product.id} xs={24} sm={12} lg={8} xl={6}>
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
          
          {/* 分页器 */}
          {filteredProducts.length > pagination.pageSize && (
            <div style={{ textAlign: 'center', marginTop: '32px' }}>
              <Pagination
                current={pagination.current}
                pageSize={pagination.pageSize}
                total={filteredProducts.length}
                onChange={handlePageChange}
                showSizeChanger
                showQuickJumper
                showTotal={(total, range) => 
                  `第 ${range[0]}-${range[1]} 条，共 ${total} 条`
                }
                pageSizeOptions={['12', '24', '36', '48']}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}