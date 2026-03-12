"use client";

import { useState, useEffect, useCallback } from "react";
import { Search, X, Sparkles } from "lucide-react";
import { mockCategories } from "@/lib/mock-data";

interface HeroSectionProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onCategorySelect?: (categorySlug: string) => void;
  selectedCategories?: string[];
}

export function HeroSection({
  searchValue,
  onSearchChange,
  onCategorySelect,
  selectedCategories = [],
}: HeroSectionProps) {
  const [localSearch, setLocalSearch] = useState(searchValue);

  // Sync local state with external value
  useEffect(() => {
    setLocalSearch(searchValue);
  }, [searchValue]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== searchValue) {
        onSearchChange(localSearch);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [localSearch, onSearchChange, searchValue]);

  const handleClear = useCallback(() => {
    setLocalSearch("");
    onSearchChange("");
  }, [onSearchChange]);

  const handleCategoryClick = (slug: string) => {
    onCategorySelect?.(slug);
  };

  return (
    <section className="relative bg-primary text-primary-foreground overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 lg:py-20">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 mb-4 sm:mb-6 bg-primary-foreground/10 rounded-full text-xs sm:text-sm font-medium">
            <Sparkles className="h-3.5 w-3.5" />
            <span>45,000+ Premium Logos</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Find Your Perfect Logo
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-primary-foreground/80 max-w-2xl mx-auto text-pretty px-2">
            Discover and download high-quality logos from thousands of brands.
            Browse our curated collection of vector logos and design assets.
          </p>

          {/* Search Bar */}
          <div className="mt-6 sm:mt-8 flex justify-center px-2">
            <div className="relative w-full max-w-xl">
              <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                placeholder="Search logos, brands, categories..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full h-11 sm:h-12 md:h-14 pl-10 sm:pl-12 pr-10 sm:pr-12 text-sm sm:text-base bg-background text-foreground border-0 rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-foreground/30 placeholder:text-muted-foreground"
              />
              {localSearch && (
                <button
                  onClick={handleClear}
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-accent rounded-full transition-colors"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4 text-muted-foreground" />
                </button>
              )}
            </div>
          </div>

          {/* Category Pills */}
          <div className="mt-5 sm:mt-6 md:mt-8">
            <p className="text-xs sm:text-sm text-primary-foreground/60 mb-3">
              Popular categories
            </p>
            <div className="flex flex-wrap justify-center gap-2 px-2">
              {mockCategories.slice(0, 6).map((category) => {
                const isSelected = selectedCategories.includes(category.slug);
                return (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryClick(category.slug)}
                    className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 ${
                      isSelected
                        ? "bg-primary-foreground text-primary shadow-md scale-105"
                        : "bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground"
                    }`}
                  >
                    {category.name}
                    <span className="ml-1.5 text-[10px] sm:text-xs opacity-70">
                      ({category.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stats */}
          <div className="mt-8 sm:mt-10 md:mt-12 grid grid-cols-3 gap-4 sm:gap-8 max-w-md mx-auto">
            <div className="text-center">
              <p className="text-xl sm:text-2xl md:text-3xl font-bold">45K+</p>
              <p className="text-[10px] sm:text-xs md:text-sm text-primary-foreground/70">Logos</p>
            </div>
            <div className="text-center">
              <p className="text-xl sm:text-2xl md:text-3xl font-bold">12K+</p>
              <p className="text-[10px] sm:text-xs md:text-sm text-primary-foreground/70">Users</p>
            </div>
            <div className="text-center">
              <p className="text-xl sm:text-2xl md:text-3xl font-bold">1.2M+</p>
              <p className="text-[10px] sm:text-xs md:text-sm text-primary-foreground/70">Downloads</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
