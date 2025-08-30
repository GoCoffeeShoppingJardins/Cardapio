import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, Heart, Star, Plus, Minus, Coffee, Cookie, Sandwich, Clock, MapPin, Phone } from 'lucide-react';

function GoCoffeeMenu() {
  const [selectedCategory, setSelectedCategory] = useState('cafes');
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [animatedProducts, setAnimatedProducts] = useState([]);

  // Animação de entrada
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Animação escalonada dos produtos
  useEffect(() => {
    setAnimatedProducts([]);
    const timer = setTimeout(() => {
      const products = filteredProducts;
      products.forEach((_, index) => {
        setTimeout(() => {
          setAnimatedProducts(prev => [...prev, index]);
        }, index * 100);
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [selectedCategory]);

  const categories = [
    { id: 'cafes', name: 'Cafés', icon: Coffee },
    { id: 'doces', name: 'Doces', icon: Cookie },
    { id: 'salgados', name: 'Salgados', icon: Sandwich }
  ];

  const products = {
    cafes: [
      {
        id: 1,
        name: 'Espresso Tradicional',
        description: 'Café expresso tradicional com blend especial da casa',
        price: 4.50,
        image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=300&h=200&fit=crop&crop=center',
        emoji: '☕',
        rating: 4.8,
        time: '2-3 min'
      },
      {
        id: 2,
        name: 'Cappuccino Cremoso',
        description: 'Espresso com leite vaporizado e espuma cremosa',
        price: 6.90,
        image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=300&h=200&fit=crop&crop=center',
        emoji: '☕',
        rating: 4.9,
        time: '3-4 min'
      },
      {
        id: 3,
        name: 'Café com Leite',
        description: 'Café coado com leite quente e açúcar a gosto',
        price: 5.50,
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=200&fit=crop&crop=center',
        emoji: '☕',
        rating: 4.7,
        time: '2-3 min'
      },
      {
        id: 4,
        name: 'Mocha Chocolate',
        description: 'Espresso com chocolate quente e chantilly',
        price: 8.90,
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop&crop=center',
        emoji: '☕',
        rating: 4.8,
        time: '4-5 min'
      }
    ],
    doces: [
      {
        id: 5,
        name: 'Brownie de Chocolate',
        description: 'Brownie caseiro com chocolate belga e nozes',
        price: 7.50,
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300&h=200&fit=crop&crop=center',
        emoji: '🍰',
        rating: 4.9,
        time: '1-2 min'
      },
      {
        id: 6,
        name: 'Cheesecake de Frutas Vermelhas',
        description: 'Cheesecake cremoso com calda de frutas vermelhas',
        price: 9.90,
        image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=300&h=200&fit=crop&crop=center',
        emoji: '🍰',
        rating: 4.8,
        time: '1-2 min'
      },
      {
        id: 7,
        name: 'Cookie Americana',
        description: 'Cookie caseiro com gotas de chocolate',
        price: 4.90,
        image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300&h=200&fit=crop&crop=center',
        emoji: '🍪',
        rating: 4.7,
        time: '1 min'
      }
    ],
    salgados: [
      {
        id: 8,
        name: 'Pão de Açúcar',
        description: 'Pão francês com manteiga artesanal',
        price: 3.50,
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=200&fit=crop&crop=center',
        emoji: '🥖',
        rating: 4.6,
        time: '2-3 min'
      },
      {
        id: 9,
        name: 'Sanduíche Natural',
        description: 'Peito de peru, queijo, alface e tomate no pão integral',
        price: 8.90,
        image: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=300&h=200&fit=crop&crop=center',
        emoji: '🥪',
        rating: 4.7,
        time: '3-4 min'
      },
      {
        id: 10,
        name: 'Croissant Presunto e Queijo',
        description: 'Croissant folhado com presunto e queijo derretido',
        price: 6.50,
        image: 'https://images.unsplash.com/photo-1555507036-ab794f27ec58?w=300&h=200&fit=crop&crop=center',
        emoji: '🥐',
        rating: 4.8,
        time: '3-4 min'
      }
    ]
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem && existingItem.quantity > 1) {
      setCart(cart.map(item => 
        item.id === productId 
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ));
    } else {
      setCart(cart.filter(item => item.id !== productId));
    }
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const filteredProducts = products[selectedCategory].filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Loading Animation
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          {/* Logo animado */}
          <div className="mb-8 animate-bounce">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Coffee className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">Go Coffee</h1>
            <p className="text-green-400">Preparando seu cardápio...</p>
          </div>
          
          {/* Barra de progresso */}
          <div className="w-64 h-2 bg-gray-700 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full animate-pulse"></div>
          </div>
          
          {/* Grãos de café animados */}
          <div className="flex justify-center mt-8 space-x-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 bg-green-500 rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 animate-fadeIn">
      {/* Header */}
      <header className="bg-black text-white sticky top-0 z-50 shadow-2xl border-b border-green-500">
        <div className="max-w-4xl mx-auto px-4 py-4 animate-slideDown">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4 animate-pulse">
                <Coffee className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Go Coffee</h1>
                <p className="text-green-400 text-sm">Life begins after coffee</p>
              </div>
            </div>
            <div className="relative animate-bounce">
              <ShoppingCart className="w-6 h-6 text-green-400" />
              {getCartItemCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {getCartItemCount()}
                </span>
              )}
            </div>
          </div>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
            />
          </div>
        </div>
      </header>

        {/* Categories */}
        <div className="flex space-x-2 mb-6 overflow-x-auto animate-slideUp" style={{ animationDelay: '0.2s' }}>
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center px-6 py-3 rounded-full whitespace-nowrap transition-all duration-300 hover:scale-105 ${
                  selectedCategory === category.id
                    ? 'bg-green-500 text-white shadow-lg shadow-green-500/25'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {filteredProducts.map((product, index) => (
            <div 
              key={product.id} 
              className={`bg-gray-800 rounded-xl shadow-xl overflow-hidden border border-gray-700 hover:border-green-500 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/10 ${
                animatedProducts.includes(index) ? 'animate-slideUp opacity-100' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Imagem do produto */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  onError={(e) => {
                    // Fallback para emoji se a imagem não carregar
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback emoji */}
                <div className="absolute inset-0 bg-gray-700 flex items-center justify-center text-6xl" style={{ display: 'none' }}>
                  {product.emoji}
                </div>
                
                {/* Overlay com gradiente */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                
                {/* Badge de categoria */}
                <div className="absolute top-3 left-3">
                  <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {categories.find(cat => cat.id === selectedCategory)?.name}
                  </span>
                </div>
                
                {/* Botão de favorito */}
                <button className="absolute top-3 right-3 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-gray-300 hover:text-red-400 transition-colors duration-300 hover:scale-110">
                  <Heart className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="mb-3">
                      <h3 className="font-bold text-white text-lg mb-2">{product.name}</h3>
                      <div className="flex items-center text-sm text-gray-400">
                        <Star className="w-3 h-3 text-yellow-400 mr-1 fill-current" />
                        <span className="mr-3">{product.rating}</span>
                        <Clock className="w-3 h-3 mr-1" />
                        <span>{product.time}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-400 mb-4 leading-relaxed">{product.description}</p>
                    <p className="text-2xl font-bold text-green-400">
                      R$ {product.price.toFixed(2)}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {cart.find(item => item.id === product.id) ? (
                      <div className="flex items-center space-x-3 animate-fadeIn">
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-red-600 transition-all duration-300 hover:scale-110"
                        >
                          <Minus className="w-4 h-4 text-white" />
                        </button>
                        <span className="w-8 text-center font-bold text-white text-lg">
                          {cart.find(item => item.id === product.id)?.quantity || 0}
                        </span>
                        <button
                          onClick={() => addToCart(product)}
                          className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center hover:bg-green-400 transition-all duration-300 hover:scale-110 shadow-lg"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-400 transition-all duration-300 flex items-center hover:scale-105 shadow-lg hover:shadow-green-500/25"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Adicionar
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Summary */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-green-500 p-4 shadow-2xl animate-slideUp">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div>
              <p className="font-bold text-white text-lg">Total: R$ {getCartTotal().toFixed(2)}</p>
              <p className="text-sm text-gray-400">{getCartItemCount()} itens</p>
            </div>
            <button className="bg-green-500 text-white px-8 py-4 rounded-xl hover:bg-green-400 transition-all duration-300 font-bold hover:scale-105 shadow-lg hover:shadow-green-500/25">
              Finalizar Pedido
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideDown {
          from { transform: translateY(-100px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes slideUp {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        .animate-fadeIn { animation: fadeIn 0.8s ease-out; }
        .animate-slideDown { animation: slideDown 0.6s ease-out; }
        .animate-slideUp { animation: slideUp 0.6s ease-out; }
      `}</style>
    </div>
  );
}

export default GoCoffeeMenu;