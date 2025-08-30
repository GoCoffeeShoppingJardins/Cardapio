import { useState, useEffect } from 'react';
import { Search, Coffee, Cookie, Salad, Star, Heart, Plus } from 'lucide-react';
import './App.css';

const CoffeeMenu = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState(new Set());
  const [isChangingCategory, setIsChangingCategory] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Loading effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const categories = [
    { id: 'all', name: 'Todos', icon: Coffee },
    { id: 'coffee', name: 'Cafés', icon: Coffee },
    { id: 'sweet', name: 'Doces', icon: Cookie },
    { id: 'savory', name: 'Salgados', icon: Salad }
  ];

  const products = [
    {
      id: 1,
      name: 'Espresso Tradicional',
      category: 'coffee',
      price: 3.50,
      rating: 4.8,
      reviews: 123,
      description: 'Café expresso tradicional com blend especial da casa',
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Cappuccino Cremoso',
      category: 'coffee',
      price: 5.80,
      rating: 4.9,
      reviews: 98,
      description: 'Cappuccino cremoso com espuma de leite vaporizado',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      name: 'Latte Artístico',
      category: 'coffee',
      price: 6.20,
      rating: 4.7,
      reviews: 87,
      description: 'Latte com arte em espuma e toque especial',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      name: 'Brownie de Chocolate',
      category: 'sweet',
      price: 7.90,
      rating: 4.6,
      reviews: 156,
      description: 'Brownie artesanal com chocolate belga',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop'
    },
    {
      id: 5,
      name: 'Cheesecake de Frutas',
      category: 'sweet',
      price: 8.50,
      rating: 4.8,
      reviews: 92,
      description: 'Cheesecake cremoso com calda de frutas vermelhas',
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop'
    },
    {
      id: 6,
      name: 'Croissant Francês',
      category: 'savory',
      price: 4.20,
      rating: 4.5,
      reviews: 67,
      description: 'Croissant artesanal com presunto e queijo',
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop'
    },
    {
      id: 7,
      name: 'Sanduíche Natural',
      category: 'savory',
      price: 6.80,
      rating: 4.4,
      reviews: 89,
      description: 'Sanduíche natural com ingredientes frescos',
      image: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=400&h=300&fit=crop'
    },
    {
      id: 8,
      name: 'Quiche de Legumes',
      category: 'savory',
      price: 8.90,
      rating: 4.7,
      reviews: 74,
      description: 'Quiche artesanal com legumes da estação',
      image: 'https://images.unsplash.com/photo-1603046891744-03042ed1deb8?w=400&h=300&fit=crop'
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  const handleCategoryChange = (categoryId) => {
    if (categoryId === selectedCategory) return;
    
    setIsChangingCategory(true);
    
    setTimeout(() => {
      setSelectedCategory(categoryId);
      setTimeout(() => {
        setIsChangingCategory(false);
      }, 200);
    }, 150);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < Math.floor(rating) ? 'star-filled' : 'star-empty'}
      />
    ));
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
  
        <h1 className="loading-text">Go Coffee</h1>
        <p className="loading-subtitle">Go live your life</p>
        <div className="loading-progress">
          <div className="loading-bar"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Header */}
      <header className="header">
        <div className="logo-container">
          <img 
            src="/logo-go-coffee.png" 
            alt="Go Coffee Logo" 
            className="logo"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          <div className="logo-fallback">
             <img 
              src="/logo.jpg" 
              alt="Go Coffee Logo" 
              className="fallback-logo-img"
            />
          </div>
        </div>
        <h1>Go Coffee</h1>
        <p>Go live your life</p>
      </header>

      {/* Search */}
      <div className="search-container">
        <div className="search-box">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            className="search-input"
            placeholder="Buscar produtos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Categories */}
      <div className="categories">
        {categories.map(category => {
          const IconComponent = category.icon;
          return (
            <button
              key={category.id}
              className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => handleCategoryChange(category.id)}
            >
              <IconComponent size={20} />
              {category.name}
            </button>
          );
        })}
      </div>

      {/* Products Grid */}
      <div className={`products-grid ${isChangingCategory ? 'changing' : 'loaded'}`}>
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
              loading="lazy"
            />
            <div className="product-content">
              <div className="product-header">
                <h3 className="product-title">{product.name}</h3>
                <button
                  className={`favorite-btn ${favorites.has(product.id) ? 'active' : ''}`}
                  onClick={() => toggleFavorite(product.id)}
                >
                  <Heart size={20} />
                </button>
              </div>
              
              <div className="product-rating">
                {renderStars(product.rating)}
                <span className="rating-text">
                  {product.rating} ({product.reviews})
                </span>
              </div>
              
              <p className="product-description">{product.description}</p>
              
              <div className="product-footer">
                <span className="product-price">R$ {product.price.toFixed(2)}</span>     
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoffeeMenu;