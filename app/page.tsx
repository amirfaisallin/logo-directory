"use client";

import { useState, useMemo } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/home/hero-section";
import { LogoGrid } from "@/components/logos/logo-grid";
import { FilterSidebar } from "@/components/logos/filter-sidebar";
import { LogoDetailView } from "@/components/logos/logo-detail-view";
import { ProfilePage } from "@/components/profile/profile-page";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { UserProfileView } from "@/components/profile/user-profile-view";
import { HelpCenter } from "@/components/pages/help-center";
import { TermsOfService } from "@/components/pages/terms-of-service";
import { PrivacyPolicy } from "@/components/pages/privacy-policy";
import { ContactUs } from "@/components/pages/contact-us";
import { LoginModal } from "@/components/auth/login-modal";
import { SignupModal } from "@/components/auth/signup-modal";
import { AdSlot } from "@/components/ui/ad-slot";
import { mockLogos, mockCategories } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, ArrowUpDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/auth-context";
import type { ViewType } from "@/lib/types";

export default function App() {
  const { showLoginModal, showSignupModal } = useAuth();

  // Navigation state
  const [currentView, setCurrentView] = useState<ViewType>("home");
  const [selectedLogoId, setSelectedLogoId] = useState<string | null>(null);
  const [viewingUserId, setViewingUserId] = useState<string | null>(null);

  // Filter state
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedFileTypes, setSelectedFileTypes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"newest" | "popular" | "downloads">("newest");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filter logos
  const filteredLogos = useMemo(() => {
    let result = [...mockLogos];

    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(
        (logo) =>
          logo.title.toLowerCase().includes(searchLower) ||
          logo.brand.toLowerCase().includes(searchLower) ||
          logo.category.toLowerCase().includes(searchLower) ||
          logo.tags.some((tag) => tag.toLowerCase().includes(searchLower))
      );
    }

    if (selectedCategories.length > 0) {
      result = result.filter((logo) => {
        const logoSlug = logo.category.toLowerCase().replace(/\s+/g, "-").replace("&", "");
        return selectedCategories.some(
          (cat) =>
            cat === logoSlug ||
            logo.category.toLowerCase() === cat.toLowerCase()
        );
      });
    }

    if (selectedFileTypes.length > 0) {
      result = result.filter((logo) =>
        selectedFileTypes.includes(logo.fileType)
      );
    }

    switch (sortBy) {
      case "popular":
      case "downloads":
        result.sort((a, b) => b.downloads - a.downloads);
        break;
      case "newest":
      default:
        result.sort(
          (a, b) =>
            new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
        );
    }

    return result;
  }, [search, selectedCategories, selectedFileTypes, sortBy]);

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedFileTypes([]);
    setSearch("");
  };

  const handleLogoClick = (logoId: string) => {
    setSelectedLogoId(logoId);
    setCurrentView("logo-detail");
    window.scrollTo(0, 0);
  };

  const handleViewUserProfile = (userId: string) => {
    setViewingUserId(userId);
    setCurrentView("user-profile");
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setCurrentView("home");
    setSelectedLogoId(null);
    setViewingUserId(null);
    window.scrollTo(0, 0);
  };

  const handleGoToProfile = () => {
    setCurrentView("profile");
    window.scrollTo(0, 0);
  };

  const handleGoToAdmin = () => {
    setCurrentView("admin");
    window.scrollTo(0, 0);
  };

  const handleCategorySelect = (categorySlug: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categorySlug)) {
        return prev.filter((c) => c !== categorySlug);
      }
      return [...prev, categorySlug];
    });
  };

  const handleSortChange = (sort: "newest" | "popular" | "downloads") => {
    setSortBy(sort);
    setCurrentView("home");
    window.scrollTo(0, 0);
  };

  const handleUploadClick = () => {
    setCurrentView("profile");
    window.scrollTo(0, 0);
  };

  const handleNavigate = (view: "help" | "terms" | "privacy" | "contact") => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const currentCategory = selectedCategories.length === 1
    ? mockCategories.find((c) => c.slug === selectedCategories[0])
    : null;

  // Render content based on current view
  const renderContent = () => {
    switch (currentView) {
      case "logo-detail":
        return (
          <LogoDetailView
            logoId={selectedLogoId}
            onBack={handleBackToHome}
            onViewUserProfile={handleViewUserProfile}
            onLogoClick={handleLogoClick}
          />
        );
      case "profile":
        return <ProfilePage onBack={handleBackToHome} onLogoClick={handleLogoClick} />;
      case "admin":
        return <AdminDashboard onBack={handleBackToHome} onViewUserProfile={handleViewUserProfile} />;
      case "user-profile":
        return (
          <UserProfileView
            userId={viewingUserId}
            onBack={handleBackToHome}
            onLogoClick={handleLogoClick}
          />
        );
      case "help":
        return <HelpCenter onBack={handleBackToHome} onNavigateToContact={() => handleNavigate("contact")} />;
      case "terms":
        return <TermsOfService onBack={handleBackToHome} />;
      case "privacy":
        return <PrivacyPolicy onBack={handleBackToHome} />;
      case "contact":
        return <ContactUs onBack={handleBackToHome} />;
      case "home":
      default:
        return (
          <>
            <HeroSection 
              searchValue={search} 
              onSearchChange={setSearch}
              onCategorySelect={handleCategorySelect}
              selectedCategories={selectedCategories}
            />

            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
              {/* Section Header */}
              <div className="flex flex-col gap-4 mb-6 sm:mb-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                      {currentCategory ? currentCategory.name : "Browse Logos"}
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground mt-1">
                      {filteredLogos.length} logos found
                    </p>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3">
                    {/* Mobile Filter Button */}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowMobileFilters(true)}
                      className="lg:hidden text-xs sm:text-sm"
                    >
                      <SlidersHorizontal className="h-4 w-4 mr-1.5 sm:mr-2" />
                      Filters
                      {(selectedCategories.length > 0 || selectedFileTypes.length > 0) && (
                        <span className="ml-1.5 sm:ml-2 px-1.5 py-0.5 text-xs bg-primary text-primary-foreground rounded-full">
                          {selectedCategories.length + selectedFileTypes.length}
                        </span>
                      )}
                    </Button>

                    {/* Sort Dropdown */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="text-xs sm:text-sm bg-transparent">
                          <ArrowUpDown className="h-4 w-4 mr-1.5 sm:mr-2" />
                          <span className="hidden xs:inline">
                            {sortBy === "newest" ? "Newest" : sortBy === "popular" ? "Popular" : "Downloads"}
                          </span>
                          <span className="xs:hidden">Sort</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSortBy("newest")}>
                          Newest First
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setSortBy("popular")}>
                          Most Popular
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setSortBy("downloads")}>
                          Most Downloads
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>

              {/* Content Grid */}
              <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                {/* Filter Sidebar */}
                <FilterSidebar
                  selectedCategories={selectedCategories}
                  selectedFileTypes={selectedFileTypes}
                  onCategoryChange={setSelectedCategories}
                  onFileTypeChange={setSelectedFileTypes}
                  onClearFilters={clearFilters}
                  isMobileOpen={showMobileFilters}
                  onMobileClose={() => setShowMobileFilters(false)}
                />

                {/* Logo Grid with Sidebar Ad */}
                <div className="flex-1 min-w-0">
                  <LogoGrid 
                    logos={filteredLogos} 
                    onLogoClick={handleLogoClick}
                    itemsPerPage={12}
                  />
                </div>

                {/* Sidebar Ad - Desktop only */}
                <div className="hidden xl:block w-[160px] shrink-0">
                  <div className="sticky top-24 space-y-4">
                    <AdSlot variant="vertical" className="w-full" />
                  </div>
                </div>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar
        onGoToProfile={handleGoToProfile}
        onGoToAdmin={handleGoToAdmin}
        onGoHome={handleBackToHome}
        onCategorySelect={handleCategorySelect}
        onSortChange={handleSortChange}
        onUploadClick={handleUploadClick}
        currentView={currentView}
      />

      <main className="flex-1">{renderContent()}</main>

      {currentView === "home" && (
        <Footer 
          onCategorySelect={handleCategorySelect}
          onSortChange={handleSortChange}
          onGoToProfile={handleGoToProfile}
          onUploadClick={handleUploadClick}
          onNavigate={handleNavigate}
        />
      )}

      {/* Auth Modals */}
      {showLoginModal && <LoginModal />}
      {showSignupModal && <SignupModal />}
    </div>
  );
}
