import { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import { ArrowRight, Waves, Database, Brain, ChevronDown, Sparkles, TrendingUp, Globe } from "lucide-react";

const Hero = () => {
  const [currentStat, setCurrentStat] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const stats = [
    { value: '2.5M+', label: 'Marine Samples', icon: Database },
    { value: '98.7%', label: 'AI Accuracy', icon: Brain },
    { value: '150+', label: 'Species Tracked', icon: TrendingUp },
    { value: '25+', label: 'Countries', icon: Globe },
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [stats.length]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-6xl mx-auto">
          {/* Main Heading */}
          <div className={`transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-50 to-teal-50 rounded-full border border-blue-200 mb-8">
              <Sparkles className="w-5 h-5 text-blue-600 mr-2" />
              <span className="text-blue-700 font-semibold">Next-Generation Marine Intelligence</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight">
              <span className="bg-gradient-to-r from-blue-900 via-blue-700 to-teal-600 bg-clip-text text-transparent">
                BlueMind
              </span>
              <br />
              <span className="text-4xl md:text-5xl text-gray-700 font-bold">
                Marine Analytics Platform
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed font-medium">
              Harness the power of <span className="text-blue-700 font-bold">Artificial Intelligence</span> to unlock 
              insights from marine ecosystems. Advanced data visualization, predictive modeling, and real-time analytics 
              for ocean conservation and research.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row gap-6 justify-center mb-16 transition-all duration-1000 delay-200 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <button className="group bg-gradient-to-r from-blue-600 to-teal-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:from-blue-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-3xl flex items-center justify-center">
              Explore Analytics
              <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
            <button className="group bg-white text-gray-800 px-10 py-5 rounded-2xl font-bold text-lg border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 shadow-xl flex items-center justify-center">
              <Waves className="mr-3 w-6 h-6 text-blue-600" />
              View Demo
            </button>
          </div>

          {/* Animated Stats */}
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 transition-all duration-1000 delay-400 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={index}
                  className={`p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 ${
                    currentStat === index ? 'ring-4 ring-blue-300 ring-opacity-50' : ''
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-3xl font-black text-gray-800 mb-2">{stat.value}</div>
                    <div className="text-sm text-gray-600 font-semibold text-center">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Scroll Indicator */}
          <div className="flex justify-center">
            <div className="animate-bounce">
              <ChevronDown className="w-8 h-8 text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/2 left-10 transform -translate-y-1/2 hidden lg:block">
        <div className="w-2 h-32 bg-gradient-to-b from-blue-400 to-teal-400 rounded-full opacity-60"></div>
      </div>
      <div className="absolute top-1/2 right-10 transform -translate-y-1/2 hidden lg:block">
        <div className="w-2 h-32 bg-gradient-to-b from-teal-400 to-blue-400 rounded-full opacity-60"></div>
      </div>
    </section>
  );
};

export default Hero;