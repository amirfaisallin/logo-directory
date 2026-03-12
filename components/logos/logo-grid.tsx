"use client";

import React from "react"

import { useState } from "react";
import type { Logo } from "@/lib/types";
import { LogoCard } from "./logo-card";
import { Button } from "@/components/ui/button";
import { Loader2, Grid, LayoutList, ChevronLeft, ChevronRight } from "lucide-react";
import { AdSlot } from "@/components/ui/ad-slot";

interface LogoGridProps {
  logos: Logo[];
  isLoading?: boolean;
  onLogoClick?: (logoId: string) => void;
  itemsPerPage?: number;
}

export function LogoGrid({
  logos,
  isLoading = false,
  onLogoClick,
  itemsPerPage = 12,
}: LogoGridProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);

  // Calculate pagination
  const totalPages = Math.ceil(logos.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentLogos = logos.slice(startIndex, endIndex);

  // Reset to page 1 when logos change (e.g., filter applied)
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
      }
    }

    return pages;
  };

  if (isLoading && logos.length === 0) {
    return (
      <div className="flex items-center justify-center py-12 sm:py-20">
        <Loader2 className="h-6 w-6 sm:h-8 sm:w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (logos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 sm:py-20 text-center px-4">
        <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
          <Grid className="h-5 w-5 sm:h-8 sm:w-8 text-muted-foreground" />
        </div>
        <h3 className="text-base sm:text-lg font-semibold text-foreground">No logos found</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Try adjusting your filters or search query
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* View Toggle */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {startIndex + 1}-{Math.min(endIndex, logos.length)} of {logos.length}
        </p>
        <div className="flex items-center gap-1 bg-secondary rounded-lg p-1">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-1.5 sm:p-2 rounded-md transition-colors ${
              viewMode === "grid"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
            aria-label="Grid view"
          >
            <Grid className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-1.5 sm:p-2 rounded-md transition-colors ${
              viewMode === "list"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
            aria-label="List view"
          >
            <LayoutList className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Logo Grid with Ad Slots */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6"
            : "flex flex-col gap-3 sm:gap-4"
        }
      >
        {currentLogos.map((logo, index) => (
          <React.Fragment key={logo.id}>
            <LogoCard
              logo={logo}
              viewMode={viewMode}
              onClick={() => onLogoClick?.(logo.id)}
            />
            {/* Insert ad after every 6 items in grid view */}
            {viewMode === "grid" && (index + 1) % 6 === 0 && index !== currentLogos.length - 1 && (
              <div className="col-span-2 sm:col-span-2 lg:col-span-3">
                <AdSlot variant="horizontal" className="w-full" />
              </div>
            )}
            {/* Insert ad after every 4 items in list view */}
            {viewMode === "list" && (index + 1) % 4 === 0 && index !== currentLogos.length - 1 && (
              <div>
                <AdSlot variant="horizontal" className="w-full" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-6 sm:pt-8">
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Previous Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="h-8 sm:h-9 px-2 sm:px-3 bg-transparent"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline ml-1">Previous</span>
            </Button>

            {/* Page Numbers */}
            <div className="flex items-center gap-1">
              {getPageNumbers().map((page, index) => (
                <div key={index}>
                  {page === "..." ? (
                    <span className="px-2 text-muted-foreground">...</span>
                  ) : (
                    <Button
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => handlePageChange(page as number)}
                      className={`h-8 sm:h-9 w-8 sm:w-9 p-0 text-xs sm:text-sm ${
                        currentPage !== page ? "bg-transparent" : ""
                      }`}
                    >
                      {page}
                    </Button>
                  )}
                </div>
              ))}
            </div>

            {/* Next Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="h-8 sm:h-9 px-2 sm:px-3 bg-transparent"
            >
              <span className="hidden sm:inline mr-1">Next</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
