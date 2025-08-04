"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Code, Lightbulb, Users, Award, ArrowRight, Heart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function About() {
  const skills = [
    "Full-Stack Development",
    "Cloud Architecture", 
    "Mobile Development",
    "AI & Machine Learning",
    "Business Strategy",
    "Team Leadership"
  ];

  const achievements = [
    {
      icon: Code,
      title: "10+ Years Experience",
      description: "Extensive experience in software development and digital solutions"
    },
    {
      icon: Users,
      title: "50+ Projects Delivered",
      description: "Successfully delivered projects for businesses across Africa"
    },
    {
      icon: Award,
      title: "Industry Recognition",
      description: "Recognized for innovation in African tech ecosystem"
    },
    {
      icon: Lightbulb,
      title: "Visionary Leader",
      description: "Known for transformative thinking and strategic vision"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
                  👨‍💻 Meet the Founder
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Joseph
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                    {" "}Kirika
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  I'm a visionary software developer with over a decade of experience building 
                  scalable digital solutions. My mission is to transform how African 
                  businesses embrace technology and compete on the global stage.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="bg-blue-50 text-blue-700">
                    {skill}
                  </Badge>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/donate">
                  <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3">
                    Support Joseph's Vision
                    <Heart className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto border-2 border-blue-200 hover:bg-blue-50">
                    Get in Touch
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8">
                <div className="text-center mb-6">
                  <div className="w-32 h-32 mx-auto bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mb-4">
                    <Image 
                      src="/dds-logo.jpg" 
                      alt="Joseph Kirika" 
                      width={80} 
                      height={80}
                      className="rounded-full"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Joseph Kirika</h3>
                  <p className="text-gray-600">Founder & CEO</p>
                </div>
                <blockquote className="text-gray-700 italic leading-relaxed text-center">
                  "Technology should be the great equalizer. My goal is to ensure that every 
                  African business, regardless of size, has access to world-class digital solutions 
                  that can help them thrive in the global marketplace."
                </blockquote>
              </div>
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Track Record of Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              My journey in technology spans over a decade, marked by consistent 
              innovation and successful project delivery across various industries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="mx-auto mb-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <CardTitle className="text-xl">{achievement.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600">
                      {achievement.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              The Journey So Far
            </h2>
            <p className="text-xl text-gray-600">
              From humble beginnings to a vision that could transform African business
            </p>
          </div>

          <div className="space-y-12">
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Early Beginnings</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                My passion for technology began in university, where I quickly realized 
                the transformative power of well-designed software. He started by building 
                solutions for local businesses, witnessing firsthand how technology could 
                streamline operations and drive growth.
              </p>
              <p className="text-gray-700 leading-relaxed">
                What started as freelance projects evolved into a deeper understanding of 
                the unique challenges facing African businesses in their digital transformation journey.
              </p>
            </Card>

            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Building Expertise</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Over the years, I have worked with companies ranging from startups to 
                established enterprises, developing my expertise in full-stack development, 
                cloud architecture, mobile applications, and emerging technologies like AI.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Each project taught valuable lessons about scalability, user experience, 
                and the importance of building solutions that truly serve business needs.
              </p>
            </Card>

            <Card className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">The Vision Emerges</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Through years of experience, I identified a critical gap in the market: 
                African businesses needed access to world-class digital solutions that were 
                both affordable and tailored to local contexts.
              </p>
              <p className="text-gray-700 leading-relaxed">
                This realization led to the conception of Dovepeak Digital Solutions - 
                a company dedicated to democratizing access to premium digital transformation services.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Join Joseph's Mission
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Your support will help me turn this vision into reality. Together, we can build 
            a company that transforms the African business landscape through technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
                Support the Vision
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/vision">
              <Button variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-blue-600">
                Learn About Our Vision
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}