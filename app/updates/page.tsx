"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MessageSquare, Heart, Users, TrendingUp, Lightbulb } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function Updates() {
  const updates = [
    {
      id: 1,
      title: "Campaign Launch Success!",
      date: "2024-01-15",
      category: "Milestone",
      excerpt: "We've officially launched our fundraising campaign and the response has been incredible!",
      content: `
        I'm thrilled to announce that my fundraising campaign for Dovepeak Digital Solutions is now live! 
        In just the first week, I've already raised over KES 50,000 thanks to the amazing support from 
        my early backers.
        
        The enthusiasm and encouragement I've received from the community has been overwhelming. 
        Every contribution, no matter the size, brings me one step closer to making Dovepeak a reality.
        
        Thank you to everyone who has supported me so far. Let's keep this momentum going!
      `,
      author: "Joseph Kirika",
      likes: 23,
      comments: 8
    },
    {
      id: 2,
      title: "Why Dovepeak Matters for Africa",
      date: "2024-01-10",
      category: "Vision",
      excerpt: "Sharing my thoughts on the digital transformation gap in African businesses and how we plan to bridge it.",
      content: `
        Having worked with numerous African businesses over the past decade, I've witnessed firsthand 
        the challenges they face in adopting modern digital solutions. Many are still using outdated 
        systems or manual processes that limit their growth potential.
        
        Dovepeak Digital Solutions isn't just another tech company. I'm building something specifically 
        for the African market - solutions that understand our unique challenges, regulatory environment, 
        and business culture.
        
        My goal is to democratize access to world-class digital solutions, making them affordable and 
        accessible to businesses of all sizes across the continent.
      `,
      author: "Joseph Kirika",
      likes: 45,
      comments: 12
    },
    {
      id: 3,
      title: "Technical Roadmap Unveiled",
      date: "2024-01-05",
      category: "Development",
      excerpt: "Here's a detailed look at the technology stack and development approach we'll be using.",
      content: `
        I'm excited to share more details about the technical foundation of Dovepeak Digital Solutions. 
        I'll be leveraging cutting-edge technologies while ensuring my solutions remain accessible 
        and maintainable.
        
        My tech stack will include:
        - Modern web frameworks (React, Next.js, Node.js)
        - Cloud-native architecture (AWS, Azure)
        - Mobile development (React Native, Flutter)
        - AI/ML capabilities (Python, TensorFlow)
        - Robust security and compliance measures
        
        This foundation will allow me to build scalable, secure, and efficient solutions for my clients.
      `,
      author: "Joseph Kirika",
      likes: 31,
      comments: 15
    },
    {
      id: 4,
      title: "Meet Our Early Supporters",
      date: "2024-01-01",
      category: "Community",
      excerpt: "Highlighting some of the amazing individuals and organizations that believed in our vision from day one.",
      content: `
        I want to take a moment to recognize some of the incredible people who have supported Dovepeak 
        from the very beginning. Their belief in our vision has been instrumental in getting us to this point.
        from the very beginning. Their belief in my vision has been instrumental in getting me to this point.
        
        From fellow developers who provided technical insights, to business leaders who shared their 
        experiences, to friends and family who offered encouragement - every bit of support has mattered.
        
        Special thanks to my Gold supporters who made significant contributions to help me reach my 
        first milestone. Your generosity is helping turn this dream into reality.
        
        This is just the beginning of my journey with your support!
      `,
      author: "Joseph Kirika",
      likes: 67,
      comments: 24
    }
  ];

  const testimonials = [
    {
      name: "Sarah Mwangi",
      role: "Small Business Owner",
      message: "Joseph's vision for African digital transformation resonates with my own struggles as a business owner. Excited to see Dovepeak launch!",
      amount: "KES 5,000"
    },
    {
      name: "David Kimani",
      role: "Software Developer",
      message: "As a fellow developer, I know Joseph has the skills and passion to make this work. Proud to support a fellow African innovator.",
      amount: "KES 10,000"
    },
    {
      name: "Grace Wanjiku",
      role: "Entrepreneur",
      message: "The African tech ecosystem needs more companies like Dovepeak. Small contribution, big dreams!",
      amount: "KES 1,000"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      
      {/* Hero Section */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200 mb-4">
            📢 Campaign Updates
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Latest
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {" "}Updates
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Stay informed about my progress, milestones, and the journey to launch 
            Dovepeak Digital Solutions.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {updates.map((update) => (
              <Card key={update.id} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                      {update.category}
                    </Badge>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      {new Date(update.date).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </div>
                  </div>
                  <CardTitle className="text-2xl">{update.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {update.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-gray max-w-none mb-6">
                    {update.content.split('\n').map((paragraph, index) => (
                      paragraph.trim() && (
                        <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                          {paragraph.trim()}
                        </p>
                      )
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                        <Image 
                          src="/dds-logo.jpg" 
                          alt={update.author} 
                          width={24} 
                          height={24}
                          className="rounded-full"
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{update.author}</div>
                        <div className="text-sm text-gray-600">Founder</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        {update.likes}
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="w-4 h-4" />
                        {update.comments}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Load More */}
            <div className="text-center">
              <Button variant="outline" size="lg">
                Load More Updates
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Subscribe to Updates */}
            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-12 h-12 mx-auto mb-4 opacity-90" />
                <h3 className="text-xl font-bold mb-2">Stay Updated</h3>
                <p className="text-sm opacity-90 mb-4">
                  Get notified about campaign milestones and company updates.
                </p>
                <Button className="w-full bg-white text-blue-600 hover:bg-gray-100">
                  Subscribe to Updates
                </Button>
              </CardContent>
            </Card>

            {/* Supporter Testimonials */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Users className="w-5 h-5 text-purple-600" />
                  Supporter Messages
                </CardTitle>
                <CardDescription>
                  What our backers are saying
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="font-semibold text-sm">{testimonial.name}</div>
                        <div className="text-xs text-gray-500">{testimonial.role}</div>
                      </div>
                      <Badge className="bg-green-100 text-green-800 text-xs">
                        {testimonial.amount}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 italic">
                      "{testimonial.message}"
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Campaign Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Updates</span>
                  <span className="font-semibold">{updates.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Community Engagement</span>
                  <span className="font-semibold">High</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Update Frequency</span>
                  <span className="font-semibold">Weekly</span>
                </div>
              </CardContent>
            </Card>

            {/* Support Campaign */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Lightbulb className="w-5 h-5 text-yellow-600" />
                  Support the Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Help us reach our goal and transform African business through technology.
                </p>
                <Link href="/donate">
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Donate Now
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}