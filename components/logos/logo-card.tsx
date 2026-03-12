"use client";

import React from "react"

import type { Logo } from "@/lib/types";
import { Download, FileType, User, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";

interface LogoCardProps {
  logo: Logo;
  viewMode?: "grid" | "list";
  onClick?: () => void;
}

export function LogoCard({ logo, viewMode = "grid", onClick }: LogoCardProps) {
  const { isAuthenticated, isFavorite, toggleFavorite, openLoginModal } = useAuth();
  const isLogoFavorited = isFavorite(logo.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      openLoginModal();
      return;
    }
    toggleFavorite(logo.id);
  };

  if (viewMode === "list") {
    return (
      <div className="group flex items-center gap-3 sm:gap-4 bg-card rounded-lg border border-border p-3 sm:p-4 hover:shadow-lg hover:border-foreground/20 transition-all duration-300 text-left w-full relative">
        <button
          onClick={onClick}
          className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0"
        >
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-muted rounded-lg overflow-hidden shrink-0">
            <img
              src={logo.imageUrl || "/placeholder.svg"}
              alt={logo.title}
              className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm sm:text-base text-card-foreground truncate group-hover:text-primary transition-colors">
              {logo.title}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground truncate">{logo.brand}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {logo.category}
              </Badge>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Download className="h-3 w-3" />
                {logo.downloads.toLocaleString()}
              </span>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
            <User className="h-3 w-3" />
            {logo.uploadedBy.username}
          </div>
        </button>
        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className={`absolute top-2 right-2 p-2 rounded-full transition-all duration-200 ${
            isLogoFavorited
              ? "bg-red-500 text-white"
              : "bg-background/80 text-muted-foreground hover:bg-red-500/10 hover:text-red-500"
          }`}
          aria-label={isLogoFavorited ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart className={`h-4 w-4 ${isLogoFavorited ? "fill-current" : ""}`} />
        </button>
      </div>
    );
  }

  return (
    <div className="group block bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg hover:border-foreground/20 transition-all duration-300 text-left w-full relative">
      <button onClick={onClick} className="w-full text-left">
        <div className="relative aspect-[4/3] bg-muted overflow-hidden">
          <img
            src={logo.imageUrl || "/placeholder.svg"}
            alt={logo.title}
            className="w-full h-full object-contain p-3 sm:p-4 group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium bg-background/90 text-foreground rounded-md backdrop-blur-sm">
              <FileType className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              {logo.fileType.toUpperCase()}
            </span>
            <span className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium bg-background/90 text-foreground rounded-md backdrop-blur-sm">
              <Download className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              {logo.downloads.toLocaleString()}
            </span>
          </div>
        </div>
        <div className="p-2.5 sm:p-4">
          <h3 className="font-semibold text-xs sm:text-base text-card-foreground truncate group-hover:text-primary transition-colors">
            {logo.title}
          </h3>
          <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-sm text-muted-foreground truncate">{logo.brand}</p>
          <div className="mt-2 sm:mt-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs text-muted-foreground">
              <span className="px-1.5 sm:px-2 py-0.5 bg-secondary rounded-full truncate max-w-[80px] sm:max-w-none">
                {logo.category}
              </span>
            </span>
            <span className="hidden xs:inline-flex items-center gap-1 text-[10px] sm:text-xs text-muted-foreground">
              <User className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              <span className="truncate max-w-[60px] sm:max-w-none">{logo.uploadedBy.username}</span>
            </span>
          </div>
        </div>
      </button>
      {/* Favorite Button */}
      <button
        onClick={handleFavoriteClick}
        className={`absolute top-2 right-2 p-2 rounded-full transition-all duration-200 z-10 ${
          isLogoFavorited
            ? "bg-red-500 text-white shadow-md"
            : "bg-background/80 text-muted-foreground hover:bg-red-500/10 hover:text-red-500 opacity-0 group-hover:opacity-100"
        }`}
        aria-label={isLogoFavorited ? "Remove from favorites" : "Add to favorites"}
      >
        <Heart className={`h-4 w-4 ${isLogoFavorited ? "fill-current" : ""}`} />
      </button>
    </div>
  );
}
