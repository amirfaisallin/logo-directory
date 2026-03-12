"use client";

import { Button } from "@/components/ui/button";
import { AdSlot } from "@/components/ui/ad-slot";
import { ArrowLeft, Shield, Eye, Lock, Database, UserCheck, Globe, Bell } from "lucide-react";

interface PrivacyPolicyProps {
  onBack: () => void;
}

export function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
  const sections = [
    {
      icon: Database,
      title: "Information We Collect",
      content: [
        "Account information (email, username, profile picture)",
        "Uploaded logos and associated metadata",
        "Usage data and browsing activity",
        "Device information and IP addresses",
        "Cookies and similar tracking technologies",
      ],
    },
    {
      icon: Eye,
      title: "How We Use Your Information",
      content: [
        "To provide and maintain our services",
        "To personalize your experience",
        "To process uploads and downloads",
        "To communicate with you about updates",
        "To improve our platform and features",
        "To detect and prevent fraud or abuse",
      ],
    },
    {
      icon: UserCheck,
      title: "Information Sharing",
      content: [
        "We do not sell your personal information",
        "We may share data with service providers",
        "We may disclose information for legal compliance",
        "Aggregated, anonymized data may be shared for analytics",
      ],
    },
    {
      icon: Lock,
      title: "Data Security",
      content: [
        "Industry-standard encryption for data transmission",
        "Secure servers with regular security audits",
        "Access controls and authentication measures",
        "Regular backups and disaster recovery procedures",
      ],
    },
    {
      icon: Globe,
      title: "Cookies & Tracking",
      content: [
        "Essential cookies for site functionality",
        "Analytics cookies to understand usage patterns",
        "Advertising cookies for relevant ads",
        "You can manage cookie preferences in your browser",
      ],
    },
    {
      icon: Bell,
      title: "Your Rights",
      content: [
        "Access and download your personal data",
        "Request correction of inaccurate data",
        "Request deletion of your account and data",
        "Opt-out of marketing communications",
        "Lodge complaints with supervisory authorities",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="mb-4 -ml-2"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                Privacy Policy
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Last updated: January 2026
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Ad Slot */}
        <div className="mb-8">
          <AdSlot variant="horizontal" className="w-full" />
        </div>

        {/* Introduction */}
        <div className="bg-card border border-border rounded-xl p-4 sm:p-6 mb-6 sm:mb-8">
          <p className="text-muted-foreground leading-relaxed">
            At LogoVault, we take your privacy seriously. This Privacy Policy explains how we collect, 
            use, disclose, and safeguard your information when you use our logo directory platform. 
            Please read this policy carefully to understand our practices regarding your personal data.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-4 sm:p-6"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                  <section.icon className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-lg sm:text-xl font-semibold text-foreground">
                  {section.title}
                </h2>
              </div>
              <ul className="space-y-2 ml-12">
                {section.content.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="text-muted-foreground text-sm sm:text-base flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact for Privacy */}
        <div className="mt-8 bg-primary/5 border border-primary/20 rounded-xl p-4 sm:p-6">
          <h3 className="font-semibold text-foreground mb-2">
            Questions About Privacy?
          </h3>
          <p className="text-muted-foreground text-sm mb-4">
            If you have any questions or concerns about our Privacy Policy or data practices, 
            please contact our Data Protection Officer.
          </p>
          <p className="text-sm text-foreground">
            Email: <span className="text-primary">privacy@logovault.com</span>
          </p>
        </div>

        {/* Ad Slot */}
        <div className="mt-8">
          <AdSlot variant="horizontal" className="w-full" />
        </div>
      </div>
    </div>
  );
}
