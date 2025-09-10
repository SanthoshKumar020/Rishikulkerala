import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, Shield, CheckCircle, CreditCardIcon, Smartphone } from "lucide-react";

export default function PaymentPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50">
      <div className="container mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Payment Portal
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Secure and convenient payment options for your yoga journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {/* Course Payment Card */}
          <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-white">
            <CardHeader className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                <CreditCard className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-xl font-bold text-green-800">
                Course Payments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-gray-700 mb-4">
                    Pay for yoga courses and teacher training programs
                  </p>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>50 Hours Yoga TTC</span>
                      <span className="font-bold text-green-700">$1,200</span>
                    </div>
                    <div className="flex justify-between">
                      <span>200 Hours Yoga TTC</span>
                      <span className="font-bold text-green-700">$2,500</span>
                    </div>
                    <div className="flex justify-between">
                      <span>300 Hours Yoga TTC</span>
                      <span className="font-bold text-green-700">$3,200</span>
                    </div>
                  </div>
                </div>
                <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                  Pay for Course
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Retreat Payment Card */}
          <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-white">
            <CardHeader className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Smartphone className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle className="text-xl font-bold text-blue-800">
                Retreat Payments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-gray-700 mb-4">
                    Book and pay for yoga retreats and wellness programs
                  </p>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>7 Days Retreat</span>
                      <span className="font-bold text-blue-700">$850</span>
                    </div>
                    <div className="flex justify-between">
                      <span>14 Days Retreat</span>
                      <span className="font-bold text-blue-700">$1,600</span>
                    </div>
                    <div className="flex justify-between">
                      <span>21 Days Retreat</span>
                      <span className="font-bold text-blue-700">$2,200</span>
                    </div>
                  </div>
                </div>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                  Book Retreat
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Custom Payment Card */}
          <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 bg-white">
            <CardHeader className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
                <CreditCardIcon className="w-8 h-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl font-bold text-purple-800">
                Custom Packages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-gray-700 mb-4">
                    Custom workshops, private sessions, or special packages
                  </p>
                  <div className="text-2xl font-bold text-purple-700 mb-2">
                    Contact for Quote
                  </div>
                  <p className="text-sm text-gray-500">
                    Personalized payment plans available
                  </p>
                </div>
                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                  Get Custom Quote
                </button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payment Methods Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Secure Payment Methods
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We accept all major payment methods with bank-level security encryption
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Credit Cards</h3>
              <p className="text-sm text-gray-600">Visa, Mastercard, American Express</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                <CreditCardIcon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">UPI & Net Banking</h3>
              <p className="text-sm text-gray-600">Indian banks and UPI apps</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">International Cards</h3>
              <p className="text-sm text-gray-600">PayPal, Stripe, and more</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                <Smartphone className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Mobile Payments</h3>
              <p className="text-sm text-gray-600">Google Pay, Apple Pay, Samsung Pay</p>
            </div>
          </div>
        </div>

        {/* Security & Support */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-green-600 to-yellow-600 rounded-2xl p-8 text-white">
            <Shield className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">
              100% Secure & Protected
            </h3>
            <p className="mb-6 max-w-2xl mx-auto">
              Your payment information is protected by 256-bit SSL encryption and PCI DSS compliance.
              We never store your card details on our servers.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-white/20 px-4 py-2 rounded-full">SSL Secured</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">PCI Compliant</span>
              <span className="bg-white/20 px-4 py-2 rounded-full">Bank-Level Security</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
