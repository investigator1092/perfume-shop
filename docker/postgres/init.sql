-- Create database if it doesn't exist
SELECT 'CREATE DATABASE perfume_shop'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'perfume_shop')\gexec

-- Connect to the database
\c perfume_shop;

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Create custom types
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('customer', 'admin', 'staff');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE user_status AS ENUM ('active', 'inactive', 'suspended');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE product_type AS ENUM ('perfume', 'cologne', 'body_spray', 'room_fragrance', 'candle', 'accessory');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE product_status AS ENUM ('active', 'inactive', 'out_of_stock', 'discontinued');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE order_status AS ENUM ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE payment_status AS ENUM ('pending', 'authorized', 'paid', 'failed', 'refunded', 'partially_refunded');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE payment_method AS ENUM ('credit_card', 'debit_card', 'bank_transfer', 'paypal', 'apple_pay', 'google_pay');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
CREATE INDEX IF NOT EXISTS idx_products_category_id ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);
CREATE INDEX IF NOT EXISTS idx_categories_parent_id ON categories(parent_id);

-- Create full-text search indexes
CREATE INDEX IF NOT EXISTS idx_products_search ON products USING gin(to_tsvector('english', name || ' ' || description || ' ' || brand));
CREATE INDEX IF NOT EXISTS idx_categories_search ON categories USING gin(to_tsvector('english', name || ' ' || description));

-- Grant permissions
GRANT ALL PRIVILEGES ON DATABASE perfume_shop TO postgres;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO postgres;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO postgres;

-- Create a function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at columns
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_cart_updated_at BEFORE UPDATE ON cart FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_cart_items_updated_at BEFORE UPDATE ON cart_items FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_product_variants_updated_at BEFORE UPDATE ON product_variants FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create a function to generate order numbers
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TEXT AS $$
DECLARE
    order_num TEXT;
    year TEXT;
    month TEXT;
    day TEXT;
    sequence_num INTEGER;
BEGIN
    year := EXTRACT(YEAR FROM CURRENT_DATE)::TEXT;
    month := LPAD(EXTRACT(MONTH FROM CURRENT_DATE)::TEXT, 2, '0');
    day := LPAD(EXTRACT(DAY FROM CURRENT_DATE)::TEXT, 2, '0');
    
    SELECT COALESCE(MAX(CAST(SUBSTRING(order_number FROM 12) AS INTEGER)), 0) + 1
    INTO sequence_num
    FROM orders
    WHERE order_number LIKE year || month || day || '%';
    
    order_num := year || month || day || LPAD(sequence_num::TEXT, 4, '0');
    RETURN order_num;
END;
$$ LANGUAGE plpgsql;

-- Create a function to update product rating
CREATE OR REPLACE FUNCTION update_product_rating()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE products 
    SET 
        average_rating = (
            SELECT AVG(rating)::NUMERIC(3,2)
            FROM reviews 
            WHERE product_id = NEW.product_id AND is_approved = true
        ),
        review_count = (
            SELECT COUNT(*)
            FROM reviews 
            WHERE product_id = NEW.product_id AND is_approved = true
        )
    WHERE id = NEW.product_id;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for product rating updates
CREATE TRIGGER update_product_rating_trigger
    AFTER INSERT OR UPDATE OR DELETE ON reviews
    FOR EACH ROW EXECUTE FUNCTION update_product_rating();

-- Insert sample data for testing
INSERT INTO categories (name, description, slug, meta_title, meta_description) VALUES
('Perfumes', 'Luxury perfumes for women and men', 'perfumes', 'Perfumes - Luxury Fragrances', 'Discover our collection of luxury perfumes'),
('Colognes', 'Fresh and light colognes', 'colognes', 'Colognes - Fresh Fragrances', 'Explore our range of refreshing colognes'),
('Body Sprays', 'Light and affordable body sprays', 'body-sprays', 'Body Sprays - Light Fragrances', 'Find your perfect body spray'),
('Room Fragrances', 'Create the perfect atmosphere', 'room-fragrances', 'Room Fragrances - Home Scents', 'Transform your space with our room fragrances')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample products
INSERT INTO products (name, description, short_description, brand, product_type, status, base_price, sku, stock_quantity, volume, concentration, slug, category_id, is_featured, is_new) VALUES
('Chanel N°5 Eau de Parfum', 'The most famous perfume in the world, a timeless classic', 'Timeless classic fragrance', 'Chanel', 'perfume', 'active', 50000, 'CHANEL-001', 50, '50ml', 'Eau de Parfum', 'chanel-no5-edp', 1, true, false),
('Dior J''adore Eau de Parfum', 'A floral fruity fragrance that celebrates the renaissance of extreme femininity', 'Celebration of femininity', 'Dior', 'perfume', 'active', 42000, 'DIOR-001', 45, '50ml', 'Eau de Parfum', 'dior-jadore-edp', 1, true, false),
('Jo Malone London Wood Sage & Sea Salt', 'Fresh and mineral, this unisex fragrance captures the essence of a windswept shore', 'Fresh and mineral scent', 'Jo Malone London', 'cologne', 'active', 28000, 'JOMALONE-001', 60, '100ml', 'Cologne', 'jo-malone-wood-sage-sea-salt', 2, true, false)
ON CONFLICT (sku) DO NOTHING;
