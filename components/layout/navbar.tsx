"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/auth-context";
import { mockCategories } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  User,
  Upload,
  LogOut,
  Settings,
  LayoutDashboard,
  Home,
  Grid3X3,
  TrendingUp,
  Sparkles,
  Plus,
} from "lucide-react";
import type { ViewType } from "@/app/page";

interface NavbarProps {
  onGoToProfile?: () => void;
  onGoToAdmin?: () => void;
  onGoHome?: () => void;
  onCategorySelect?: (categorySlug: string) => void;
  onSortChange?: (sort: "newest" | "popular" | "downloads") => void;
  onUploadClick?: () => void;
  currentView?: ViewType;
}

export function Navbar({ 
  onGoToProfile, 
  onGoToAdmin, 
  onGoHome, 
  onCategorySelect, 
  onSortChange,
  onUploadClick,
  currentView 
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, isAdmin, logout, openLoginModal, openSignupModal } =
    useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleLogout = () => {
    logout();
    onGoHome?.();
    setIsMobileMenuOpen(false);
  };

  const handleNavigation = (action?: () => void) => {
    action?.();
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-background border-b border-border"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 sm:h-16 items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => handleNavigation(onGoHome)}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">LV</span>
              </div>
              <span className="text-lg font-semibold text-foreground">LogoVault</span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex md:items-center md:gap-1">
              <button
                onClick={() => handleNavigation(onGoHome)}
                className={`px-3 py-2 text-sm font-medium transition-colors rounded-md ${
                  currentView === "home"
                    ? "text-foreground bg-accent"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                }`}
              >
                Home
              </button>

              {/* Categories Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent/50">
                    Categories
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56">
                  {mockCategories.map((category) => (
                    <DropdownMenuItem
                      key={category.id}
                      onClick={() => {
                        onCategorySelect?.(category.slug);
                        onGoHome?.();
                      }}
                      className="cursor-pointer"
                    >
                      <span>{category.name}</span>
                      <span className="ml-auto text-xs text-muted-foreground">
                        {category.count}
                      </span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <button
                onClick={() => {
                  onSortChange?.("popular");
                  onGoHome?.();
                }}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent/50"
              >
                Popular
              </button>

              <button
                onClick={() => {
                  onSortChange?.("newest");
                  onGoHome?.();
                }}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent/50"
              >
                New
              </button>

              {/* Upload Button */}
              <Button
                size="sm"
                onClick={() => {
                  if (isAuthenticated) {
                    onUploadClick?.();
                  } else {
                    openLoginModal();
                  }
                }}
                className="ml-2"
              >
                <Plus className="h-4 w-4 mr-1.5" />
                Upload
              </Button>
            </div>

            {/* Auth Section */}
            <div className="flex items-center gap-2 sm:gap-3">
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 rounded-full p-1 hover:bg-accent transition-colors">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.username} />
                        <AvatarFallback className="text-xs">
                          {user?.username?.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <ChevronDown className="h-4 w-4 text-muted-foreground hidden sm:block" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-2 py-1.5">
                      <p className="text-sm font-medium">{user?.username}</p>
                      <p className="text-xs text-muted-foreground">{user?.email}</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => handleNavigation(onGoToProfile)} className="cursor-pointer">
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleNavigation(onGoToProfile)} className="cursor-pointer">
                      <Upload className="mr-2 h-4 w-4" />
                      My Uploads
                    </DropdownMenuItem>
                    {isAdmin && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleNavigation(onGoToAdmin)} className="cursor-pointer">
                          <LayoutDashboard className="mr-2 h-4 w-4" />
                          Admin Dashboard
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleNavigation(onGoToAdmin)} className="cursor-pointer">
                          <Settings className="mr-2 h-4 w-4" />
                          Settings
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-destructive cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={openLoginModal}
                  >
                    Log in
                  </Button>
                  <Button
                    size="sm"
                    onClick={openSignupModal}
                  >
                    Sign up
                  </Button>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                className="md:hidden flex items-center justify-center h-10 w-10 rounded-lg hover:bg-accent transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Menu Panel */}
          <div className="absolute top-14 left-0 right-0 bottom-0 bg-background overflow-y-auto">
            <div className="px-4 py-4">
              {/* User Info (if logged in) */}
              {isAuthenticated && user && (
                <div className="flex items-center gap-3 p-3 mb-4 bg-accent/50 rounded-xl">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.username} />
                    <AvatarFallback>{user.username?.slice(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{user.username}</p>
                    <p className="text-sm text-muted-foreground truncate">{user.email}</p>
                  </div>
                </div>
              )}

              {/* Auth Buttons (if not logged in) */}
              {!isAuthenticated && (
                <div className="flex gap-2 mb-4">
                  <Button
                    variant="outline"
                    className="flex-1 bg-transparent"
                    onClick={() => {
                      openLoginModal();
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    Log in
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={() => {
                      openSignupModal();
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    Sign up
                  </Button>
                </div>
              )}

              {/* Upload Button - Mobile */}
              <Button
                className="w-full mb-4"
                onClick={() => {
                  if (isAuthenticated) {
                    onUploadClick?.();
                    setIsMobileMenuOpen(false);
                  } else {
                    openLoginModal();
                    setIsMobileMenuOpen(false);
                  }
                }}
              >
                <Plus className="h-4 w-4 mr-2" />
                Upload Logo
              </Button>

              {/* Navigation Links */}
              <div className="space-y-1">
                <button
                  onClick={() => handleNavigation(onGoHome)}
                  className={`flex items-center gap-3 w-full px-3 py-3 rounded-xl transition-colors text-left ${
                    currentView === "home"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-accent"
                  }`}
                >
                  <Home className="h-5 w-5" />
                  <span className="font-medium">Home</span>
                </button>

                <button
                  onClick={() => {
                    onSortChange?.("popular");
                    handleNavigation(onGoHome);
                  }}
                  className="flex items-center gap-3 w-full px-3 py-3 rounded-xl hover:bg-accent transition-colors text-left"
                >
                  <TrendingUp className="h-5 w-5" />
                  <span className="font-medium">Popular</span>
                </button>

                <button
                  onClick={() => {
                    onSortChange?.("newest");
                    handleNavigation(onGoHome);
                  }}
                  className="flex items-center gap-3 w-full px-3 py-3 rounded-xl hover:bg-accent transition-colors text-left"
                >
                  <Sparkles className="h-5 w-5" />
                  <span className="font-medium">New</span>
                </button>

                {isAuthenticated && (
                  <>
                    <button
                      onClick={() => handleNavigation(onGoToProfile)}
                      className={`flex items-center gap-3 w-full px-3 py-3 rounded-xl transition-colors text-left ${
                        currentView === "profile"
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-accent"
                      }`}
                    >
                      <User className="h-5 w-5" />
                      <span className="font-medium">My Profile</span>
                    </button>

                    <button
                      onClick={() => handleNavigation(onGoToProfile)}
                      className="flex items-center gap-3 w-full px-3 py-3 rounded-xl hover:bg-accent transition-colors text-left"
                    >
                      <Upload className="h-5 w-5" />
                      <span className="font-medium">My Uploads</span>
                    </button>

                    {isAdmin && (
                      <button
                        onClick={() => handleNavigation(onGoToAdmin)}
                        className={`flex items-center gap-3 w-full px-3 py-3 rounded-xl transition-colors text-left ${
                          currentView === "admin"
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-accent"
                        }`}
                      >
                        <LayoutDashboard className="h-5 w-5" />
                        <span className="font-medium">Admin Dashboard</span>
                      </button>
                    )}
                  </>
                )}
              </div>

              {/* Categories Section */}
              <div className="mt-6 pt-4 border-t border-border">
                <div className="flex items-center gap-2 px-3 mb-3">
                  <Grid3X3 className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Categories
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {mockCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        onCategorySelect?.(category.slug);
                        handleNavigation(onGoHome);
                      }}
                      className="flex items-center justify-between px-3 py-2.5 text-sm text-foreground hover:bg-accent rounded-lg transition-colors text-left"
                    >
                      <span>{category.name}</span>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Logout Button */}
              {isAuthenticated && (
                <div className="mt-6 pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={handleLogout}
                    className="w-full text-destructive border-destructive/30 hover:bg-destructive/10 hover:text-destructive bg-transparent"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Log out
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
