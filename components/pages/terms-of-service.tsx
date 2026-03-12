"use client";

import { Button } from "@/components/ui/button";
import { AdSlot } from "@/components/ui/ad-slot";
import { ArrowLeft } from "lucide-react";

interface TermsOfServiceProps {
  onBack: () => void;
}

export function TermsOfService({ onBack }: TermsOfServiceProps) {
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

        {/* Content */}
        <div className="bg-card border border-border rounded-xl p-6 sm:p-8 lg:p-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Terms of Service
          </h1>
          <p className="text-muted-foreground mb-8">
            Last updated: January 20, 2026
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6">
            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">
                1. Acceptance of Terms
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing or using LogoVault, you agree to be bound by these Terms of Service
                and all applicable laws and regulations. If you do not agree with any of these
                terms, you are prohibited from using or accessing this site.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">
                2. Use License
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Permission is granted to temporarily download one copy of the materials
                (logos, information, or software) on LogoVault for personal, non-commercial
                transitory viewing only. This is the grant of a license, not a transfer of title.
              </p>
              <p className="text-muted-foreground leading-relaxed">Under this license you may not:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 mt-2">
                <li>Modify or copy the materials except as expressly permitted</li>
                <li>Use the materials for any commercial purpose without proper licensing</li>
                <li>Attempt to decompile or reverse engineer any software on LogoVault</li>
                <li>Remove any copyright or proprietary notations from the materials</li>
                <li>Transfer the materials to another person or "mirror" on any other server</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">
                3. User Accounts
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                When you create an account with us, you must provide accurate, complete, and
                current information. You are responsible for safeguarding your password and
                for all activities that occur under your account. You agree to notify us
                immediately of any unauthorized access or use of your account.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">
                4. Content Ownership & Uploads
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                By uploading content to LogoVault, you represent and warrant that:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>You own or have the necessary rights to the content</li>
                <li>The content does not infringe on any third party's intellectual property rights</li>
                <li>The content does not violate any applicable laws or regulations</li>
                <li>You grant LogoVault a non-exclusive license to display and distribute the content</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">
                5. Prohibited Activities
              </h2>
              <p className="text-muted-foreground leading-relaxed">You agree not to:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 mt-2">
                <li>Upload malicious content or attempt to hack the platform</li>
                <li>Impersonate any person or entity</li>
                <li>Scrape or collect user data without permission</li>
                <li>Use the platform for any illegal purpose</li>
                <li>Interfere with the proper working of the service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">
                6. Disclaimer
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                The materials on LogoVault are provided on an 'as is' basis. LogoVault makes
                no warranties, expressed or implied, and hereby disclaims and negates all other
                warranties including, without limitation, implied warranties or conditions of
                merchantability, fitness for a particular purpose, or non-infringement of
                intellectual property or other violation of rights.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">
                7. Limitations
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                In no event shall LogoVault or its suppliers be liable for any damages
                (including, without limitation, damages for loss of data or profit, or due to
                business interruption) arising out of the use or inability to use the materials
                on LogoVault, even if LogoVault has been notified of the possibility of such damage.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">
                8. Modifications
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                LogoVault may revise these terms of service at any time without notice. By using
                this website you are agreeing to be bound by the then current version of these
                terms of service.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">
                9. Contact Information
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Questions about the Terms of Service should be sent to us at{" "}
                <a href="mailto:legal@logovault.com" className="text-primary hover:underline">
                  legal@logovault.com
                </a>
              </p>
            </section>
          </div>
        </div>

        {/* Bottom Ad */}
        <div className="mt-8">
          <AdSlot variant="horizontal" className="w-full" />
        </div>
      </div>
    </div>
  );
}
