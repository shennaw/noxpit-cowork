import type { Stat, Category, Product, Feature, Value, ContactInfo, FooterColumn } from '@/types';

export const stats: Stat[] = [
  { value: '500+', label: 'Products Available' },
  { value: '10K+', label: 'Happy Customers' },
  { value: '99%', label: 'Satisfaction Rate' },
  { value: '24/7', label: 'Customer Support' },
];

export const categories: Category[] = [
  {
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0091d0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
    name: 'CVT / Transmission', description: 'Roller, belt, gear set', count: '64 items', iconBg: 'bg-future-blue-light',
  },
  {
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f287b7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    name: 'Electrical', description: 'Stator, CDI, coil', count: '48 items', iconBg: 'bg-atomic-pink-light',
  },
  {
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7869af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>,
    name: 'Engine & Maintenance', description: 'Cylinder, piston, gasket', count: '82 items', iconBg: 'bg-break-purple-light',
  },
  {
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4caf50" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>,
    name: 'Controls & Cables', description: 'Kabel gas, rem, kopling', count: '36 items', iconBg: 'bg-green-light',
  },
  {
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff9800" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
    name: 'Brakes', description: 'Kampas rem, disc brake', count: '45 items', iconBg: 'bg-yellow-light',
  },
  {
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff9800" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    name: 'Drivetrain', description: 'Rantai, gear depan/belakang', count: '28 items', iconBg: 'bg-orange-light',
  },
  {
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00bcd4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22V8M5 12H2a10 10 0 0020 0h-3"/><circle cx="12" cy="5" r="3"/></svg>,
    name: 'Suspension', description: 'Shock absorber, per', count: '22 items', iconBg: 'bg-cyan-light',
  },
  {
    icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#e91e63" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
    name: 'Accessories', description: 'Mirror, signal, grip', count: '56 items', iconBg: 'bg-pink-light',
  },
];

export const bestSellers: Product[] = [
  {
    slug: 'gear-set-honda-revo',
    brand: 'NOXPIT',
    name: 'Gear Set Honda REVO',
    compat: 'Honda Revo / Blade / Supra X',
    price: 'Rp 285.000',
    rating: 5,
    ratingCount: 128,
    tag: { text: 'Best Seller', type: 'best' },
    imgBg: 'bg-future-blue-light',
    imgSvg: 'gear',
    sku: 'NXP-GS-REVO-001',
    description: 'Gear set menyalurkan tenaga dari mesin ke roda secara optimal. Menggunakan material yang kuat dan presisi, gear set dirancang untuk daya tahan lebih baik dan pemakaian yang stabil. Cocok untuk Honda Revo, Blade, dan Supra X.',
    specs: [
      { label: 'Brand', value: 'NOXPIT' },
      { label: 'Compatibility', value: 'Honda Revo / Blade / Supra X' },
      { label: 'Material', value: 'Chromoly Steel' },
      { label: 'Category', value: 'CVT / Transmission' },
      { label: 'Weight', value: '450 gram' },
      { label: 'Warranty', value: '6 Months' },
    ],
  },
  {
    slug: 'stator-assy-beat-fi',
    brand: 'NOXPIT',
    name: 'Stator Assy Beat FI',
    compat: 'Honda Beat FI / Scoopy FI',
    price: 'Rp 165.000',
    rating: 4,
    ratingCount: 86,
    tag: { text: 'New', type: 'new' },
    imgBg: 'bg-atomic-pink-light',
    imgSvg: 'stator',
  },
  {
    slug: 'kabel-gas-vario-150',
    brand: 'NOXPIT',
    name: 'Kabel Gas Vario 150',
    compat: 'Honda Vario 125/150',
    price: 'Rp 35.000',
    originalPrice: 'Rp 50.000',
    rating: 5,
    ratingCount: 201,
    tag: { text: 'Sale', type: 'sale' },
    imgBg: 'bg-green-light',
    imgSvg: 'cable',
  },
  {
    slug: 'cylinder-block-assy',
    brand: 'NOXPIT',
    name: 'Cylinder Block Assy',
    compat: 'Yamaha NMAX / Aerox',
    price: 'Rp 450.000',
    rating: 4,
    ratingCount: 64,
    imgBg: 'bg-break-purple-light',
    imgSvg: 'cylinder',
  },
];

export const relatedProducts: Product[] = [
  {
    slug: 'roller-set-vario',
    brand: 'NOXPIT',
    name: 'Roller Set Vario',
    compat: '',
    price: 'Rp 45.000',
    rating: 0,
    ratingCount: 0,
    imgBg: 'bg-future-blue-light',
    imgSvg: 'roller',
  },
  {
    slug: 'plat-kopling-beat',
    brand: 'NOXPIT',
    name: 'Plat Kopling Beat',
    compat: '',
    price: 'Rp 75.000',
    rating: 0,
    ratingCount: 0,
    imgBg: 'bg-atomic-pink-light',
    imgSvg: 'kopling',
  },
  {
    slug: 'kabel-rem-depan',
    brand: 'NOXPIT',
    name: 'Kabel Rem Depan',
    compat: '',
    price: 'Rp 28.000',
    rating: 0,
    ratingCount: 0,
    imgBg: 'bg-green-light',
    imgSvg: 'kabel-rem',
  },
  {
    slug: 'kampas-rem-nmax',
    brand: 'NOXPIT',
    name: 'Kampas Rem NMax',
    compat: '',
    price: 'Rp 55.000',
    rating: 0,
    ratingCount: 0,
    imgBg: 'bg-break-purple-light',
    imgSvg: 'kampas',
  },
];

export const features: Feature[] = [
  { icon: '✔', title: 'Kualitas Terjamin', description: 'Setiap produk melewati quality control ketat untuk memastikan performa terbaik.', iconBg: 'bg-future-blue-light', iconColor: 'text-future-blue' },
  { icon: '🚚', title: 'Pengiriman Cepat', description: 'Proses cepat dan aman ke seluruh Indonesia dengan tracking real-time.', iconBg: 'bg-atomic-pink-light', iconColor: 'text-atomic-pink' },
  { icon: '💰', title: 'Harga Kompetitif', description: 'Dapatkan harga terbaik langsung dari distributor resmi NOXPIT.', iconBg: 'bg-break-purple-light', iconColor: 'text-break-purple' },
  { icon: '🔒', title: 'Garansi Produk', description: 'Garansi penggantian produk untuk setiap pembelian dengan jaminan keaslian.', iconBg: 'bg-green-light', iconColor: 'text-green-500' },
  { icon: '📞', title: 'Support 24/7', description: 'Tim customer service siap membantu Anda kapan saja melalui berbagai channel.', iconBg: 'bg-yellow-light', iconColor: 'text-yellow-600' },
  { icon: '🎁', title: 'Packaging Aman', description: 'Kemasan premium dengan desain vibrant dan perlindungan maksimal.', iconBg: 'bg-orange-light', iconColor: 'text-orange-500' },
];

export const values: Value[] = [
  { icon: '💫', title: 'Quality First', description: 'Setiap produk dipilih dan diuji untuk memastikan standar kualitas tertinggi.', iconBg: 'bg-future-blue-light' },
  { icon: '❤', title: 'Customer Love', description: 'Kepuasan pelanggan adalah prioritas utama kami dalam setiap layanan.', iconBg: 'bg-atomic-pink-light' },
  { icon: '🌱', title: 'Innovation', description: 'Terus berinovasi dalam produk, desain, dan pengalaman belanja.', iconBg: 'bg-break-purple-light' },
];

export const contactInfo: ContactInfo[] = [
  { icon: '📍', title: 'Visit Us', lines: ['Jl. Pungkur No. 157', 'Bandung, Jawa Barat'], iconBg: 'bg-future-blue-light', iconColor: 'text-future-blue' },
  { icon: '📧', title: 'Email Us', lines: ['sales@noxpit.com', 'support@noxpit.com'], iconBg: 'bg-atomic-pink-light', iconColor: 'text-atomic-pink' },
  { icon: '📞', title: 'Call Us', lines: ['+62 812 204 9988', 'Mon - Sat, 08:00 - 17:00'], iconBg: 'bg-break-purple-light', iconColor: 'text-break-purple' },
];

export const footerColumns: FooterColumn[] = [
  {
    title: 'Products',
    links: [
      { label: 'CVT / Transmission', href: '#' },
      { label: 'Electrical', href: '#' },
      { label: 'Engine Parts', href: '#' },
      { label: 'Controls & Cables', href: '#' },
      { label: 'Brakes', href: '#' },
      { label: 'Suspension', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Careers', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Press', href: '#' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', href: '#' },
      { label: 'Shipping Info', href: '#' },
      { label: 'Returns', href: '#' },
      { label: 'Warranty', href: '#' },
      { label: 'Privacy Policy', href: '#' },
    ],
  },
];
