'use client' // This was necessary in order for useState to work in Next.js 13 app directory. Otherwise it generated an error and it would not run. Author: Franklin.

import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Minus, Trash2, Book, MapPin, Package } from 'lucide-react';

// Sample book data - In production, this would come from your backend API
const SAMPLE_BOOKS = [
  {
    isbn: '978-0-06-112008-4',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    price: 24.99,
    description: 'A classic of modern American literature',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop'
  },
  {
    isbn: '978-0-14-028329-3',
    title: '1984',
    author: 'George Orwell',
    price: 19.99,
    description: 'A dystopian social science fiction novel',
    stock: 23,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop'
  },
  {
    isbn: '978-0-7432-7356-5',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    price: 22.50,
    description: 'A portrait of the Jazz Age',
    stock: 18,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop'
  },
  {
    isbn: '978-0-452-28423-4',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    price: 18.99,
    description: 'A romantic novel of manners',
    stock: 12,
    image: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400&h=600&fit=crop'
  },
  {
    isbn: '978-0-14-303943-3',
    title: 'Crime and Punishment',
    author: 'Fyodor Dostoevsky',
    price: 26.99,
    description: 'A psychological exploration of morality',
    stock: 8,
    image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit=crop'
  },
  {
    isbn: '978-0-7432-4722-1',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    price: 21.99,
    description: 'A story of teenage rebellion',
    stock: 20,
    image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=600&fit=crop'
  }
];

const DELIVERY_OPTIONS = [
  { id: 'standard', name: 'Standard Delivery', days: '5-7 business days', price: 5.99 },
  { id: 'express', name: 'Express Delivery', days: '2-3 business days', price: 12.99 },
  { id: 'international', name: 'International Delivery', days: '10-15 business days', price: 24.99 }
];

export default function BookstoreApp() {
  const [cart, setCart] = useState([]);
  const [view, setView] = useState('catalog'); // catalog, cart, checkout, confirmation
  const [selectedDelivery, setSelectedDelivery] = useState('standard');
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    country: '',
    postalCode: ''
  });
  const [orderNumber, setOrderNumber] = useState('');

  const addToCart = (book) => {
    const existing = cart.find(item => item.isbn === book.isbn);
    if (existing) {
      setCart(cart.map(item =>
        item.isbn === book.isbn
          ? { ...item, quantity: Math.min(item.quantity + 1, book.stock) }
          : item
      ));
    } else {
      setCart([...cart, { ...book, quantity: 1 }]);
    }
  };

  const updateQuantity = (isbn, delta) => {
    setCart(cart.map(item =>
      item.isbn === isbn
        ? { ...item, quantity: Math.max(1, Math.min(item.quantity + delta, item.stock)) }
        : item
    ));
  };

  const removeFromCart = (isbn) => {
    setCart(cart.filter(item => item.isbn !== isbn));
  };

  const getSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const getDeliveryPrice = () => {
    const option = DELIVERY_OPTIONS.find(o => o.id === selectedDelivery);
    return option ? option.price : 0;
  };

  const getTotal = () => {
    return getSubtotal() + getDeliveryPrice();
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setView('checkout');
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // Generate order number
    const orderNum = 'ORD-' + Date.now().toString().slice(-8);
    setOrderNumber(orderNum);
    
    // In production, send order to backend API here
    console.log('Order placed:', {
      orderNumber: orderNum,
      customer: customerInfo,
      items: cart,
      delivery: selectedDelivery,
      total: getTotal()
    });
    
    setView('confirmation');
  };

  const resetOrder = () => {
    setCart([]);
    setView('catalog');
    setCustomerInfo({
      name: '',
      email: '',
      address: '',
      city: '',
      country: '',
      postalCode: ''
    });
    setSelectedDelivery('standard');
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <header className="border-b border-gray-300 py-6 px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Book className="w-8 h-8" />
            <h1 className="text-2xl font-serif">Rare & Fine Books</h1>
          </div>
          <button
            onClick={() => setView('cart')}
            className="relative flex items-center gap-2 px-4 py-2 border border-black hover:bg-gray-50 transition"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-12">
        {/* Catalog View */}
        {view === 'catalog' && (
          <div>
            <h2 className="text-3xl font-serif mb-8">Our Collection</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SAMPLE_BOOKS.map(book => (
                <div key={book.isbn} className="border border-gray-300 p-6">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-64 object-cover mb-4"
                  />
                  <h3 className="text-xl font-serif mb-2">{book.title}</h3>
                  <p className="text-gray-600 mb-1">{book.author}</p>
                  <p className="text-sm text-gray-500 mb-3">{book.description}</p>
                  <p className="text-sm text-gray-500 mb-3">ISBN: {book.isbn}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold">${book.price.toFixed(2)}</span>
                    <span className="text-sm text-gray-500">{book.stock} in stock</span>
                  </div>
                  <button
                    onClick={() => addToCart(book)}
                    className="w-full mt-4 py-2 border border-black hover:bg-black hover:text-white transition"
                    disabled={book.stock === 0}
                  >
                    {book.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cart View */}
        {view === 'cart' && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-serif">Shopping Cart</h2>
              <button
                onClick={() => setView('catalog')}
                className="px-4 py-2 border border-black hover:bg-gray-50"
              >
                Continue Shopping
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-xl text-gray-500 mb-4">Your cart is empty</p>
                <button
                  onClick={() => setView('catalog')}
                  className="px-6 py-3 border border-black hover:bg-black hover:text-white transition"
                >
                  Browse Books
                </button>
              </div>
            ) : (
              <div>
                <div className="space-y-4 mb-8">
                  {cart.map(item => (
                    <div key={item.isbn} className="border border-gray-300 p-6 flex gap-6">
                      <img src={item.image} alt={item.title} className="w-24 h-36 object-cover" />
                      <div className="flex-1">
                        <h3 className="text-xl font-serif mb-1">{item.title}</h3>
                        <p className="text-gray-600 mb-2">{item.author}</p>
                        <p className="text-sm text-gray-500 mb-4">ISBN: {item.isbn}</p>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2 border border-gray-300">
                            <button
                              onClick={() => updateQuantity(item.isbn, -1)}
                              className="p-2 hover:bg-gray-100"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="px-4">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.isbn, 1)}
                              className="p-2 hover:bg-gray-100"
                              disabled={item.quantity >= item.stock}
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.isbn)}
                            className="p-2 hover:bg-gray-100"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                        <p className="text-sm text-gray-500">${item.price.toFixed(2)} each</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-300 pt-6">
                  <div className="flex justify-between text-xl mb-6">
                    <span>Subtotal:</span>
                    <span className="font-bold">${getSubtotal().toFixed(2)}</span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="w-full py-3 bg-black text-white hover:bg-gray-800 transition"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Checkout View */}
        {view === 'checkout' && (
          <div>
            <h2 className="text-3xl font-serif mb-8">Checkout</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="space-y-6">
                  <div className="border border-gray-300 p-6">
                    <h3 className="text-xl font-serif mb-4 flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      Delivery Information
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm mb-2">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={customerInfo.name}
                          onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                          className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:border-black"
                        />
                      </div>
                      <div>
                        <label className="block text-sm mb-2">Email *</label>
                        <input
                          type="email"
                          required
                          value={customerInfo.email}
                          onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                          className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:border-black"
                        />
                      </div>
                      <div>
                        <label className="block text-sm mb-2">Address *</label>
                        <input
                          type="text"
                          required
                          value={customerInfo.address}
                          onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                          className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:border-black"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm mb-2">City *</label>
                          <input
                            type="text"
                            required
                            value={customerInfo.city}
                            onChange={(e) => setCustomerInfo({...customerInfo, city: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:border-black"
                          />
                        </div>
                        <div>
                          <label className="block text-sm mb-2">Postal Code *</label>
                          <input
                            type="text"
                            required
                            value={customerInfo.postalCode}
                            onChange={(e) => setCustomerInfo({...customerInfo, postalCode: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:border-black"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm mb-2">Country *</label>
                        <input
                          type="text"
                          required
                          value={customerInfo.country}
                          onChange={(e) => setCustomerInfo({...customerInfo, country: e.target.value})}
                          className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:border-black"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border border-gray-300 p-6">
                    <h3 className="text-xl font-serif mb-4 flex items-center gap-2">
                      <Package className="w-5 h-5" />
                      Delivery Method
                    </h3>
                    <div className="space-y-3">
                      {DELIVERY_OPTIONS.map(option => (
                        <label
                          key={option.id}
                          className="flex items-center gap-3 p-4 border border-gray-300 cursor-pointer hover:bg-gray-50"
                        >
                          <input
                            type="radio"
                            name="delivery"
                            value={option.id}
                            checked={selectedDelivery === option.id}
                            onChange={(e) => setSelectedDelivery(e.target.value)}
                            className="w-4 h-4"
                          />
                          <div className="flex-1">
                            <p className="font-semibold">{option.name}</p>
                            <p className="text-sm text-gray-600">{option.days}</p>
                          </div>
                          <span className="font-bold">${option.price.toFixed(2)}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handlePlaceOrder}
                    className="w-full py-3 bg-black text-white hover:bg-gray-800 transition"
                  >
                    Place Order
                  </button>
                </div>
              </div>

              <div>
                <div className="border border-gray-300 p-6 sticky top-8">
                  <h3 className="text-xl font-serif mb-4">Order Summary</h3>
                  <div className="space-y-3 mb-6">
                    {cart.map(item => (
                      <div key={item.isbn} className="flex justify-between text-sm">
                        <span>{item.title} × {item.quantity}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-gray-300 pt-4 space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>${getSubtotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery:</span>
                      <span>${getDeliveryPrice().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold pt-2 border-t border-gray-300">
                      <span>Total:</span>
                      <span>${getTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Confirmation View */}
        {view === 'confirmation' && (
          <div className="max-w-2xl mx-auto text-center">
            <div className="border border-gray-300 p-12">
              <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-serif mb-4">Order Confirmed</h2>
              <p className="text-xl mb-2">Order Number: <strong>{orderNumber}</strong></p>
              <p className="text-gray-600 mb-8">Thank you for your order. You will receive a confirmation email shortly.</p>
              
              <div className="border border-gray-300 p-6 mb-8 text-left">
                <h3 className="text-xl font-serif mb-4">Payment Instructions</h3>
                <p className="mb-4">Please transfer the total amount to the following bank account:</p>
                <div className="bg-gray-50 p-4 font-mono text-sm space-y-2">
                  <div><strong>Bank Name:</strong> National Trust Bank</div>
                  <div><strong>Account Name:</strong> Rare & Fine Books Ltd.</div>
                  <div><strong>Account Number:</strong> 1234-5678-9012-3456</div>
                  <div><strong>SWIFT/BIC:</strong> NTBKUS33</div>
                  <div><strong>Amount:</strong> ${getTotal().toFixed(2)}</div>
                  <div><strong>Reference:</strong> {orderNumber}</div>
                </div>
                <p className="mt-4 text-sm text-gray-600">
                  Please include your order number ({orderNumber}) in the payment reference. 
                  Your order will be processed once we receive your payment.
                </p>
              </div>

              <div className="border border-gray-300 p-6 mb-8 text-left">
                <h3 className="text-xl font-serif mb-4">Order Details</h3>
                <div className="space-y-2 mb-4">
                  {cart.map(item => (
                    <div key={item.isbn} className="flex justify-between text-sm">
                      <span>{item.title} × {item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-300 pt-2 space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span>${getSubtotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Delivery:</span>
                    <span>${getDeliveryPrice().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold pt-2 border-t border-gray-300">
                    <span>Total:</span>
                    <span>${getTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="border border-gray-300 p-6 mb-8 text-left">
                <h3 className="text-xl font-serif mb-4">Delivery Address</h3>
                <div className="text-sm">
                  <p>{customerInfo.name}</p>
                  <p>{customerInfo.address}</p>
                  <p>{customerInfo.city}, {customerInfo.postalCode}</p>
                  <p>{customerInfo.country}</p>
                  <p className="mt-2">{customerInfo.email}</p>
                </div>
              </div>

              <button
                onClick={resetOrder}
                className="px-8 py-3 border border-black hover:bg-black hover:text-white transition"
              >
                Return to Catalog
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-gray-300 mt-16 py-8 px-8 text-center text-sm text-gray-600">
        <p>© 2025 Rare & Fine Books. All rights reserved.</p>
      </footer>
    </div>
  );
}