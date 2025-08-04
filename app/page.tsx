"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Users, Target, TrendingUp, Heart, Star, Award, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function Home() {
  const [stats, setStats] = useState({
    totalRaised: 125000,
    target: 500000,
    contributors: 47,
    daysLeft: 45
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

  const donationPackages = [
    {
      name: "Bronze Supporter",
      amount: 1000,
      icon: Award,
      benefits: ["Digital thank you", "Updates on progress", "Early access to company news"],
      color: "bg-amber-100 text-amber-800"
    },
    {
      name: "Silver Supporter", 
      amount: 5000,
      icon: Star,
      benefits: ["All Bronze benefits", "Name on supporters page", "Quarterly progress reports"],
      color: "bg-gray-100 text-gray-800"
    },
    {
      name: "Gold Supporter",
      amount: 10000,
      icon: Heart,
      benefits: ["All Silver benefits", "Personal thank you call", "First access to services"],
      color: "bg-yellow-100 text-yellow-800"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
                  🚀 Launching Soon
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Empowering African
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                    {" "}Businesses
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  I'm Joseph Kirika, and I'm launching Dovepeak Digital Solutions — my visionary tech startup 
                  dedicated to transforming African businesses through scalable digital solutions.
                </p>
              </div>

              {/* Live Fundraising Stats */}
              <Card className="border-2 border-blue-200 bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    Live Fundraising Progress
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-green-600">
                      KES {stats.totalRaised.toLocaleString()}
                    </span>
                    <span className="text-gray-600">
                      of KES {stats.target.toLocaleString()}
                    </span>
                  </div>
                  <Progress value={progressPercentage} className="h-3" />
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-blue-600">{progressPercentage.toFixed(1)}%</div>
                      <div className="text-sm text-gray-600">Funded</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-600">{stats.contributors}</div>
                      <div className="text-sm text-gray-600">Supporters</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-orange-600">{stats.daysLeft}</div>
                      <div className="text-sm text-gray-600">Days Left</div>
                    </div>
                  </div>
                  <div className="text-center pt-2">
                    <p className="text-gray-600">
                      <span className="font-semibold text-red-600">KES {remaining.toLocaleString()}</span> remaining to reach our goal
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/donate">
                  <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3">
                    Support Our Mission
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto border-2 border-blue-200 hover:bg-blue-50">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <Image 
                      src="/dds-logo.jpg" 
                      alt="Dovepeak Digital Solutions" 
                      width={40} 
                      height={40}
                      className="rounded-full"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Joseph Kirika</h3>
                    <p className="text-gray-600">Founder & Visionary</p>
                  </div>
                </div>
                <blockquote className="text-gray-700 italic leading-relaxed">
                  "Every great business starts with a vision. I'm building Dovepeak Digital Solutions to be the catalyst 
                  that transforms how African businesses embrace technology and scale globally."
                </blockquote>
              </div>
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* What We're Building */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What We're Building
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              I will offer comprehensive digital transformation services 
              tailored specifically for the African market through Dovepeak Digital Solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Custom Websites",
                description: "Modern, responsive websites that drive business growth",
                icon: "🌐"
              },
              {
                title: "Business Software",
                description: "Tailored software solutions for operational efficiency",
                icon: "💼"
              },
              {
                title: "Mobile Applications",
                description: "Native and cross-platform mobile apps",
                icon: "📱"
              },
              {
                title: "Cloud Infrastructure",
                description: "Scalable cloud solutions for growing businesses",
                icon: "☁️"
              },
              {
                title: "Automation Tools",
                description: "Streamline processes with intelligent automation",
                icon: "⚡"
              },
              {
                title: "AI Systems",
                description: "Cutting-edge AI solutions for competitive advantage",
                icon: "🤖"
              }
            ].map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Packages */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Support Packages
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose a support level that works for you. Every contribution helps us reach our goal.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {donationPackages.map((pkg, index) => {
              const Icon = pkg.icon;
              return (
                <Card key={index} className="relative hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader className="text-center">
                    <div className="mx-auto mb-4">
                      <div className={`w-16 h-16 rounded-full ${pkg.color} flex items-center justify-center`}>
                        <Icon className="w-8 h-8" />
                      </div>
                    </div>
                    <CardTitle className="text-xl">{pkg.name}</CardTitle>
                    <CardDescription className="text-2xl font-bold text-gray-900">
                      KES {pkg.amount.toLocaleString()}+
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {pkg.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/donate" className="block mt-6">
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                        Choose This Package
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Want to contribute a different amount? 
            </p>
            <Link href="/donate">
              <Button variant="outline" size="lg" className="border-2 border-blue-200 hover:bg-blue-50">
                Make Custom Donation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Be Part of Something Revolutionary
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Your support today will help me launch a company that transforms how African businesses 
            embrace technology and compete globally. Join me in building this future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
                Donate Now
                <Heart className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/vision">
              <Button variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-blue-600">
                Read Our Vision
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}