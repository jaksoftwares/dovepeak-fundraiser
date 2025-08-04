"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, Users, Target, Calendar, Heart, ArrowRight, DollarSign, Award } from 'lucide-react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function ProgressPage() {
  const [stats, setStats] = useState({
    totalRaised: 125000,
    target: 500000,
    contributors: 47,
    daysLeft: 45,
    averageDonation: 2660,
    topDonation: 25000
  });

  const progressPercentage = (stats.totalRaised / stats.target) * 100;
  const remaining = stats.target - stats.totalRaised;

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        totalRaised: prev.totalRaised + Math.floor(Math.random() * 1000),
        contributors: prev.contributors + Math.floor(Math.random() * 2)
      }));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const recentDonations = [
    { name: "Sarah M.", amount: 5000, time: "2 minutes ago", message: "Excited to support African innovation!" },
    { name: "Anonymous", amount: 2500, time: "15 minutes ago", message: "" },
    { name: "David K.", amount: 10000, time: "1 hour ago", message: "Joseph's vision aligns with my values. Go Dovepeak!" },
    { name: "Grace W.", amount: 1000, time: "2 hours ago", message: "Small contribution, big dreams!" },
    { name: "Michael O.", amount: 7500, time: "3 hours ago", message: "Supporting the future of African tech." }
  ];

  const milestones = [
    { amount: 100000, label: "First Milestone", achieved: true, description: "Company registration and legal setup" },
    { amount: 250000, label: "Second Milestone", achieved: false, description: "Equipment and office setup" },
    { amount: 400000, label: "Third Milestone", achieved: false, description: "Initial product development" },
    { amount: 500000, label: "Final Goal", achieved: false, description: "Full launch and marketing campaign" }
  ];

  const weeklyProgress = [
    { week: "Week 1", raised: 15000 },
    { week: "Week 2", raised: 22000 },
    { week: "Week 3", raised: 18000 },
    { week: "Week 4", raised: 28000 },
    { week: "Week 5", raised: 25000 },
    { week: "Week 6", raised: 17000 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      
      {/* Hero Section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="bg-green-100 text-green-800 hover:bg-green-200 mb-4">
              📈 Live Progress
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Fundraising
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                {" "}Progress
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Track my journey to KES 500,000 and see how your support is making 
              Dovepeak Digital Solutions a reality.
            </p>
          </div>

          {/* Main Progress Card */}
          <Card className="border-2 border-blue-200 bg-white/80 backdrop-blur-sm shadow-2xl mb-12">
            <CardHeader className="text-center pb-4">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <TrendingUp className="w-6 h-6 text-green-600" />
                Campaign Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-green-600 mb-2">
                  KES {stats.totalRaised.toLocaleString()}
                </div>
                <div className="text-gray-600 text-lg">
                  of KES {stats.target.toLocaleString()} goal
                </div>
              </div>
              
              <Progress value={progressPercentage} className="h-4" />
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-600">{progressPercentage.toFixed(1)}%</div>
                  <div className="text-sm text-gray-600">Funded</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-600">{stats.contributors}</div>
                  <div className="text-sm text-gray-600">Supporters</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-600">{stats.daysLeft}</div>
                  <div className="text-sm text-gray-600">Days Left</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-red-600">KES {remaining.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Remaining</div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 pt-4 border-t">
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">KES {stats.averageDonation.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Average Donation</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">KES {stats.topDonation.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Largest Donation</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Milestones */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-600" />
                  Funding Milestones
                </CardTitle>
                <CardDescription>
                  Track our progress towards each major milestone
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      milestone.achieved ? 'bg-green-100 text-green-600' : 
                      stats.totalRaised >= milestone.amount * 0.8 ? 'bg-yellow-100 text-yellow-600' : 
                      'bg-gray-100 text-gray-400'
                    }`}>
                      {milestone.achieved ? '✓' : index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold">{milestone.label}</span>
                        <Badge variant={milestone.achieved ? "default" : "secondary"}>
                          KES {milestone.amount.toLocaleString()}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Weekly Progress Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  Weekly Fundraising Trend
                </CardTitle>
                <CardDescription>
                  Amount raised each week since campaign launch
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weeklyProgress.map((week, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-16 text-sm text-gray-600">{week.week}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded" 
                               style={{ width: `${(week.raised / 30000) * 100}%`, minWidth: '20px' }}></div>
                          <span className="text-sm font-semibold">KES {week.raised.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Donations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Heart className="w-5 h-5 text-red-500" />
                  Recent Support
                </CardTitle>
                <CardDescription>
                  Latest contributions from our amazing supporters
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentDonations.map((donation, index) => (
                  <div key={index} className="border-b border-gray-100 pb-3 last:border-b-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-sm">{donation.name}</span>
                      <Badge className="bg-green-100 text-green-800">
                        KES {donation.amount.toLocaleString()}
                      </Badge>
                    </div>
                    <div className="text-xs text-gray-500 mb-1">{donation.time}</div>
                    {donation.message && (
                      <p className="text-xs text-gray-600 italic">"{donation.message}"</p>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Support Now */}
            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
              <CardContent className="p-6 text-center">
                <Award className="w-12 h-12 mx-auto mb-4 opacity-90" />
                <h3 className="text-xl font-bold mb-2">Join Our Supporters</h3>
                <p className="text-sm opacity-90 mb-4">
                  Be part of my movement transforming African business through technology.
                </p>
                <Link href="/donate">
                  <Button className="w-full bg-white text-blue-600 hover:bg-gray-100">
                    Donate Now
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Share Campaign */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Share Our Campaign</CardTitle>
                <CardDescription>
                  Help us reach more supporters
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  📱 Share on WhatsApp
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  📘 Share on Facebook
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  🐦 Share on Twitter
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  💼 Share on LinkedIn
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}