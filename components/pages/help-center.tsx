"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AdSlot } from "@/components/ui/ad-slot";
import {
  ArrowLeft,
  Search,
  ChevronDown,
  ChevronUp,
  FileQuestion,
  Upload,
  Download,
  User,
  Shield,
  CreditCard,
} from "lucide-react";

interface HelpCenterProps {
  onBack: () => void;
  onNavigateToContact?: () => void;
}

const faqCategories = [
  {
    id: "getting-started",
    title: "Getting Started",
    icon: FileQuestion,
    questions: [
      {
        q: "How do I create an account?",
        a: "Click the 'Sign Up' button in the navigation bar, fill in your details (username, email, and password), and click 'Create Account'. You'll be logged in automatically.",
      },
      {
        q: "Is LogoVault free to use?",
        a: "Yes! LogoVault is completely free to use. You can browse, download, and upload logos without any cost. We support ourselves through non-intrusive advertisements.",
      },
      {
        q: "What file formats are supported?",
        a: "We support SVG, PNG, and JPG formats for logo uploads. SVG is recommended for the best quality and scalability.",
      },
    ],
  },
  {
    id: "uploading",
    title: "Uploading Logos",
    icon: Upload,
    questions: [
      {
        q: "How do I upload a logo?",
        a: "Sign in to your account, go to your profile page, click on the 'Upload Logo' tab, select your file, fill in the details (title, description, category, tags), and click 'Upload Logo'.",
      },
      {
        q: "What are the upload requirements?",
        a: "Logos must be in SVG, PNG, or JPG format, under 5MB in size. Please ensure you have the rights to upload the logo and it doesn't violate any trademarks.",
      },
      {
        q: "Can I edit my uploaded logos?",
        a: "Yes! Go to your profile, find the logo in 'My Uploads', and click the edit button to update the title, description, category, or tags.",
      },
    ],
  },
  {
    id: "downloading",
    title: "Downloading Logos",
    icon: Download,
    questions: [
      {
        q: "How do I download a logo?",
        a: "Click on any logo to view its details, then click the 'Download' button. You can choose between the original format or PNG if available.",
      },
      {
        q: "Are downloads free?",
        a: "Yes, all logo downloads on LogoVault are completely free. No subscription or payment required.",
      },
      {
        q: "Can I use downloaded logos commercially?",
        a: "Usage rights vary by logo. Please check the specific logo's license information before using it commercially. When in doubt, contact the uploader.",
      },
    ],
  },
  {
    id: "account",
    title: "Account Management",
    icon: User,
    questions: [
      {
        q: "How do I reset my password?",
        a: "Click 'Forgot Password' on the login modal, enter your email, and follow the instructions sent to your inbox to reset your password.",
      },
      {
        q: "How do I delete my account?",
        a: "Go to your profile settings and click 'Delete Account'. This action is permanent and will remove all your uploaded logos.",
      },
      {
        q: "How do I add logos to favorites?",
        a: "Click the heart icon on any logo card or on the logo detail page. View your favorites in the 'Favorites' tab on your profile.",
      },
    ],
  },
  {
    id: "security",
    title: "Security & Privacy",
    icon: Shield,
    questions: [
      {
        q: "Is my data secure?",
        a: "Yes, we use industry-standard encryption and security practices to protect your data. We never share your personal information with third parties.",
      },
      {
        q: "How is my email used?",
        a: "Your email is used only for account-related communications and optional newsletters. You can unsubscribe from newsletters at any time.",
      },
    ],
  },
];

export function HelpCenter({ onBack, onNavigateToContact }: HelpCenterProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCategory, setExpandedCategory] = useState<string | null>("getting-started");
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  const filteredCategories = faqCategories.map((cat) => ({
    ...cat,
    questions: cat.questions.filter(
      (q) =>
        q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((cat) => searchQuery === "" || cat.questions.length > 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Ad Banner */}
        <div className="mb-8">
          <AdSlot variant="horizontal" className="w-full" />
        </div>

        {/* Hero */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Help Center
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Find answers to common questions about LogoVault
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-xl mx-auto mb-8 sm:mb-12">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for help..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 text-base"
          />
        </div>

        {/* FAQ Categories */}
        <div className="space-y-4">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="bg-card border border-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() =>
                  setExpandedCategory(
                    expandedCategory === category.id ? null : category.id
                  )
                }
                className="w-full flex items-center justify-between p-4 sm:p-6 hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="p-2 sm:p-3 bg-primary/10 rounded-lg">
                    <category.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                  </div>
                  <div className="text-left">
                    <h2 className="font-semibold text-foreground text-base sm:text-lg">
                      {category.title}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {category.questions.length} questions
                    </p>
                  </div>
                </div>
                {expandedCategory === category.id ? (
                  <ChevronUp className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-muted-foreground" />
                )}
              </button>

              {expandedCategory === category.id && (
                <div className="border-t border-border">
                  {category.questions.map((item, index) => (
                    <div key={index} className="border-b border-border last:border-b-0">
                      <button
                        onClick={() =>
                          setExpandedQuestion(
                            expandedQuestion === `${category.id}-${index}`
                              ? null
                              : `${category.id}-${index}`
                          )
                        }
                        className="w-full flex items-center justify-between p-4 sm:px-6 hover:bg-accent/30 transition-colors text-left"
                      >
                        <span className="font-medium text-foreground text-sm sm:text-base pr-4">
                          {item.q}
                        </span>
                        {expandedQuestion === `${category.id}-${index}` ? (
                          <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                        )}
                      </button>
                      {expandedQuestion === `${category.id}-${index}` && (
                        <div className="px-4 sm:px-6 pb-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                          {item.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still need help */}
        <div className="mt-8 sm:mt-12 bg-card border border-border rounded-xl p-6 sm:p-8 text-center">
          <h2 className="text-xl font-semibold text-foreground mb-2">
            Still need help?
          </h2>
          <p className="text-muted-foreground mb-4">
            Can't find what you're looking for? Contact our support team.
          </p>
          <Button onClick={onNavigateToContact}>
            Contact Support
          </Button>
        </div>

        {/* Bottom Ad */}
        <div className="mt-8">
          <AdSlot variant="horizontal" className="w-full" />
        </div>
      </div>
    </div>
  );
}
