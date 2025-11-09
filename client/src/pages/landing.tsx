import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Building2, Users, DollarSign, BarChart3,
  CheckCircle2, Shield, Zap, ArrowRight, Star, Target,
  TrendingUp, FileText, UserCheck, Timer, Briefcase,
  Sparkles, Lock, LineChart, Layers, Globe2, Settings
} from "lucide-react";
import { useLocation } from "wouter";
import { useEffect, useRef, useState } from "react";

import contractsImg from "@assets/generated_images/Contracts_management_dashboard_UI_8a456f51.png";
import signaturesImg from "@assets/generated_images/Digital_signatures_interface_4d9b5e07.png";
import certificationsImg from "@assets/generated_images/Certifications_management_screen_9c68ee8e.png";
import policiesImg from "@assets/generated_images/Policies_management_dashboard_8721d481.png";
import performanceImg from "@assets/generated_images/Performance_appraisal_dashboard_86db236c.png";
import recruitmentImg from "@assets/generated_images/Recruitment_dashboard_interface_f265080e.png";
import onboardingImg from "@assets/generated_images/Onboarding_dashboard_screen_277e1eae.png";
import orgChartImg from "@assets/generated_images/Org_chart_visualization_38041098.png";
import attendanceImg from "@assets/generated_images/Attendance_tracking_dashboard_217de095.png";
import payrollImg from "@assets/generated_images/Payroll_processing_screen_d43b8813.png";

export default function LandingPage() {
  const [, setLocation] = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#714b67]/5 to-white dark:from-gray-950 dark:via-[#714b67]/10 dark:to-gray-950">
      {/* Header */}
      <header className="border-b border-gray-100 dark:border-gray-900 bg-white/80 dark:bg-gray-950/80 sticky top-0 z-50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl bg-[#714b67] flex items-center justify-center shadow-lg shadow-[#714b67]/20 transition-transform group-hover:scale-105">
                <Building2 className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">
                WorkZen
              </h1>
            </div>
            <Button
              onClick={() => setLocation("/login")}
              variant="outline"
              className="border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:border-[#714b67]/30 dark:hover:border-[#714b67]/40 transition-all duration-300"
              data-testid="button-login"
            >
              Sign In
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#714b67]/10 via-transparent to-[#714b67]/5 dark:from-[#714b67]/20 dark:via-transparent dark:to-[#714b67]/10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 sm:pt-24 pb-20 sm:pb-32 relative">
          <div className={`text-center max-w-5xl mx-auto space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-tight">
              <span className="text-gray-900 dark:text-gray-100">Complete HR Management</span>
              <br />
              <span className="text-[#714b67] dark:text-[#9d6f91]">
                Made Simple
              </span>
            </h2>

            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed font-medium">
              From attendance tracking to payroll processing, WorkZen provides everything HR teams need to manage employees efficiently. Streamlined workflows, powerful admin controls, and comprehensive reporting—all in one platform.
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Button
                size="lg"
                onClick={() => setLocation("/login")}
                className="bg-[#714b67] hover:bg-[#5f3f56] text-white px-10 text-base font-semibold shadow-lg shadow-[#714b67]/30 hover:shadow-xl hover:shadow-[#714b67]/40 transition-all duration-300 hover:scale-105"
                data-testid="button-get-started"
              >
                Get started
              </Button>
            </div>

            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-500 pt-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-500" />
              Free, forever, with unlimited users.
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Feature Section 1 */}
      <section className="py-20 sm:py-32 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-block">
                <Badge variant="secondary" className="mb-4 px-4 py-1.5">
                  <Target className="w-3.5 h-3.5 mr-2" />
                  Attendance & Payroll
                </Badge>
              </div>
              <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100">
                Track time.
                <br />
                <span className="bg-gradient-to-r from-purple-600 to-purple-700 dark:from-purple-400 dark:to-purple-500 bg-clip-text text-transparent">
                  Process payroll.
                </span>
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                Monitor employee attendance in real-time with automated clock-in/clock-out systems. Generate accurate payroll with integrated salary calculations, deductions, and comprehensive pay slips—all managed from a single dashboard.
              </p>
              <div className="flex flex-wrap gap-3 pt-4">
                <Badge variant="secondary" className="px-4 py-2.5 text-sm font-medium">
                  <Timer className="w-4 h-4 mr-2" />
                  Time Tracking
                </Badge>
                <Badge variant="secondary" className="px-4 py-2.5 text-sm font-medium">
                  <DollarSign className="w-4 h-4 mr-2" />
                  Payroll Automation
                </Badge>
                <Badge variant="secondary" className="px-4 py-2.5 text-sm font-medium">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Attendance Reports
                </Badge>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-500/5 dark:to-purple-500/5 blur-3xl rounded-3xl" />
                <div className="relative rounded-3xl bg-gradient-to-br from-blue-50/80 to-purple-50/80 dark:from-blue-950/30 dark:to-purple-950/30 border border-blue-200/50 dark:border-blue-900/50 p-10 shadow-xl">
                  <div className="aspect-[4/3] bg-white/60 dark:bg-gray-900/60 rounded-2xl shadow-2xl flex items-center justify-center backdrop-blur-sm">
                    <BarChart3 className="w-32 h-32 text-purple-600/30 dark:text-purple-500/30" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documents Section */}
      <section className="py-20 sm:py-32 bg-gradient-to-b from-white via-purple-50/20 to-white dark:from-gray-950 dark:via-purple-950/10 dark:to-gray-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6 mb-16">
            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100">
              Core HR
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-purple-700 dark:from-purple-400 dark:to-purple-500 bg-clip-text text-transparent">
                operations simplified
              </span>
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Manage attendance, process payroll, handle leave requests, and maintain admin control—all from one centralized HR platform.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { image: contractsImg, label: "Attendance Tracking" },
              { image: signaturesImg, label: "Payroll Management" },
              { image: certificationsImg, label: "Leave Requests" },
              { image: policiesImg, label: "Admin Controls" }
            ].map((item, index) => (
              <Card
                key={index}
                className="group p-6 text-center space-y-4 hover-elevate transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-white dark:bg-gray-900 border-gray-200/50 dark:border-gray-800/50 overflow-hidden"
                data-testid={`card-document-${index}`}
              >
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <img 
                    src={item.image} 
                    alt={item.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="font-semibold text-lg text-gray-900 dark:text-gray-100">{item.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 sm:py-32 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100">
              Everything HR needs
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-purple-700 dark:from-purple-400 dark:to-purple-500 bg-clip-text text-transparent">
                in one platform
              </span>
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { image: performanceImg, title: "Admin Dashboard", desc: "Powerful admin controls for managing users, roles, and system-wide settings with granular permissions." },
              { image: recruitmentImg, title: "Leave Management", desc: "Streamline leave requests, approvals, and balance tracking with automated workflows and notifications." },
              { image: onboardingImg, title: "Employee Profiles", desc: "Comprehensive employee records with salary details, attendance history, and performance tracking." },
              { image: orgChartImg, title: "Role-Based Access", desc: "Secure admin, HR, payroll, and employee access levels with customizable permission controls." },
              { image: attendanceImg, title: "Attendance System", desc: "Real-time clock-in/out tracking with absence management and comprehensive attendance analytics." },
              { image: payrollImg, title: "Payroll Engine", desc: "Automated monthly payroll runs with salary breakdowns, tax calculations, and downloadable payslips." }
            ].map((feature, index) => (
              <Card
                key={index}
                className="group p-6 space-y-4 hover-elevate transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-white dark:bg-gray-900 border-gray-200/50 dark:border-gray-800/50 overflow-hidden"
                data-testid={`card-feature-${index}`}
              >
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2 text-gray-900 dark:text-gray-100">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                    {feature.desc}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              variant="outline"
              className="border-2 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/30 px-8 py-6 text-base font-semibold transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-700 group"
              data-testid="button-see-all-features"
            >
              Explore all HR features
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 sm:py-32 bg-gradient-to-b from-white via-gray-50/50 to-white dark:from-gray-950 dark:via-gray-900/30 dark:to-gray-950">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <p className="text-lg text-purple-600 dark:text-purple-500 font-semibold">
              Join 15 million happy users
            </p>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100">
              who grow their business with WorkZen
            </h3>
          </div>

          <Card className="p-12 space-y-8 shadow-2xl bg-white dark:bg-gray-900 border-gray-200/50 dark:border-gray-800/50">
            <div className="flex justify-center">
              <div className="flex gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-7 h-7 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>

            <blockquote className="text-xl text-center text-gray-700 dark:text-gray-300 leading-relaxed italic font-medium">
              "WorkZen employee management simplifies key processes such as onboarding, performance tracking, payroll, leave management, and time attendance. It saves time and resources while improving accuracy. Overall, I am very satisfied with WorkZen."
            </blockquote>

            <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 via-purple-600 to-purple-700 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-purple-500/30">
                JD
              </div>
              <div className="text-center">
                <p className="font-bold text-lg text-gray-900 dark:text-gray-100">John Doe</p>
                <p className="text-gray-600 dark:text-gray-400">HR Director, Tech Solutions Inc.</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 dark:from-purple-900 dark:via-purple-950 dark:to-gray-950" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-purple-400/20 via-transparent to-blue-400/20" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-3">
              <div className="text-6xl font-bold text-white">500+</div>
              <p className="text-purple-100 text-lg">Organizations Trust Us</p>
            </div>
            <div className="space-y-3">
              <div className="text-6xl font-bold text-white">50k+</div>
              <p className="text-purple-100 text-lg">Employees Managed</p>
            </div>
            <div className="space-y-3">
              <div className="text-6xl font-bold text-white">99.9%</div>
              <p className="text-purple-100 text-lg">System Uptime</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 sm:py-32 bg-gradient-to-b from-white via-purple-50/20 to-white dark:from-gray-950 dark:via-purple-950/10 dark:to-gray-950">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center space-y-8">
          <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100">
            Unleash your
            <br />
            <span className="bg-gradient-to-r from-purple-600 to-purple-700 dark:from-purple-400 dark:to-purple-500 bg-clip-text text-transparent">
              growth potential
            </span>
          </h3>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button
              size="lg"
              onClick={() => setLocation("/login")}
              className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-12 h-14 text-lg font-semibold shadow-xl shadow-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105 group"
              data-testid="button-cta-login"
            >
              Start now
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <p className="text-gray-500 dark:text-gray-500">
            No credit card required • Instant access
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-900 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-purple-700 flex items-center justify-center shadow-md">
                <Building2 className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-bold text-gray-900 dark:text-gray-100">
                WorkZen HRMS
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © 2025 WorkZen. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
