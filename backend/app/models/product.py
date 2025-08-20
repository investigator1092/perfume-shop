from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, Enum, Float, ForeignKey, JSON
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
import enum

from app.core.database import Base

class ProductType(str, enum.Enum):
    PERFUME = "perfume"
    COLOGNE = "cologne"
    BODY_SPRAY = "body_spray"
    ROOM_FRAGRANCE = "room_fragrance"
    CANDLE = "candle"
    ACCESSORY = "accessory"

class ProductStatus(str, enum.Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    OUT_OF_STOCK = "out_of_stock"
    DISCONTINUED = "discontinued"

class Product(Base):
    __tablename__ = "products"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    description = Column(Text, nullable=True)
    short_description = Column(String(500), nullable=True)
    
    # Basic info
    brand = Column(String(100), nullable=False, index=True)
    product_type = Column(Enum(ProductType), nullable=False)
    status = Column(Enum(ProductStatus), default=ProductStatus.ACTIVE)
    
    # Pricing
    base_price = Column(Float, nullable=False)
    sale_price = Column(Float, nullable=True)
    cost_price = Column(Float, nullable=True)
    
    # Inventory
    sku = Column(String(100), unique=True, nullable=False)
    stock_quantity = Column(Integer, default=0)
    low_stock_threshold = Column(Integer, default=5)
    
    # Product details
    volume = Column(String(50), nullable=True)  # e.g., "50ml", "100ml"
    concentration = Column(String(50), nullable=True)  # e.g., "Eau de Parfum", "Eau de Toilette"
    ingredients = Column(Text, nullable=True)
    notes = Column(JSON, nullable=True)  # Top, middle, base notes
    
    # SEO and marketing
    meta_title = Column(String(255), nullable=True)
    meta_description = Column(Text, nullable=True)
    keywords = Column(String(500), nullable=True)
    slug = Column(String(255), unique=True, nullable=False, index=True)
    
    # Features
    is_featured = Column(Boolean, default=False)
    is_new = Column(Boolean, default=False)
    is_bestseller = Column(Boolean, default=False)
    is_limited_edition = Column(Boolean, default=False)
    
    # Ratings and reviews
    average_rating = Column(Float, default=0.0)
    review_count = Column(Integer, default=0)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    published_at = Column(DateTime(timezone=True), nullable=True)
    
    # Foreign keys
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=True)
    
    # Relationships
    category = relationship("Category", back_populates="products")
    images = relationship("ProductImage", back_populates="product", cascade="all, delete-orphan")
    variants = relationship("ProductVariant", back_populates="product", cascade="all, delete-orphan")
    reviews = relationship("Review", back_populates="product")
    order_items = relationship("OrderItem", back_populates="product")
    cart_items = relationship("CartItem", back_populates="product")
    wishlist_items = relationship("Wishlist", back_populates="product")
    
    def __repr__(self):
        return f"<Product(id={self.id}, name='{self.name}', brand='{self.brand}')>"
    
    @property
    def current_price(self):
        return self.sale_price if self.sale_price else self.base_price
    
    @property
    def discount_percentage(self):
        if self.sale_price and self.base_price:
            return round(((self.base_price - self.sale_price) / self.base_price) * 100)
        return 0
    
    @property
    def is_on_sale(self):
        return self.sale_price is not None and self.sale_price < self.base_price
    
    @property
    def is_in_stock(self):
        return self.stock_quantity > 0
    
    @property
    def is_low_stock(self):
        return 0 < self.stock_quantity <= self.low_stock_threshold

class ProductImage(Base):
    __tablename__ = "product_images"
    
    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    image_url = Column(String(500), nullable=False)
    alt_text = Column(String(255), nullable=True)
    is_primary = Column(Boolean, default=False)
    sort_order = Column(Integer, default=0)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    product = relationship("Product", back_populates="images")
    
    def __repr__(self):
        return f"<ProductImage(id={self.id}, product_id={self.product_id})>"

class ProductVariant(Base):
    __tablename__ = "product_variants"
    
    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    name = Column(String(100), nullable=False)  # e.g., "50ml", "100ml"
    sku = Column(String(100), unique=True, nullable=False)
    
    # Pricing
    price = Column(Float, nullable=False)
    sale_price = Column(Float, nullable=True)
    
    # Inventory
    stock_quantity = Column(Integer, default=0)
    
    # Attributes
    attributes = Column(JSON, nullable=True)  # e.g., {"size": "50ml", "color": "clear"}
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    product = relationship("Product", back_populates="variants")
    
    def __repr__(self):
        return f"<ProductVariant(id={self.id}, name='{self.name}', product_id={self.product_id})>"
