import React, { useState } from 'react';
import { Search, MapPin, ChevronDown, ShoppingCart, Menu } from 'lucide-react';

interface HeaderProps {
  onLoginClick: () => void;
  cartCount: number;
}

export function Header({ onLoginClick, cartCount }: HeaderProps) {
  const [searchCategory, setSearchCategory] = useState('All');
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  return (
    <header className="bg-[#131A22] text-white">
      {/* Main Header */}
      <div className="flex items-center px-4 py-2 max-w-[1500px] mx-auto">
        {/* Logo */}
        <div className="flex items-center mr-4">
          <div className="text-white text-xl font-bold bg-gradient-to-r from-orange-400 to-orange-500 bg-clip-text text-transparent">
            amazon
          </div>
          <span className="text-xs text-gray-300 ml-1">.com</span>
        </div>

        {/* Deliver to */}
        <div className="hidden md:flex items-center mr-4 text-sm hover:border border-white p-2 rounded cursor-pointer">
          <MapPin className="w-4 h-4 mr-1" />
          <div>
            <div className="text-xs text-gray-300">Deliver to</div>
            <div className="font-bold">India</div>
          </div>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-3xl mx-4">
          <div className="flex">
            <select 
              className="bg-gray-200 text-black px-3 py-2 rounded-l-md border-r border-gray-300 text-sm focus:outline-none"
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Electronics">Electronics</option>
              <option value="Fashion">Fashion</option>
              <option value="Home">Home & Kitchen</option>
              <option value="Books">Books</option>
              <option value="Sports">Sports</option>
            </select>
            <input
              type="text"
              placeholder="Search Amazon"
              className="flex-1 px-4 py-2 text-black focus:outline-none"
            />
            <button className="bg-orange-400 hover:bg-orange-500 px-4 py-2 rounded-r-md transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Language */}
        <div className="hidden md:flex items-center mr-4 text-sm hover:border border-white p-2 rounded cursor-pointer">
          <img src="https://flagcdn.com/w20/us.png" alt="US" className="w-6 h-4 mr-1" />
          <span>EN</span>
          <ChevronDown className="w-3 h-3 ml-1" />
        </div>

        {/* Account */}
        <div 
          className="relative mr-4 text-sm hover:border border-white p-2 rounded cursor-pointer"
          onClick={() => setShowAccountMenu(!showAccountMenu)}
        >
          <div className="text-xs text-gray-300">Hello, sign in</div>
          <div className="font-bold flex items-center">
            Account & Lists <ChevronDown className="w-3 h-3 ml-1" />
          </div>
          
          {showAccountMenu && (
            <div className="absolute top-full right-0 mt-1 bg-white text-black rounded-md shadow-lg w-80 z-50">
              <div className="p-4">
                <button 
                  onClick={onLoginClick}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-black py-2 px-4 rounded mb-3 font-medium transition-colors"
                >
                  Sign in
                </button>
                <p className="text-sm text-center">
                  New customer? <button onClick={onLoginClick} className="text-blue-600 hover:underline">Start here.</button>
                </p>
              </div>
              <div className="border-t p-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <h3 className="font-semibold mb-2">Your Lists</h3>
                    <ul className="space-y-1 text-gray-600">
                      <li className="hover:text-orange-500 cursor-pointer">Create a List</li>
                      <li className="hover:text-orange-500 cursor-pointer">Find a List or Registry</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Your Account</h3>
                    <ul className="space-y-1 text-gray-600">
                      <li className="hover:text-orange-500 cursor-pointer">Account</li>
                      <li className="hover:text-orange-500 cursor-pointer">Orders</li>
                      <li className="hover:text-orange-500 cursor-pointer">Recommendations</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Returns & Orders */}
        <div className="hidden md:block mr-4 text-sm hover:border border-white p-2 rounded cursor-pointer">
          <div className="text-xs text-gray-300">Returns</div>
          <div className="font-bold">& Orders</div>
        </div>

        {/* Cart */}
        <div className="flex items-center text-sm hover:border border-white p-2 rounded cursor-pointer">
          <div className="relative">
            <ShoppingCart className="w-8 h-8" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-400 text-black rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                {cartCount}
              </span>
            )}
          </div>
          <span className="font-bold ml-2">Cart</span>
        </div>
      </div>

      {/* Secondary Navigation */}
      <div className="bg-[#232F3E] py-2">
        <div className="flex items-center px-4 max-w-[1500px] mx-auto">
          <button className="flex items-center mr-6 text-sm hover:border border-white p-1 rounded">
            <Menu className="w-4 h-4 mr-2" />
            All
          </button>
          <nav className="hidden md:flex space-x-6 text-sm">
            <a href="#" className="hover:border border-white p-1 rounded transition-all">Today's Deals</a>
            <a href="#" className="hover:border border-white p-1 rounded transition-all">Prime Video</a>
            <a href="#" className="hover:border border-white p-1 rounded transition-all">Registry</a>
            <a href="#" className="hover:border border-white p-1 rounded transition-all">Gift Cards</a>
            <a href="#" className="hover:border border-white p-1 rounded transition-all">Customer Service</a>
            <a href="#" className="hover:border border-white p-1 rounded transition-all">Sell</a>
          </nav>
        </div>
      </div>

      {/* Info Bar */}
      <div className="bg-[#37475A] py-2 text-center text-sm">
        <div className="max-w-[1500px] mx-auto px-4">
          You are on amazon.com. You can also shop on Amazon India for millions of products with fast local delivery.{' '}
          <button className="text-cyan-300 hover:underline">Click here to go to amazon.in</button>
        </div>
      </div>
    </header>
  );
}