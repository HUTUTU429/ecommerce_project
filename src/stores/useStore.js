import { create } from 'zustand';

export const useStore = create((set, get) => ({
  // 商品列表相关状态
  products: [],
  filteredProducts: [],
  loading: false,
  
  // 筛选条件
  filters: {
    category: '',
    priceRange: [0, 10000],
    search: ''
  },
  
  // 排序条件
  sortBy: 'default',
  
  // 分页
  pagination: {
    current: 1,
    pageSize: 12,
    total: 0
  },
  
  // 购物车
  cart: [],
  cartVisible: false,
  
  // 商品详情
  productDetail: null,
  productDetailLoading: false,
  
  // Actions
  setProducts: (products) => set({ 
    products, 
    filteredProducts: products,
    pagination: { ...get().pagination, total: products.length }
  }),
  
  setFilters: (newFilters) => {
    const { filters, products, sortBy } = get();
    const updatedFilters = { ...filters, ...newFilters };
    set({ filters: updatedFilters });
    get().applyFiltersAndSort(updatedFilters, products, sortBy);
  },
  
  setSortBy: (sortBy) => {
    const { filters, products } = get();
    get().applyFiltersAndSort(filters, products, sortBy);
  },
  
  setPagination: (newPagination) => {
    set({ 
      pagination: { ...get().pagination, ...newPagination }
    });
  },
  
  applyFiltersAndSort: (filters, products, sortBy) => {
    let filtered = [...products];
    
    // 分类筛选
    if (filters.category) {
      filtered = filtered.filter(product => product.category === filters.category);
    }
    
    // 价格筛选
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange[0] && 
      product.price <= filters.priceRange[1]
    );
    
    // 搜索筛选
    if (filters.search) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        product.description.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    
    // 排序
    switch (sortBy) {
      case 'price_asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'sales':
        filtered.sort((a, b) => b.sales - a.sales);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    
    set({ 
      filteredProducts: filtered,
      sortBy,
      pagination: { 
        ...get().pagination, 
        current: 1, 
        total: filtered.length 
      }
    });
  },
  
  // 获取商品详情功能
  getProductDetail: async (productId) => {
    set({ productDetailLoading: true });
    
    try {
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // 从现有商品列表中查找
      const { products } = get();
      const product = products.find(p => p.id === parseInt(productId));
      
      if (product) {
        // 确保返回的数据结构包含 specifications
        const productDetail = {
          ...product,
          // 添加更多详情信息
          images: [
            product.image,
            `https://picsum.photos/400/300?random=${productId}1`,
            `https://picsum.photos/400/300?random=${productId}2`,
            `https://picsum.photos/400/300?random=${productId}3`
          ],
          specifications: {
            color: ['深蓝色', '黑色', '银色', '白色', '红色'],
            size: ['S', 'M', 'L', 'XL', 'XXL'],
            material: '优质面料',
            style: '经典',
            features: ['舒适', '耐用', '时尚', '易搭配']
          },
          details: product.description || '这是一款优质商品，详情请参考商品描述。',
          shippingInfo: '全场满299元包邮，支持7天无理由退货',
          reviews: [
            {
              id: 1,
              user: '用户12345',
              rating: 5,
              comment: '非常满意的购物体验，商品质量很好！',
              date: '2024-01-15'
            },
            {
              id: 2,
              user: '购物达人',
              rating: 4,
              comment: '质量不错，性价比高，会再次购买。',
              date: '2024-01-10'
            }
          ]
        };
        
        set({ productDetail, productDetailLoading: false });
        return productDetail;
      } else {
        // 如果没找到商品，返回null
        set({ productDetail: null, productDetailLoading: false });
        return null;
      }
    } catch (error) {
      console.error('获取商品详情失败:', error);
      set({ productDetailLoading: false });
      return null;
    }
  },
  
  // 设置商品详情
  setProductDetail: (product) => set({ productDetail: product }),
  
  // 清除商品详情
  clearProductDetail: () => set({ productDetail: null }),
  
  // 购物车操作
  addToCart: (product, quantity = 1, specs = {}) => {
    const { cart } = get();
    const existingItem = cart.find(item => 
      item.id === product.id && JSON.stringify(item.specs) === JSON.stringify(specs)
    );
    
    if (existingItem) {
      set({
        cart: cart.map(item =>
          item.id === product.id && JSON.stringify(item.specs) === JSON.stringify(specs)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      });
    } else {
      set({
        cart: [...cart, { 
          ...product, 
          quantity, 
          specs, 
          cartId: Date.now() + Math.random(),
          addedAt: new Date().toISOString()
        }]
      });
    }
  },
  
  removeFromCart: (cartId) => {
    set({ cart: get().cart.filter(item => item.cartId !== cartId) });
  },
  
  updateCartQuantity: (cartId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(cartId);
      return;
    }
    
    set({
      cart: get().cart.map(item =>
        item.cartId === cartId ? { ...item, quantity } : item
      )
    });
  },
  
  clearCart: () => set({ cart: [] }),
  
  setCartVisible: (visible) => set({ cartVisible: visible }),
  
  setLoading: (loading) => set({ loading }),
  
  // 根据ID获取商品（简化版，不包含详情）
  getProductById: (productId) => {
    const { products } = get();
    return products.find(product => product.id === parseInt(productId));
  },
  
  // 获取推荐商品（基于当前商品分类）
  getRecommendedProducts: (currentProductId, limit = 4) => {
    const { products, productDetail } = get();
    const currentProduct = productDetail || get().getProductById(currentProductId);
    
    if (!currentProduct) return [];
    
    // 获取同分类的商品，排除当前商品
    const sameCategory = products.filter(
      product => product.category === currentProduct.category && product.id !== currentProduct.id
    );
    
    // 随机选择推荐商品
    return sameCategory
      .sort(() => 0.5 - Math.random())
      .slice(0, limit);
  }
}));
