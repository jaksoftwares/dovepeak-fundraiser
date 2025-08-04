"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Globe, Smartphone, Cloud, Zap, Brain, Building, ArrowRight, Heart, Target, Users, TrendingUp, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function Vision() {
  const services = [
    {
      icon: Globe,
      title: "Custom Websites",
      description: "Modern, responsive websites that drive business growth and customer engagement",
      features: ["E-commerce platforms", "Corporate websites", "Portfolio sites", "Landing pages"]
    },
    {
      icon: Building,
      title: "Business Software",
      description: "Tailored software solutions designed to streamline operations and boost efficiency",
      features: ["CRM systems", "Inventory management", "HR platforms", "Financial tools"]
    },
    {
      icon: Smartphone,
      title: "Mobile Applications",
      description: "Native and cross-platform mobile apps that connect businesses with their customers",
      features: ["iOS & Android apps", "Cross-platform solutions", "Progressive web apps", "App maintenance"]
    },
    {
      icon: Cloud,
      title: "Cloud Infrastructure",
      description: "Scalable cloud solutions that grow with your business needs",
      features: ["Cloud migration", "Server management", "Database optimization", "Security implementation"]
    },
    {
      icon: Zap,
      title: "Automation Tools",
      description: "Intelligent automation systems that reduce manual work and increase productivity",
      features: ["Workflow automation", "Data processing", "Report generation", "Integration services"]
    },
    {
      icon: Brain,
      title: "AI Systems",
      description: "Cutting-edge artificial intelligence solutions for competitive advantage",
      features: ["Machine learning models", "Chatbots", "Predictive analytics", "Natural language processing"]
    }
  ];

  const milestones = [
    {
      phase: "Phase 1: Foundation",
      amount: "KES 150,000",
      timeline: "Months 1-2",
      goals: ["Company registration", "Legal setup", "Initial branding", "Basic equipment"],
      color: "bg-blue-50 border-blue-200"
    },
    {
      phase: "Phase 2: Infrastructure",
      amount: "KES 200,000",
      timeline: "Months 3-4",
      goals: ["Office setup", "Development tools", "Cloud infrastructure", "Team recruitment"],
      color: "bg-purple-50 border-purple-200"
    },
    {
      phase: "Phase 3: Launch",
      amount: "KES 150,000",
      timeline: "Months 5-6",
      goals: ["Product development", "Marketing campaign", "Client acquisition", "Service delivery"],
      color: "bg-green-50 border-green-200"
    }
  ];

  const impact = [
    {
      metric: "500+",
      label: "Businesses Transformed",
      description: "African businesses empowered with digital solutions"
    },
    {
      metric: "50+",
      label: "Jobs Created",
      description: "Employment opportunities in the tech sector"
    },
    {
      metric: "KES 50M+",
      label: "Economic Impact",
      description: "Value generated for the African economy"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200 mb-4">
              🚀 Our Vision
            </Badge>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Transforming African
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                {" "}Business
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto mb-8">
              I envision a future where every African business, 
              regardless of size or location, has access to world-class digital solutions 
              that enable them to compete globally and thrive in the digital economy through Dovepeak Digital Solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/donate">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3">
                  Support Our Vision
                  <Heart className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="border-2 border-blue-200 hover:bg-blue-50">
                  Meet the Founder
                </Button>
              </Link>
            </div>
          </div>

          {/* Vision Statement */}
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 shadow-2xl">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-6">Our Mission Statement</h2>
              <blockquote className="text-xl leading-relaxed italic">
                "My mission is to democratize access to premium digital solutions across Africa, 
                empowering businesses to scale, innovate, and compete in the global marketplace 
                through technology that understands local contexts and challenges."
              </blockquote>
              <div className="mt-8 flex items-center justify-center gap-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <Image 
                    src="/dds-logo.jpg" 
                    alt="Joseph Kirika" 
                    width={40} 
                    height={40}
                    className="rounded-full"
                  />
                </div>
                <div className="text-left">
                  <div className="font-bold">Joseph Kirika</div>
                  <div className="opacity-90">Founder & Visionary</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Services We'll Offer */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Digital Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              I will offer a full suite of digital transformation services through Dovepeak, 
              each tailored to meet the unique needs of African businesses.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-gray-600">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Launch Roadmap
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your support will help me execute this strategic plan to launch 
              Dovepeak Digital Solutions successfully.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {milestones.map((milestone, index) => (
              <Card key={index} className={`relative ${milestone.color} hover:shadow-lg transition-shadow duration-300`}>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-white text-gray-800">
                      {milestone.timeline}
                    </Badge>
                    <span className="text-lg font-bold text-gray-900">
                      {milestone.amount}
                    </span>
                  </div>
                  <CardTitle className="text-xl">{milestone.phase}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {milestone.goals.map((goal, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{goal}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expected Impact */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Expected Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Within 3 years, I aim to create significant 
              positive impact across the African business ecosystem.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {impact.map((item, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-8">
                  <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
                    {item.metric}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {item.label}
                  </h3>
                  <p className="text-gray-600">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Be Part of the Transformation
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Your support today will help me create a company that transforms how African businesses 
            embrace technology and compete globally. Join me in building this future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
                Support Our Vision
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/progress">
              <Button variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-blue-600">
                View Progress
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}