import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  CurrencyDollarIcon,
  CheckIcon,
  StarIcon,
  GiftIcon,
  CreditCardIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';

const Tokens = () => {
  const { tokens, updateTokens } = useAuth();
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const tokenPackages = [
    {
      id: 1,
      tokens: 100,
      price: 9.99,
      bonus: 0,
      popular: false,
      description: 'Perfect for beginners'
    },
    {
      id: 2,
      tokens: 500,
      price: 39.99,
      bonus: 50,
      popular: false,
      description: 'Great for regular practice'
    },
    {
      id: 3,
      tokens: 1000,
      price: 69.99,
      bonus: 150,
      popular: true,
      description: 'Best value for serious learners'
    },
    {
      id: 4,
      tokens: 2000,
      price: 119.99,
      bonus: 400,
      popular: false,
      description: 'Maximum savings'
    }
  ];

  const handlePurchase = (pkg) => {
    setSelectedPackage(pkg);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    if (selectedPackage) {
      const totalTokens = selectedPackage.tokens + selectedPackage.bonus;
      updateTokens(tokens + totalTokens);
      setShowPaymentModal(false);
      setSelectedPackage(null);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Purchase Tokens</h1>
        <p className="text-lg text-gray-600 mb-6">
          Buy tokens to practice with native speakers and unlock premium features
        </p>
        <div className="bg-primary-50 rounded-xl p-6 max-w-md mx-auto">
          <div className="flex items-center justify-center space-x-3">
            <CurrencyDollarIcon className="w-8 h-8 text-primary-600" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-700">{tokens}</div>
              <div className="text-sm text-primary-600">Current Balance</div>
            </div>
          </div>
        </div>
      </div>

      {/* Token Packages */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tokenPackages.map((pkg) => (
          <div
            key={pkg.id}
            className={`card hover:shadow-lg transition-shadow relative ${
              pkg.popular ? 'ring-2 ring-primary-500' : ''
            }`}
          >
            {pkg.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
            )}
            
            <div className="text-center">
              <div className="mb-4">
                <div className="text-3xl font-bold text-gray-900">{pkg.tokens}</div>
                <div className="text-sm text-gray-600">tokens</div>
                {pkg.bonus > 0 && (
                  <div className="mt-2 flex items-center justify-center space-x-1">
                    <GiftIcon className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-600 font-medium">
                      +{pkg.bonus} bonus
                    </span>
                  </div>
                )}
              </div>

              <div className="mb-4">
                <div className="text-2xl font-bold text-gray-900">
                  {formatPrice(pkg.price)}
                </div>
                <div className="text-sm text-gray-600">
                  {formatPrice(pkg.price / (pkg.tokens + pkg.bonus))} per token
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-6">{pkg.description}</p>

              <button
                onClick={() => handlePurchase(pkg)}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                  pkg.popular
                    ? 'bg-primary-600 hover:bg-primary-700 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                }`}
              >
                Purchase
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Benefits Section */}
      <div className="bg-gray-50 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
          Why Choose Our Token System?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <CurrencyDollarIcon className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Pay Per Use</h3>
            <p className="text-gray-600">
              Only pay for the time you actually spend practicing. No monthly subscriptions required.
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <GiftIcon className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Bonus Tokens</h3>
            <p className="text-gray-600">
              Get extra tokens with larger packages. The more you buy, the more you save.
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <ShieldCheckIcon className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure Payments</h3>
            <p className="text-gray-600">
              All transactions are encrypted and secure. Your payment information is protected.
            </p>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-white rounded-xl border border-gray-200 p-8">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
          How Token Usage Works
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
              1
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Purchase Tokens</h3>
            <p className="text-gray-600">
              Buy a token package that fits your learning needs. Tokens never expire.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
              2
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Start a Call</h3>
            <p className="text-gray-600">
              Connect with a language partner and begin your practice session.
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
              3
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Tokens Deducted</h3>
            <p className="text-gray-600">
              Tokens are automatically deducted at 1 token per minute of conversation.
            </p>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && selectedPackage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Complete Purchase</h3>
            
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Package:</span>
                <span className="font-medium">{selectedPackage.tokens} tokens</span>
              </div>
              {selectedPackage.bonus > 0 && (
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Bonus:</span>
                  <span className="font-medium text-green-600">+{selectedPackage.bonus} tokens</span>
                </div>
              )}
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Total tokens:</span>
                <span className="font-medium">{selectedPackage.tokens + selectedPackage.bonus}</span>
              </div>
              <div className="border-t border-gray-200 pt-2">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total:</span>
                  <span className="text-lg font-bold text-gray-900">
                    {formatPrice(selectedPackage.price)}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium flex items-center justify-center">
                <CreditCardIcon className="w-5 h-5 mr-2" />
                Pay with Credit Card
              </button>
              <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 px-4 rounded-lg font-medium flex items-center justify-center">
                <span className="mr-2">💳</span>
                Pay with PayPal
              </button>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowPaymentModal(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handlePaymentSuccess}
                className="flex-1 btn-primary"
              >
                Complete Purchase
              </button>
            </div>

            <p className="text-xs text-gray-500 text-center mt-4">
              This is a demo. No real payment will be processed.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tokens;

