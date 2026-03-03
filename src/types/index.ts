export interface HeroSlide {
  id: number;
  gradient: string;
  badge: { text: string; dotColor: string };
  title: string;
  titleAccent: string;
  titleAccentStyle?: string;
  description: string;
  primaryBtn: { text: string; style?: string };
  secondaryBtn: { text: string };
  card: {
    imgBg?: string;
    imgSvg: string;
    title: string;
    type: string;
    price: string;
    priceColor?: string;
    orderBtnText: string;
    orderBtnBg?: string;
  };
  floatingBadges?: {
    topLeft?: { iconBg: string; iconStroke: string; svgPath: string; text: string; sub: string };
    bottomRight?: { iconBg: string; iconStroke: string; svgPath: string; text: string; sub: string };
  };
}

export interface Stat {
  value: string;
  label: string;
}

export interface Category {
  icon: React.ReactNode;
  name: string;
  description: string;
  count: string;
  iconBg: string;
}

export interface Product {
  slug: string;
  brand: string;
  name: string;
  compat: string;
  price: string;
  originalPrice?: string;
  rating: number;
  ratingCount: number;
  tag?: { text: string; type: 'new' | 'sale' | 'best' };
  imgBg: string;
  imgSvg: string;
  sku?: string;
  description?: string;
  specs?: { label: string; value: string }[];
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
  iconBg: string;
  iconColor: string;
}

export interface Value {
  icon: string;
  title: string;
  description: string;
  iconBg: string;
}

export interface ContactInfo {
  icon: string;
  title: string;
  lines: string[];
  iconBg: string;
  iconColor: string;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}
