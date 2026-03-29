export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'phones' | 'tablets' | 'accessories';
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  emiMonthly: number;
  inStock: boolean;
  badge?: string;
  specs: Record<string, string>;
  shortSpecs: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'NovaTech Pro X 5G',
    brand: 'NovaTech',
    category: 'phones',
    price: 89999,
    originalPrice: 99999,
    image: 'https://images.unsplash.com/photo-1760708551271-05d0bc471590?w=600&q=80',
    rating: 4.8,
    reviews: 2847,
    emiMonthly: 4166,
    inStock: true,
    badge: 'Best Seller',
    shortSpecs: ['6.7" AMOLED 120Hz', 'Snapdragon 8 Gen 3', '12GB + 256GB', '5000mAh'],
    specs: {
      Display: '6.7" AMOLED 120Hz, 2K resolution',
      Processor: 'Snapdragon 8 Gen 3',
      RAM: '12GB LPDDR5X',
      Storage: '256GB UFS 4.0',
      'Rear Camera': '200MP + 50MP + 12MP triple camera',
      'Front Camera': '32MP',
      Battery: '5000mAh, 65W fast charging',
      OS: 'Android 14',
      '5G': 'Yes, Sub-6 & mmWave',
      Fingerprint: 'In-display optical',
      'Face Unlock': 'Yes',
      Dimensions: '163.3 × 74.2 × 8.2 mm',
      Weight: '197g',
      Colors: 'Midnight Black, Arctic Silver, Deep Blue',
    },
  },
  {
    id: 'p2',
    name: 'NovaTech Lite S',
    brand: 'NovaTech',
    category: 'phones',
    price: 49999,
    originalPrice: 54999,
    image: 'https://images.unsplash.com/photo-1759588071814-1ba7c5761af4?w=600&q=80',
    rating: 4.5,
    reviews: 1923,
    emiMonthly: 2333,
    inStock: true,
    shortSpecs: ['6.4" OLED 90Hz', 'Snapdragon 7 Gen 3', '8GB + 128GB', '4500mAh'],
    specs: {
      Display: '6.4" OLED 90Hz, FHD+',
      Processor: 'Snapdragon 7 Gen 3',
      RAM: '8GB LPDDR5',
      Storage: '128GB UFS 3.1',
      'Rear Camera': '108MP + 32MP + 8MP',
      'Front Camera': '16MP',
      Battery: '4500mAh, 33W fast charging',
      OS: 'Android 14',
      '5G': 'Yes, Sub-6',
      Fingerprint: 'Side-mounted',
      Dimensions: '158.1 × 72.8 × 7.9 mm',
      Weight: '183g',
      Colors: 'Pearl White, Sage Green, Charcoal',
    },
  },
  {
    id: 'p3',
    name: 'Horizon Ultra 5G Pro',
    brand: 'Horizon',
    category: 'phones',
    price: 79999,
    image: 'https://images.unsplash.com/photo-1760708551271-05d0bc471590?w=600&q=80',
    rating: 4.7,
    reviews: 3204,
    emiMonthly: 3833,
    inStock: true,
    badge: 'New Launch',
    shortSpecs: ['6.8" Dynamic AMOLED', 'Dimensity 9300', '16GB + 512GB', '4700mAh'],
    specs: {
      Display: '6.8" Dynamic AMOLED 2X, 144Hz',
      Processor: 'MediaTek Dimensity 9300',
      RAM: '16GB LPDDR5X',
      Storage: '512GB UFS 4.0',
      'Rear Camera': '200MP + 100MP + 10MP',
      'Front Camera': '50MP',
      Battery: '4700mAh, 80W wired, 15W wireless',
      OS: 'Android 14',
      '5G': 'Yes',
      Fingerprint: 'In-display ultrasonic',
      Dimensions: '164.8 × 75.1 × 8.4 mm',
      Weight: '201g',
      Colors: 'Titanium Grey, Phantom Black, Coral Red',
    },
  },
  {
    id: 'p4',
    name: 'Sigma Edge Pro Max',
    brand: 'Sigma',
    category: 'phones',
    price: 109999,
    image: 'https://images.unsplash.com/photo-1759588071814-1ba7c5761af4?w=600&q=80',
    rating: 4.9,
    reviews: 981,
    emiMonthly: 5166,
    inStock: true,
    badge: 'Premium',
    shortSpecs: ['6.9" LTPO OLED', 'A18 Pro equivalent', '16GB + 1TB', '5500mAh'],
    specs: {
      Display: '6.9" LTPO OLED 1-120Hz, ProMotion',
      Processor: 'Proprietary Sigma S9 chip',
      RAM: '16GB',
      Storage: '1TB',
      'Rear Camera': '50MP main + 48MP periscope + 12MP ultrawide',
      'Front Camera': '24MP TrueDepth',
      Battery: '5500mAh, 27W wired, 25W wireless, 15W reverse',
      OS: 'SigmaOS 3',
      '5G': 'Yes, all bands',
      Fingerprint: 'Face ID 3D',
      Dimensions: '160.9 × 78.3 × 8.9 mm',
      Weight: '228g',
      Colors: 'Natural Titanium, Black Titanium, Desert Sand',
    },
  },
  {
    id: 'p5',
    name: 'Vega Neo 12 Ultra',
    brand: 'Vega',
    category: 'phones',
    price: 59999,
    image: 'https://images.unsplash.com/photo-1760708551271-05d0bc471590?w=600&q=80',
    rating: 4.4,
    reviews: 1456,
    emiMonthly: 2833,
    inStock: true,
    shortSpecs: ['6.6" AMOLED 120Hz', 'Snapdragon 6 Gen 1', '8GB + 256GB', '5200mAh'],
    specs: {
      Display: '6.6" AMOLED 120Hz, FHD+',
      Processor: 'Snapdragon 6 Gen 1',
      RAM: '8GB',
      Storage: '256GB',
      'Rear Camera': '64MP + 12MP + 5MP',
      'Front Camera': '20MP',
      Battery: '5200mAh, 45W fast charging',
      OS: 'Android 14',
      '5G': 'Yes',
      Fingerprint: 'In-display',
      Dimensions: '162.5 × 74.8 × 8.6 mm',
      Weight: '190g',
      Colors: 'Stellar Blue, Cosmic Black, Glacier White',
    },
  },
  {
    id: 'p6',
    name: 'Pulse X1 Essential',
    brand: 'Pulse',
    category: 'phones',
    price: 24999,
    originalPrice: 29999,
    image: 'https://images.unsplash.com/photo-1759588071814-1ba7c5761af4?w=600&q=80',
    rating: 4.2,
    reviews: 4821,
    emiMonthly: 1166,
    inStock: true,
    badge: 'Great Value',
    shortSpecs: ['6.5" IPS LCD 90Hz', 'Dimensity 700', '6GB + 128GB', '5000mAh'],
    specs: {
      Display: '6.5" IPS LCD 90Hz, HD+',
      Processor: 'MediaTek Dimensity 700',
      RAM: '6GB',
      Storage: '128GB',
      'Rear Camera': '48MP + 5MP + 2MP',
      'Front Camera': '13MP',
      Battery: '5000mAh, 18W charging',
      OS: 'Android 13',
      '5G': 'Yes',
      Fingerprint: 'Rear-mounted',
      Dimensions: '161.8 × 74.1 × 9.2 mm',
      Weight: '195g',
      Colors: 'Sky Blue, Midnight Black, Sunrise Orange',
    },
  },
  {
    id: 't1',
    name: 'NovaPad Pro 12',
    brand: 'NovaTech',
    category: 'tablets',
    price: 64999,
    originalPrice: 69999,
    image: 'https://images.unsplash.com/photo-1766241632296-aebf4c0c3a27?w=600&q=80',
    rating: 4.7,
    reviews: 1203,
    emiMonthly: 3083,
    inStock: true,
    badge: 'Top Pick',
    shortSpecs: ['12" Liquid Retina', 'M3 class chip', '8GB + 256GB', '10-hr battery'],
    specs: {
      Display: '12" Liquid Retina, 2560×1920, 264ppi',
      Processor: 'NovaTech M3 class chip',
      RAM: '8GB',
      Storage: '256GB',
      'Rear Camera': '12MP, 4K video',
      'Front Camera': '12MP ultra-wide with Center Stage',
      Battery: '10200mAh, up to 10 hours',
      Connectivity: 'WiFi 6E, Bluetooth 5.3, USB-C Thunderbolt',
      OS: 'NovaPadOS 2',
      Keyboard: 'Optional Smart Keyboard compatible',
      Colors: 'Space Grey, Silver, Starlight',
    },
  },
  {
    id: 't2',
    name: 'Horizon Tab Air 11',
    brand: 'Horizon',
    category: 'tablets',
    price: 39999,
    image: 'https://images.unsplash.com/photo-1766241632296-aebf4c0c3a27?w=600&q=80',
    rating: 4.5,
    reviews: 876,
    emiMonthly: 1916,
    inStock: true,
    shortSpecs: ['11" AMOLED 120Hz', 'Snapdragon 8 Gen 2', '8GB + 128GB', '8-hr battery'],
    specs: {
      Display: '11" AMOLED 120Hz, 2560×1600',
      Processor: 'Snapdragon 8 Gen 2',
      RAM: '8GB',
      Storage: '128GB',
      'Rear Camera': '13MP',
      'Front Camera': '8MP',
      Battery: '8000mAh, up to 8 hours',
      Connectivity: 'WiFi 6, Bluetooth 5.2, USB-C',
      OS: 'Android 14',
      Stylus: 'H-Pen compatible',
      Colors: 'Oxford Blue, Silver, Graphite',
    },
  },
  {
    id: 't3',
    name: 'Sigma Slate 10 Pro',
    brand: 'Sigma',
    category: 'tablets',
    price: 29999,
    image: 'https://images.unsplash.com/photo-1766241632296-aebf4c0c3a27?w=600&q=80',
    rating: 4.3,
    reviews: 654,
    emiMonthly: 1416,
    inStock: false,
    shortSpecs: ['10.4" IPS LCD 90Hz', 'Dimensity 1300', '6GB + 128GB', '7-hr battery'],
    specs: {
      Display: '10.4" IPS LCD 90Hz, 2000×1200',
      Processor: 'MediaTek Dimensity 1300',
      RAM: '6GB',
      Storage: '128GB',
      'Rear Camera': '8MP',
      'Front Camera': '5MP',
      Battery: '7000mAh, up to 7 hours',
      Connectivity: 'WiFi 5, Bluetooth 5.0, USB-C',
      OS: 'Android 13',
      Colors: 'Slate Grey, Pearl White',
    },
  },
  {
    id: 'a1',
    name: 'AirPulse Pro Earbuds',
    brand: 'NovaTech',
    category: 'accessories',
    price: 8999,
    originalPrice: 10999,
    image: 'https://images.unsplash.com/photo-1772182104431-5a00158fd8e2?w=600&q=80',
    rating: 4.6,
    reviews: 5432,
    emiMonthly: 499,
    inStock: true,
    badge: 'Hot Deal',
    shortSpecs: ['Active Noise Cancellation', '30hr total battery', 'Hi-Res Audio', 'IPX5'],
    specs: {
      Type: 'True Wireless Earbuds',
      'Noise Cancellation': 'Active Noise Cancellation (ANC)',
      Battery: '8hr + 22hr (case), total 30hr',
      'Audio Codec': 'AAC, SBC, LDAC, aptX',
      Connectivity: 'Bluetooth 5.3',
      'Water Resistance': 'IPX5',
      'Driver Size': '11mm dynamic driver',
      'Charging Port': 'USB-C',
      'Quick Charge': '10min charge = 2hr playback',
      Colors: 'Matte Black, Glacier White, Olive',
    },
  },
  {
    id: 'a2',
    name: '65W GaN FastCharge Kit',
    brand: 'VoltMax',
    category: 'accessories',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&q=80',
    rating: 4.4,
    reviews: 8921,
    emiMonthly: 166,
    inStock: true,
    shortSpecs: ['65W GaN technology', 'USB-C + USB-A', 'Multi-device', 'Compact design'],
    specs: {
      Power: '65W',
      Technology: 'GaN (Gallium Nitride)',
      Ports: '1× USB-C (65W), 1× USB-A (18W)',
      Compatibility: 'Universal, supports PD 3.0, QC 4.0, PPS',
      Input: '100-240V, 50/60Hz',
      Dimensions: '58 × 34 × 34mm',
      Weight: '85g',
      Safety: 'OVP, OCP, OTP, SCP certified',
      Colors: 'White, Black',
    },
  },
  {
    id: 'a3',
    name: 'ArmourShield Case Pro',
    brand: 'ShieldTech',
    category: 'accessories',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1682969865149-850b45f3c7c6?w=600&q=80',
    rating: 4.3,
    reviews: 12045,
    emiMonthly: 83,
    inStock: true,
    shortSpecs: ['MIL-SPEC drop protection', 'Magnetic ring', 'Carbon fibre texture', 'Slim fit'],
    specs: {
      Material: 'Polycarbonate + TPU hybrid',
      Protection: 'MIL-STD-810G drop protection (3m)',
      'Magnetic Ring': 'Built-in magnetic ring for MagSafe compatible mounts',
      Finish: 'Carbon fibre texture',
      Compatibility: 'NovaTech Pro X, Pro X Max',
      'Screen Protection': 'Raised bezel 1.5mm',
      Weight: '28g',
      Colors: 'Gunmetal, Midnight, Army Green',
    },
  },
  {
    id: 'a4',
    name: 'ProGuard Tempered Glass',
    brand: 'ClearShield',
    category: 'accessories',
    price: 799,
    originalPrice: 1299,
    image: 'https://images.unsplash.com/photo-1682969865149-850b45f3c7c6?w=600&q=80',
    rating: 4.1,
    reviews: 23891,
    emiMonthly: 49,
    inStock: true,
    shortSpecs: ['9H hardness', 'Anti-fingerprint', 'Easy install kit', '0.33mm thin'],
    specs: {
      Material: 'Tempered glass 9H hardness',
      Thickness: '0.33mm',
      Transparency: '99.9% optical clarity',
      Coating: 'Anti-fingerprint oleophobic + anti-glare',
      Installation: 'Dust-free kit included, frame-guided',
      Compatibility: 'Universal 6.1-6.9"',
      'Pack Size': 'Pack of 2',
      Colors: 'Clear, Privacy (anti-spy)',
    },
  },
];

export interface Transaction {
  id: string;
  orderId: string;
  date: string;
  product: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  paymentMethod: string;
  invoiceId: string;
}

export const TRANSACTIONS: Transaction[] = [
  { id: 'tx1', orderId: 'ORD-2026-0892', date: '2026-03-20', product: 'NovaTech Pro X 5G', amount: 89999, status: 'completed', paymentMethod: 'Wallet + EMI', invoiceId: 'INV-892-26' },
  { id: 'tx2', orderId: 'ORD-2026-0874', date: '2026-03-12', product: 'AirPulse Pro Earbuds', amount: 8999, status: 'completed', paymentMethod: 'UPI', invoiceId: 'INV-874-26' },
  { id: 'tx3', orderId: 'ORD-2026-0861', date: '2026-03-05', product: '65W GaN FastCharge Kit', amount: 2999, status: 'refunded', paymentMethod: 'Net Banking', invoiceId: 'INV-861-26' },
  { id: 'tx4', orderId: 'ORD-2026-0849', date: '2026-02-28', product: 'NovaPad Pro 12', amount: 64999, status: 'completed', paymentMethod: 'EMI - HDFC', invoiceId: 'INV-849-26' },
  { id: 'tx5', orderId: 'ORD-2026-0831', date: '2026-02-14', product: 'Horizon Ultra 5G Pro', amount: 79999, status: 'failed', paymentMethod: 'Credit Card', invoiceId: 'INV-831-26' },
  { id: 'tx6', orderId: 'ORD-2026-0820', date: '2026-02-08', product: 'ArmourShield Case Pro', amount: 1499, status: 'completed', paymentMethod: 'Wallet', invoiceId: 'INV-820-26' },
  { id: 'tx7', orderId: 'ORD-2026-0809', date: '2026-01-29', product: 'Pulse X1 Essential', amount: 24999, status: 'pending', paymentMethod: 'EMI - Axis', invoiceId: 'INV-809-26' },
];

export interface RefundRequest {
  id: string;
  orderId: string;
  product: string;
  amount: number;
  reason: string;
  status: 'requested' | 'under_review' | 'approved' | 'processed' | 'rejected';
  requestDate: string;
  expectedDate?: string;
  timeline: { step: string; date: string; done: boolean }[];
}

export const REFUNDS: RefundRequest[] = [
  {
    id: 'rf1',
    orderId: 'ORD-2026-0861',
    product: '65W GaN FastCharge Kit',
    amount: 2999,
    reason: 'Product not as described - received different model',
    status: 'processed',
    requestDate: '2026-03-07',
    expectedDate: '2026-03-18',
    timeline: [
      { step: 'Refund Requested', date: 'Mar 7, 2026', done: true },
      { step: 'Under Review', date: 'Mar 8, 2026', done: true },
      { step: 'Approved', date: 'Mar 10, 2026', done: true },
      { step: 'Processed to Bank', date: 'Mar 12, 2026', done: true },
    ],
  },
];

export interface CartItem {
  product: Product;
  quantity: number;
}

export const SAMPLE_CART: CartItem[] = [
  { product: PRODUCTS[0], quantity: 1 },
  { product: PRODUCTS[9], quantity: 1 },
];

export interface Notification {
  id: string;
  type: 'price_drop' | 'order' | 'payment' | 'security' | 'promo';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export const NOTIFICATIONS: Notification[] = [
  { id: 'n1', type: 'payment', title: 'Payment Confirmed', message: 'Your payment of ₹89,999 for NovaTech Pro X 5G has been confirmed. Order #ORD-2026-0892', time: '2 hours ago', read: false },
  { id: 'n2', type: 'price_drop', title: 'Price Drop Alert', message: 'Horizon Ultra 5G Pro dropped by ₹5,000! Now at ₹74,999. Limited time offer.', time: '5 hours ago', read: false },
  { id: 'n3', type: 'security', title: 'New Login Detected', message: 'Sign-in from new device in Mumbai, MH. If this was not you, secure your account immediately.', time: '1 day ago', read: false },
  { id: 'n4', type: 'order', title: 'Order Shipped', message: 'Your AirPulse Pro Earbuds is on the way. Expected delivery: Mar 28, 2026', time: '2 days ago', read: true },
  { id: 'n5', type: 'promo', title: 'EMI Festival Sale', message: 'Zero-cost EMI on all phones above ₹30,000. Use code EMIFAST at checkout.', time: '3 days ago', read: true },
  { id: 'n6', type: 'payment', title: 'EMI Deducted', message: 'Monthly EMI of ₹3,083 for NovaPad Pro 12 deducted from your wallet. Next: Apr 28.', time: '5 days ago', read: true },
];

export const ADMIN_STATS = {
  totalRevenue: 4823291,
  totalOrders: 1847,
  pendingRefunds: 23,
  activeInventory: 342,
  revenueGrowth: 18.4,
  ordersGrowth: 12.7,
  avgOrderValue: 62100,
  activeUsers: 9241,
};

export const REVENUE_DATA = [
  { month: 'Oct', revenue: 312000, orders: 142 },
  { month: 'Nov', revenue: 485000, orders: 218 },
  { month: 'Dec', revenue: 712000, orders: 341 },
  { month: 'Jan', revenue: 523000, orders: 241 },
  { month: 'Feb', revenue: 634000, orders: 289 },
  { month: 'Mar', revenue: 891000, orders: 412 },
];

export const CATEGORY_DATA = [
  { name: 'Phones', value: 62, color: '#2563EB' },
  { name: 'Tablets', value: 24, color: '#0891B2' },
  { name: 'Accessories', value: 14, color: '#7C3AED' },
];

export const ADMIN_INVENTORY = [
  { id: 'p1', name: 'NovaTech Pro X 5G', sku: 'NT-PRX-256', category: 'Phones', stock: 47, minStock: 20, price: 89999, status: 'in_stock' },
  { id: 'p2', name: 'NovaTech Lite S', sku: 'NT-LTS-128', category: 'Phones', stock: 14, minStock: 20, price: 49999, status: 'low_stock' },
  { id: 'p3', name: 'Horizon Ultra 5G Pro', sku: 'HZ-U5G-512', category: 'Phones', stock: 89, minStock: 20, price: 79999, status: 'in_stock' },
  { id: 'p4', name: 'Sigma Edge Pro Max', sku: 'SG-EPM-1TB', category: 'Phones', stock: 0, minStock: 10, price: 109999, status: 'out_of_stock' },
  { id: 't1', name: 'NovaPad Pro 12', sku: 'NT-NPP-256', category: 'Tablets', stock: 33, minStock: 15, price: 64999, status: 'in_stock' },
  { id: 't2', name: 'Horizon Tab Air 11', sku: 'HZ-TA11-128', category: 'Tablets', stock: 8, minStock: 15, price: 39999, status: 'low_stock' },
  { id: 'a1', name: 'AirPulse Pro Earbuds', sku: 'NT-APE-BLK', category: 'Accessories', stock: 156, minStock: 50, price: 8999, status: 'in_stock' },
  { id: 'a2', name: '65W GaN FastCharge Kit', sku: 'VM-65W-WHT', category: 'Accessories', stock: 241, minStock: 50, price: 2999, status: 'in_stock' },
];

export const ADMIN_TRANSACTIONS = [
  { id: 'at1', txId: 'TXN-892-26', customer: 'Aryan Mehta', product: 'NovaTech Pro X 5G', amount: 89999, method: 'Wallet+EMI', date: '2026-03-20', status: 'completed', risk: 'low' },
  { id: 'at2', txId: 'TXN-891-26', customer: 'Priya Sharma', product: 'NovaPad Pro 12', amount: 64999, method: 'EMI-HDFC', date: '2026-03-19', status: 'completed', risk: 'low' },
  { id: 'at3', txId: 'TXN-890-26', customer: 'Ravi Kumar', product: 'Horizon Ultra 5G', amount: 79999, method: 'Credit Card', date: '2026-03-19', status: 'under_review', risk: 'high' },
  { id: 'at4', txId: 'TXN-889-26', customer: 'Neha Joshi', product: 'AirPulse Pro', amount: 8999, method: 'UPI', date: '2026-03-18', status: 'completed', risk: 'low' },
  { id: 'at5', txId: 'TXN-888-26', customer: 'Deepak Singh', product: 'Sigma Edge Pro', amount: 109999, method: 'Net Banking', date: '2026-03-18', status: 'failed', risk: 'medium' },
  { id: 'at6', txId: 'TXN-887-26', customer: 'Ananya Reddy', product: '65W FastCharge', amount: 2999, method: 'Wallet', date: '2026-03-17', status: 'completed', risk: 'low' },
];

export const ADMIN_REFUNDS = [
  { id: 'ar1', refundId: 'RFD-0023', customer: 'Kavya Nair', orderId: 'ORD-0861', product: '65W GaN FastCharge', amount: 2999, reason: 'Not as described', status: 'pending', requestDate: '2026-03-22' },
  { id: 'ar2', refundId: 'RFD-0022', customer: 'Mohan Verma', orderId: 'ORD-0848', product: 'Horizon Tab Air 11', amount: 39999, reason: 'Defective screen', status: 'approved', requestDate: '2026-03-20' },
  { id: 'ar3', refundId: 'RFD-0021', customer: 'Sneha Patil', orderId: 'ORD-0831', product: 'Pulse X1 Essential', amount: 24999, reason: 'Payment failed, amount debited', status: 'processed', requestDate: '2026-03-15' },
  { id: 'ar4', refundId: 'RFD-0020', customer: 'Ajay Tiwari', orderId: 'ORD-0822', product: 'ArmourShield Case', amount: 1499, reason: 'Wrong item delivered', status: 'rejected', requestDate: '2026-03-10' },
  { id: 'ar5', refundId: 'RFD-0019', customer: 'Ritika Bose', orderId: 'ORD-0817', product: 'NovaTech Pro X 5G', amount: 89999, reason: 'Changed mind', status: 'pending', requestDate: '2026-03-08' },
];

export const SECURITY_EVENTS = [
  { id: 'se1', type: 'suspicious_login', severity: 'high', user: 'aryan.mehta@email.com', description: 'Multiple failed login attempts (8) from IP 192.168.102.44', time: '2026-03-26 14:22', location: 'Unknown - VPN detected', action: 'Account locked' },
  { id: 'se2', type: 'unusual_transaction', severity: 'high', user: 'ravi.kumar@email.com', description: 'High-value transaction ₹79,999 from new device, new location', time: '2026-03-26 11:18', location: 'Bangalore, KA', action: 'Under review' },
  { id: 'se3', type: 'new_device', severity: 'medium', user: 'priya.sharma@email.com', description: 'Login from unrecognised device (Android, Chrome 122)', time: '2026-03-25 19:45', location: 'Mumbai, MH', action: 'OTP sent' },
  { id: 'se4', type: 'session_anomaly', severity: 'low', user: 'neha.joshi@email.com', description: 'Concurrent sessions from 3 different IPs', time: '2026-03-25 09:12', location: 'Delhi, DL', action: 'Monitoring' },
];

export function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function calculateEMI(principal: number, ratePercent: number, months: number): number {
  const r = ratePercent / 100 / 12;
  if (r === 0) return Math.round(principal / months);
  return Math.round((principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1));
}
