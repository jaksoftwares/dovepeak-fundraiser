"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Heart, CreditCard, Smartphone, Building, Shield, CheckCircle, Star, Award } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';

export default function Donate() {
  const [amount, setAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [donorInfo, setDonorInfo] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const stats = {
    totalRaised: 125000,
    target: 500000,
    contributors: 47
  };

  const progressPercentage = (stats.totalRaised / stats.target) * 100;

  const predefinedAmounts = [
    { value: '500', label: 'KES 500' },
    { value: '1000', label: 'KES 1,000', popular: true },
    { value: '2500', label: 'KES 2,500' },
    { value: '5000', label: 'KES 5,000' },
    { value: '10000', label: 'KES 10,000' },
    { value: 'custom', label: 'Custom Amount' }
  ];

  const donationPackages = [
    {
      name: "Bronze Supporter",
      amount: 1000,
      icon: Award,
      benefits: ["Digital thank you", "Updates on progress", "Early access to company news"],
      color: "bg-amber-50 border-amber-200"
    },
    {
      name: "Silver Supporter", 
      amount: 5000,
      icon: Star,
      benefits: ["All Bronze benefits", "Name on supporters page", "Quarterly progress reports"],
      color: "bg-gray-50 border-gray-200"
    },
    {
      name: "Gold Supporter",
      amount: 10000,
      icon: Heart,
      benefits: ["All Silver benefits", "Personal thank you call", "First access to services"],
      color: "bg-yellow-50 border-yellow-200"
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      toast({
        title: "Thank you for your support!",
        description: "Your donation is being processed. You'll receive a confirmation email shortly.",
      });
      
      // Reset form
      setAmount('');
      setCustomAmount('');
      setDonorInfo({ name: '', email: '', phone: '', message: '' });
    }, 2000);
  };

  const finalAmount = amount === 'custom' ? customAmount : amount;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      
      {/* Hero Section */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200 mb-4">
            💝 Make a Difference
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Support Dovepeak's
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {" "}Launch
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Help me raise KES 500,000 to officially launch Dovepeak Digital Solutions 
            and transform African businesses through technology.
          </p>

          {/* Live Progress */}
          <Card className="border-2 border-blue-200 bg-white/80 backdrop-blur-sm mb-8">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-2xl font-bold text-green-600">
                  KES {stats.totalRaised.toLocaleString()}
                </span>
                <span className="text-gray-600">
                  of KES {stats.target.toLocaleString()}
                </span>
              </div>
              <Progress value={progressPercentage} className="h-3 mb-4" />
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-xl font-bold text-blue-600">{progressPercentage.toFixed(1)}%</div>
                  <div className="text-sm text-gray-600">Funded</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-purple-600">{stats.contributors}</div>
                  <div className="text-sm text-gray-600">Supporters</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Donation Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Heart className="w-6 h-6 text-red-500" />
                  Make Your Contribution
                </CardTitle>
                <CardDescription>
                  Every contribution, no matter the size, brings us closer to our goal.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Amount Selection */}
                  <div>
                    <Label className="text-base font-semibold mb-4 block">Choose Amount</Label>
                    <RadioGroup value={amount} onValueChange={setAmount} className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {predefinedAmounts.map((amt) => (
                        <div key={amt.value} className="relative">
                          <RadioGroupItem value={amt.value} id={amt.value} className="peer sr-only" />
                          <Label
                            htmlFor={amt.value}
                            className={`flex items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-blue-300 peer-checked:border-blue-500 peer-checked:bg-blue-50 ${
                              amt.popular ? 'border-blue-200 bg-blue-25' : 'border-gray-200'
                            }`}
                          >
                            {amt.label}
                            {amt.popular && (
                              <Badge className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs">
                                Popular
                              </Badge>
                            )}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  {/* Custom Amount */}
                  {amount === 'custom' && (
                    <div>
                      <Label htmlFor="customAmount" className="text-base font-semibold">Custom Amount (KES)</Label>
                      <Input
                        id="customAmount"
                        type="number"
                        placeholder="Enter amount"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        min="100"
                        className="mt-2"
                        required
                      />
                      <p className="text-sm text-gray-600 mt-1">Minimum donation: KES 100</p>
                    </div>
                  )}

                  {/* Payment Method */}
                  <div>
                    <Label className="text-base font-semibold mb-4 block">Payment Method</Label>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                      <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                        <RadioGroupItem value="mpesa" id="mpesa" />
                        <Smartphone className="w-5 h-5 text-green-600" />
                        <Label htmlFor="mpesa" className="flex-1 cursor-pointer">
                          M-Pesa (Recommended)
                        </Label>
                        <Badge variant="secondary">Instant</Badge>
                      </div>
                      <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                        <RadioGroupItem value="bank" id="bank" />
                        <Building className="w-5 h-5 text-blue-600" />
                        <Label htmlFor="bank" className="flex-1 cursor-pointer">
                          Bank Transfer
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                        <RadioGroupItem value="card" id="card" />
                        <CreditCard className="w-5 h-5 text-purple-600" />
                        <Label htmlFor="card" className="flex-1 cursor-pointer">
                          Credit/Debit Card
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Donor Information */}
                  <div className="space-y-4">
                    <Label className="text-base font-semibold">Your Information</Label>
                    
                    <div className="flex items-center space-x-2 mb-4">
                      <Checkbox 
                        id="anonymous" 
                        checked={isAnonymous}
                        onCheckedChange={setIsAnonymous}
                      />
                      <Label htmlFor="anonymous" className="text-sm">
                        Make this donation anonymous
                      </Label>
                    </div>

                    {!isAnonymous && (
                      <>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                              id="name"
                              value={donorInfo.name}
                              onChange={(e) => setDonorInfo({...donorInfo, name: e.target.value})}
                              required={!isAnonymous}
                            />
                          </div>
                          <div>
                            <Label htmlFor="email">Email Address</Label>
                            <Input
                              id="email"
                              type="email"
                              value={donorInfo.email}
                              onChange={(e) => setDonorInfo({...donorInfo, email: e.target.value})}
                              required
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            value={donorInfo.phone}
                            onChange={(e) => setDonorInfo({...donorInfo, phone: e.target.value})}
                            placeholder="+254 700 000 000"
                            required={paymentMethod === 'mpesa'}
                          />
                        </div>
                      </>
                    )}

                    <div>
                      <Label htmlFor="message">Message (Optional)</Label>
                      <Textarea
                        id="message"
                        placeholder="Share why you're supporting Dovepeak..."
                        value={donorInfo.message}
                        onChange={(e) => setDonorInfo({...donorInfo, message: e.target.value})}
                        rows={3}
                      />
                    </div>
                  </div>

                  {/* Security Notice */}
                  <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-semibold text-green-800">Secure Payment</p>
                      <p className="text-green-700">
                        Your payment information is encrypted and secure. We never store your payment details.
                      </p>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3"
                    disabled={!finalAmount || isProcessing}
                  >
                    {isProcessing ? (
                      "Processing..."
                    ) : (
                      <>
                        Donate KES {finalAmount ? parseInt(finalAmount).toLocaleString() : '0'}
                        <Heart className="ml-2 w-5 h-5" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Support Packages */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Support Packages</CardTitle>
                <CardDescription>
                  Choose a package that matches your contribution
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {donationPackages.map((pkg, index) => {
                  const Icon = pkg.icon;
                  return (
                    <div key={index} className={`p-4 border-2 rounded-lg ${pkg.color}`}>
                      <div className="flex items-center gap-3 mb-2">
                        <Icon className="w-5 h-5" />
                        <span className="font-semibold">{pkg.name}</span>
                      </div>
                      <p className="text-sm font-bold mb-2">KES {pkg.amount.toLocaleString()}+</p>
                      <ul className="text-xs space-y-1">
                        {pkg.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start gap-1">
                            <CheckCircle className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Impact */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Impact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>KES 1,000</span>
                  <span className="text-gray-600">1 day of development</span>
                </div>
                <div className="flex justify-between">
                  <span>KES 5,000</span>
                  <span className="text-gray-600">Essential software licenses</span>
                </div>
                <div className="flex justify-between">
                  <span>KES 10,000</span>
                  <span className="text-gray-600">Professional equipment</span>
                </div>
                <div className="flex justify-between">
                  <span>KES 25,000</span>
                  <span className="text-gray-600">1 month office setup</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}