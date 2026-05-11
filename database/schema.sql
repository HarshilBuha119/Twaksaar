-- ============================================================
-- TWAKSAAR — Ayurvedic Skincare Brand
-- Complete Supabase Database Schema
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- USERS (extends Supabase auth.users)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  name TEXT,
  phone TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  dosha_profile TEXT CHECK (dosha_profile IN ('Vata', 'Pitta', 'Kapha', 'Tridoshic')),
  skin_type TEXT CHECK (skin_type IN ('Dry', 'Oily', 'Combination', 'Normal', 'Sensitive')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-create user record on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, name, avatar_url)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- CATEGORIES
-- ============================================================
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  icon TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO public.categories (name, slug, description, sort_order) VALUES
  ('Face Cleansers', 'face-cleansers', 'Gentle Ayurvedic face washes and cleansers', 1),
  ('Artisan Soaps', 'artisan-soaps', 'Hand-milled botanical soap bars', 2),
  ('Herbal Shampoos', 'herbal-shampoos', 'Natural hair care rooted in Ayurveda', 3),
  ('Serums & Treatments', 'serums', 'Concentrated botanical actives for targeted care', 4),
  ('Body Rituals', 'body', 'Full-body Ayurvedic care', 5)
ON CONFLICT (slug) DO NOTHING;

-- ============================================================
-- INGREDIENTS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.ingredients (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  sanskrit_name TEXT,
  dosha TEXT CHECK (dosha IN ('Vata', 'Pitta', 'Kapha', 'Tridoshic')),
  description TEXT,
  detail TEXT,
  benefit TEXT,
  origin TEXT,
  icon TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO public.ingredients 
(name, sanskrit_name, dosha, description, benefit, origin, sort_order) 
VALUES
  ('Sandalwood', 'Chandan', 'Pitta', 'Calms inflammation and provides cooling effect for sensitive skin.', 'Anti-inflammatory, cooling', 'Karnataka, India', 1),
  ('Turmeric', 'Haldi', 'Tridoshic', 'Powerful antioxidant that brightens tone and promotes a healthy glow.', 'Brightening, antioxidant', 'Erode, Tamil Nadu', 2),
  ('Neem', 'Nimba', 'Kapha', 'Nature''s cleanser that purifies pores and manages acne.', 'Antibacterial, purifying', 'Rajasthan, India', 3),
  ('Saffron', 'Kumkuma', 'Vata', 'Luxury thread that revitalizes tired skin and evens hyperpigmentation.', 'Brightening, anti-aging', 'Kashmir Valley, India', 4),
  ('Ashwagandha', 'Ashwagandha', 'Vata', 'Stress-relieving adaptogen that boosts collagen and youthful vitality.', 'Anti-aging, adaptogen', 'Madhya Pradesh, India', 5),
  ('Manjistha', 'Manjistha', 'Pitta', 'Detoxifying root that improves circulation for vibrant complexion.', 'Detoxifying, brightening', 'Himachal Pradesh, India', 6),
  ('Licorice', 'Yashtimadhu', 'Pitta', 'Gently fades dark spots and protects against environmental damage.', 'Depigmenting, protective', 'Andhra Pradesh, India', 7),
  ('Gotu Kola', 'Mandukparni', 'Kapha', 'Herb of longevity that repairs tissue and firms loose skin.', 'Firming, tissue repair', 'Kerala, India', 8),
  ('Tulsi', 'Tulsi', 'Vata', 'Holy Basil provides antibacterial protection and clarifies congested skin.', 'Antimicrobial, clarifying', 'Uttar Pradesh, India', 9),
  ('Brahmi', 'Brahmi', 'Tridoshic', 'Enhances skin''s natural barrier and deeply hydrates dry patches.', 'Barrier repair, hydration', 'Madhya Pradesh, India', 10),
  ('Amla', 'Amalaki', 'Kapha', 'Highest source of Vitamin C to tighten pores and refine texture.', 'Vitamin C, pore refining', 'Uttar Pradesh, India', 11),
  ('Rose', 'Gulab', 'Pitta', 'Balances pH levels and provides subtle natural fragrance.', 'pH balancing, soothing', 'Kannauj, Uttar Pradesh', 12)
ON CONFLICT DO NOTHING;

-- ============================================================
-- PRODUCTS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  subtitle TEXT,
  description TEXT,
  long_description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  original_price DECIMAL(10, 2),
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  dosha TEXT,                        -- 'Vata', 'Pitta', 'Kapha', 'Tridoshic'
  skin_type TEXT[],                  -- ['Dry', 'Oily', 'Combination', 'Normal', 'Sensitive']
  net_weight TEXT,
  ritual_instructions TEXT,
  key_benefits JSONB DEFAULT '[]',   -- [{"icon": "eco", "text": "..."}]
  tags TEXT[] DEFAULT '{}',          -- ['SLS Free', 'Paraben Free', ...]
  stock_quantity INTEGER DEFAULT 0,
  sku TEXT UNIQUE,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'draft')),
  featured BOOLEAN DEFAULT FALSE,
  is_new BOOLEAN DEFAULT TRUE,
  badge TEXT,
  rating DECIMAL(3, 2) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- PRODUCT IMAGES
-- ============================================================
CREATE TABLE IF NOT EXISTS public.product_images (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
  url TEXT NOT NULL,
  alt_text TEXT,
  is_primary BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- PRODUCT INGREDIENTS (many-to-many)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.product_ingredients (
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
  ingredient_id UUID REFERENCES public.ingredients(id) ON DELETE CASCADE,
  PRIMARY KEY (product_id, ingredient_id)
);

-- ============================================================
-- BANNERS / HERO SLIDES
-- ============================================================
CREATE TABLE IF NOT EXISTS public.banners (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT,
  subtitle TEXT,
  cta_text TEXT,
  cta_link TEXT,
  image_url TEXT,
  badge_text TEXT,
  active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ADDRESSES
-- ============================================================
CREATE TABLE IF NOT EXISTS public.addresses (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address_line1 TEXT NOT NULL,
  address_line2 TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  pincode TEXT NOT NULL,
  is_default BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- COUPONS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.coupons (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  discount_type TEXT NOT NULL CHECK (discount_type IN ('percentage', 'fixed')),
  discount_value DECIMAL(10, 2) NOT NULL,
  min_order_value DECIMAL(10, 2) DEFAULT 0,
  max_uses INTEGER,
  used_count INTEGER DEFAULT 0,
  expiry_date DATE,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO public.coupons (code, discount_type, discount_value, min_order_value) VALUES
  ('TWAK10', 'percentage', 10, 499),
  ('TWAK20', 'percentage', 20, 999),
  ('RITUAL150', 'fixed', 150, 799),
  ('NEWGLOW', 'percentage', 15, 599)
ON CONFLICT (code) DO NOTHING;

-- ============================================================
-- ORDERS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_number TEXT UNIQUE DEFAULT ('TWK-' || to_char(NOW(), 'YYYYMMDD') || '-' || UPPER(LEFT(gen_random_uuid()::TEXT, 6))),
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  address_id UUID REFERENCES public.addresses(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')),
  payment_method TEXT CHECK (payment_method IN ('razorpay', 'upi', 'cod', 'card')),
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  delivery_option TEXT CHECK (delivery_option IN ('standard', 'express')),
  tracking_number TEXT,
  coupon_code TEXT REFERENCES public.coupons(code) ON DELETE SET NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  discount_amount DECIMAL(10, 2) DEFAULT 0,
  delivery_amount DECIMAL(10, 2) DEFAULT 0,
  total_amount DECIMAL(10, 2) NOT NULL,
  notes TEXT,
  estimated_delivery DATE,
  delivered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ORDER ITEMS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,        -- snapshot at time of order
  product_sku TEXT,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price DECIMAL(10, 2) NOT NULL,
  total_price DECIMAL(10, 2) GENERATED ALWAYS AS (quantity * unit_price) STORED,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- REVIEWS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  order_id UUID REFERENCES public.orders(id) ON DELETE SET NULL,  -- verified purchase
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  title TEXT,
  comment TEXT,
  skin_type TEXT,                    -- reviewer's skin type at time of review
  is_verified_purchase BOOLEAN DEFAULT FALSE,
  approved BOOLEAN DEFAULT NULL,     -- NULL = pending, TRUE = approved, FALSE = rejected
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- WISHLISTS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.wishlists (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- ============================================================
-- DOSHA QUIZ RESULTS (Ayurvedic skin quiz)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.dosha_quiz_results (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  session_id TEXT,                   -- for anonymous users
  answers JSONB NOT NULL,            -- quiz answers JSON
  result_dosha TEXT CHECK (result_dosha IN ('Vata', 'Pitta', 'Kapha', 'Tridoshic')),
  result_detail TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- NEWSLETTER SUBSCRIBERS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  subscribed BOOLEAN DEFAULT TRUE,
  source TEXT DEFAULT 'website',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- STORAGE BUCKETS
-- ============================================================
INSERT INTO storage.buckets (id, name, public) VALUES
  ('product-images', 'product-images', true),
  ('banners', 'banners', true),
  ('review-images', 'review-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies
CREATE POLICY IF NOT EXISTS "Anyone can view product images"
  ON storage.objects FOR SELECT USING (bucket_id = 'product-images');

CREATE POLICY IF NOT EXISTS "Admins can upload product images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'product-images' AND auth.role() = 'authenticated');

CREATE POLICY IF NOT EXISTS "Anyone can view banners"
  ON storage.objects FOR SELECT USING (bucket_id = 'banners');

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_ingredients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ingredients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dosha_quiz_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Helper: is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- USERS
CREATE POLICY "Users read own profile" ON public.users FOR SELECT USING (auth.uid() = id OR public.is_admin());
CREATE POLICY "Users update own profile" ON public.users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Admins manage users" ON public.users FOR ALL USING (public.is_admin());

-- CATEGORIES (public read)
CREATE POLICY "Anyone reads categories" ON public.categories FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage categories" ON public.categories FOR ALL USING (public.is_admin());

-- INGREDIENTS (public read)
CREATE POLICY "Anyone reads ingredients" ON public.ingredients FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage ingredients" ON public.ingredients FOR ALL USING (public.is_admin());

-- PRODUCTS
CREATE POLICY "Anyone reads active products" ON public.products FOR SELECT TO anon, authenticated USING (status = 'active' OR public.is_admin());
CREATE POLICY "Admins manage products" ON public.products FOR ALL USING (public.is_admin());

-- PRODUCT IMAGES
CREATE POLICY "Anyone reads product images" ON public.product_images FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage product images" ON public.product_images FOR ALL USING (public.is_admin());

-- PRODUCT INGREDIENTS
CREATE POLICY "Anyone reads product ingredients" ON public.product_ingredients FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage product ingredients" ON public.product_ingredients FOR ALL USING (public.is_admin());

-- BANNERS
CREATE POLICY "Anyone reads active banners" ON public.banners FOR SELECT TO anon, authenticated USING (active = true OR public.is_admin());
CREATE POLICY "Admins manage banners" ON public.banners FOR ALL USING (public.is_admin());

-- ADDRESSES
CREATE POLICY "Users manage own addresses" ON public.addresses FOR ALL USING (auth.uid() = user_id OR public.is_admin());

-- COUPONS
CREATE POLICY "Authenticated reads active coupons" ON public.coupons FOR SELECT TO authenticated USING (active = true OR public.is_admin());
CREATE POLICY "Admins manage coupons" ON public.coupons FOR ALL USING (public.is_admin());

-- ORDERS
CREATE POLICY "Users read own orders" ON public.orders FOR SELECT USING (auth.uid() = user_id OR public.is_admin());
CREATE POLICY "Users create own orders" ON public.orders FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins manage orders" ON public.orders FOR ALL USING (public.is_admin());

-- ORDER ITEMS
CREATE POLICY "Users read own order items" ON public.order_items FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.orders WHERE orders.id = order_id AND (orders.user_id = auth.uid() OR public.is_admin()))
);
CREATE POLICY "Users create order items" ON public.order_items FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.orders WHERE orders.id = order_id AND orders.user_id = auth.uid())
);

-- REVIEWS
CREATE POLICY "Anyone reads approved reviews" ON public.reviews FOR SELECT USING (approved = true OR public.is_admin());
CREATE POLICY "Authenticated users create reviews" ON public.reviews FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins manage reviews" ON public.reviews FOR ALL USING (public.is_admin());

-- WISHLISTS
CREATE POLICY "Users manage own wishlists" ON public.wishlists FOR ALL USING (auth.uid() = user_id);

-- DOSHA QUIZ
CREATE POLICY "Users read own quiz results" ON public.dosha_quiz_results FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Anyone creates quiz result" ON public.dosha_quiz_results FOR INSERT TO anon, authenticated WITH CHECK (true);

-- NEWSLETTER
CREATE POLICY "Anyone can subscribe to newsletter" ON public.newsletter_subscribers FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Admins read newsletter subscribers" ON public.newsletter_subscribers FOR SELECT USING (public.is_admin());

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_status ON public.products(status);
CREATE INDEX IF NOT EXISTS idx_products_featured ON public.products(featured);
CREATE INDEX IF NOT EXISTS idx_products_dosha ON public.products(dosha);
CREATE INDEX IF NOT EXISTS idx_products_slug ON public.products(slug);
CREATE INDEX IF NOT EXISTS idx_product_images_product ON public.product_images(product_id);
CREATE INDEX IF NOT EXISTS idx_product_images_primary ON public.product_images(product_id, is_primary);
CREATE INDEX IF NOT EXISTS idx_orders_user ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_number ON public.orders(order_number);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON public.order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_reviews_product ON public.reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_reviews_approved ON public.reviews(product_id, approved);
CREATE INDEX IF NOT EXISTS idx_wishlists_user ON public.wishlists(user_id);
CREATE INDEX IF NOT EXISTS idx_ingredients_dosha ON public.ingredients(dosha);

-- ============================================================
-- AUTO-UPDATE PRODUCT RATING ON REVIEW CHANGE
-- ============================================================
CREATE OR REPLACE FUNCTION public.update_product_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.products
  SET
    rating = (
      SELECT COALESCE(AVG(rating), 0)::DECIMAL(3,2)
      FROM public.reviews
      WHERE product_id = COALESCE(NEW.product_id, OLD.product_id)
        AND approved = true
    ),
    review_count = (
      SELECT COUNT(*)
      FROM public.reviews
      WHERE product_id = COALESCE(NEW.product_id, OLD.product_id)
        AND approved = true
    ),
    updated_at = NOW()
  WHERE id = COALESCE(NEW.product_id, OLD.product_id);
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_rating_on_review ON public.reviews;
CREATE TRIGGER update_rating_on_review
  AFTER INSERT OR UPDATE OF approved OR DELETE ON public.reviews
  FOR EACH ROW EXECUTE FUNCTION public.update_product_rating();

-- ============================================================
-- AUTO-UPDATE updated_at
-- ============================================================
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_products_updated_at BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER set_orders_updated_at BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER set_users_updated_at BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- SEED PRODUCTS
-- ============================================================
DO $$
DECLARE
  cat_face UUID;
  cat_soap UUID;
  cat_shampoo UUID;
  prod_chandanam UUID;
BEGIN
  SELECT id INTO cat_face FROM public.categories WHERE slug = 'face-cleansers';
  SELECT id INTO cat_soap FROM public.categories WHERE slug = 'artisan-soaps';
  SELECT id INTO cat_shampoo FROM public.categories WHERE slug = 'herbal-shampoos';

  -- Chandanam Face Wash
  INSERT INTO public.products (name, slug, subtitle, description, price, original_price, category_id, dosha, net_weight, stock_quantity, status, featured, is_new, badge, rating, review_count, tags, key_benefits)
  VALUES (
    'Chandanam Face Wash', 'chandanam-face-wash',
    '100ml | For All Skin Types',
    'Our signature sandalwood-infused cleanser. Expertly formulated to pacify Pitta and Vata, leaving your skin feeling cooled, hydrated, and ethereal.',
    849, 999, cat_face, 'Pitta & Vata', '100ml', 150, 'active', true, true, 'Best Seller', 4.5, 48,
    ARRAY['SLS Free', 'Paraben Free', 'Cruelty Free', 'No Synthetic Fragrance'],
    '[{"icon":"eco","text":"12 Potent Herbs: Infused with pure Mysore Sandalwood and hand-picked Ayurvedic botanicals."},{"icon":"waves","text":"Deep Cleansing: Gently lifts impurities without stripping the skin natural protective barrier."},{"icon":"flare","text":"Brightening: Regular use helps even out skin tone and reveals a natural, healthy glow."}]'
  ) RETURNING id INTO prod_chandanam;

  -- Saffron Radiance Cleanser
  INSERT INTO public.products (name, slug, subtitle, description, price, category_id, dosha, net_weight, stock_quantity, status, featured, is_new, badge, rating, review_count, tags)
  VALUES (
    'Saffron Radiance', 'saffron-radiance-cleanser',
    '100ml | Brightening Cleanser',
    'Infused with Kashmiri Kesar for a lit-from-within glow.',
    1250, cat_face, 'Vata', '100ml', 80, 'active', true, true, 'New', 4.8, 32,
    ARRAY['Sulphate Free', 'Vegan', 'Cruelty Free', 'ISO Certified']
  );

  -- Neem Purify
  INSERT INTO public.products (name, slug, subtitle, description, price, original_price, category_id, dosha, net_weight, stock_quantity, status, featured, is_new, rating, review_count, tags)
  VALUES (
    'Neem Purify', 'neem-purify-cleanser',
    '100ml | Acne-Prone Skin',
    'Antibacterial blend to soothe sensitive, acne-prone skin.',
    950, 1099, cat_face, 'Kapha', '100ml', 120, 'active', false, false, 4.4, 67,
    ARRAY['Paraben Free', 'Cruelty Free', 'SLS Free', 'Clinically Tested']
  );

  -- Sandalwood Turmeric Soap
  INSERT INTO public.products (name, slug, subtitle, description, price, category_id, dosha, net_weight, stock_quantity, status, featured, is_new, badge, rating, review_count, tags)
  VALUES (
    'Sandalwood & Turmeric', 'sandalwood-turmeric-soap',
    '120g | Artisan Soap Bar',
    'A hand-milled masterpiece that clarifies and brightens with every wash.',
    450, cat_soap, 'Tridoshic', '120g', 300, 'active', true, false, 'Best Seller', 4.9, 112,
    ARRAY['Vegan', 'Palm Oil Free', 'Cruelty Free', 'Handcrafted']
  );

  -- Charcoal Mint Soap
  INSERT INTO public.products (name, slug, subtitle, description, price, category_id, dosha, net_weight, stock_quantity, status, featured, is_new, rating, review_count, tags)
  VALUES (
    'Charcoal & Mint', 'charcoal-mint-soap',
    '120g | Detox Soap Bar',
    'Deep detoxifying cleanse with a refreshing cooling finish.',
    425, cat_soap, 'Kapha', '120g', 200, 'active', false, true, 4.6, 78,
    ARRAY['Vegan', 'Cruelty Free', 'Natural Colors', 'Handcrafted']
  );

  -- Lavender Honey Soap
  INSERT INTO public.products (name, slug, subtitle, description, price, category_id, dosha, net_weight, stock_quantity, status, featured, is_new, rating, review_count, tags)
  VALUES (
    'Lavender & Honey', 'lavender-honey-soap',
    '120g | Calming Soap Bar',
    'Calming aromatherapy for a peaceful night ritual.',
    425, cat_soap, 'Vata', '120g', 180, 'active', false, false, 4.7, 54,
    ARRAY['Vegetarian', 'Cruelty Free', 'No Artificial Fragrance', 'Handcrafted']
  );

  -- Amla Hibiscus Shampoo
  INSERT INTO public.products (name, slug, subtitle, description, price, category_id, dosha, net_weight, stock_quantity, status, featured, is_new, badge, rating, review_count, tags)
  VALUES (
    'Amla & Hibiscus', 'amla-hibiscus-shampoo',
    '200ml | Strengthening Shampoo',
    'Ancient formulation to strengthen roots and prevent breakage.',
    850, cat_shampoo, 'Kapha', '200ml', 90, 'active', false, true, 'Scalp Care', 4.7, 89,
    ARRAY['SLS Free', 'Silicone Free', 'Cruelty Free', 'Dermatologically Tested']
  );

  -- Brahmi Shikakai Shampoo
  INSERT INTO public.products (name, slug, subtitle, description, price, category_id, dosha, net_weight, stock_quantity, status, featured, is_new, badge, rating, review_count, tags)
  VALUES (
    'Brahmi & Shikakai', 'brahmi-shikakai-shampoo',
    '200ml | Gentle Cleansing Shampoo',
    'Gentle cleanser that restores natural shine and vitality.',
    790, cat_shampoo, 'Tridoshic', '200ml', 110, 'active', false, false, 'Strength', 4.5, 61,
    ARRAY['Soap-Nut Based', 'Cruelty Free', 'Sulfate Free', 'pH Balanced']
  );

  -- Aloe Coconut Shampoo
  INSERT INTO public.products (name, slug, subtitle, description, price, original_price, category_id, dosha, net_weight, stock_quantity, status, featured, is_new, badge, rating, review_count, tags)
  VALUES (
    'Aloe & Coconut', 'aloe-coconut-shampoo',
    '200ml | Hydrating Shampoo',
    'Deeply moisturizing for dry, damaged and frizzy hair.',
    820, 950, cat_shampoo, 'Vata', '200ml', 75, 'active', false, false, 'Hydration', 4.6, 43,
    ARRAY['Paraben Free', 'Cruelty Free', 'Vegan', 'Frizz Control']
  );
END;
$$ LANGUAGE plpgsql;

-- ============================================================
-- HELPFUL VIEWS
-- ============================================================

-- Products with primary image and category
CREATE OR REPLACE VIEW public.v_products AS
SELECT
  p.*,
  c.name AS category_name,
  c.slug AS category_slug,
  (SELECT url FROM public.product_images pi WHERE pi.product_id = p.id AND pi.is_primary = true LIMIT 1) AS primary_image_url
FROM public.products p
LEFT JOIN public.categories c ON c.id = p.category_id
WHERE p.status = 'active';

-- Products with ingredients
CREATE OR REPLACE VIEW public.v_product_ingredients AS
SELECT
  p.id AS product_id,
  p.name AS product_name,
  i.id AS ingredient_id,
  i.name AS ingredient_name,
  i.dosha AS ingredient_dosha,
  i.benefit AS ingredient_benefit
FROM public.products p
JOIN public.product_ingredients pi ON pi.product_id = p.id
JOIN public.ingredients i ON i.id = pi.ingredient_id;

-- ============================================================
-- END OF SCHEMA
-- ============================================================
