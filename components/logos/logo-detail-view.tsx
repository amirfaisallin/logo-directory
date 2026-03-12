"use client";

import { useMemo } from "react";
import { mockLogos } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AdSlot } from "@/components/ui/ad-slot";
import { useAuth } from "@/contexts/auth-context";
import {
  ArrowLeft,
  Download,
  Calendar,
  FileType,
  HardDrive,
  Eye,
  User,
  Heart,
} from "lucide-react";

interface LogoDetailViewProps {
  logoId: string | null;
  onBack: () => void;
  onViewUserProfile: (userId: string) => void;
  onLogoClick: (logoId: string) => void;
}

export function LogoDetailView({
  logoId,
  onBack,
  onViewUserProfile,
  onLogoClick,
}: LogoDetailViewProps) {
  const { isAuthenticated, isFavorite, toggleFavorite, openLoginModal } = useAuth();

  const logo = useMemo(() => {
    return mockLogos.find((l) => l.id === logoId);
  }, [logoId]);

  const isLogoFavorited = logo ? isFavorite(logo.id) : false;

  const handleFavoriteClick = () => {
    if (!logo) return;
    if (!isAuthenticated) {
      openLoginModal();
      return;
    }
    toggleFavorite(logo.id);
  };

  const relatedLogos = useMemo(() => {
    if (!logo) return [];
    return mockLogos
      .filter((l) => l.id !== logo.id && l.category === logo.category)
      .slice(0, 4);
  }, [logo]);

  if (!logo) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">Logo Not Found</h2>
        <p className="text-muted-foreground mb-6 text-center">
          The logo you are looking for does not exist.
        </p>
        <Button onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>
      </div>
    );
  }

  const handleDownload = (format: string) => {
    // Mock download - in real app would trigger actual download
    alert(`Downloading ${logo.title} as ${format.toUpperCase()}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Logos</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Top Ad Banner */}
        <div className="mb-6 sm:mb-8">
          <AdSlot variant="horizontal" className="w-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {/* Logo Preview */}
          <div className="bg-card border border-border rounded-xl p-4 sm:p-6 lg:p-8">
            <div className="aspect-square bg-muted rounded-lg flex items-center justify-center overflow-hidden">
              <img
                src={logo.imageUrl || "/placeholder.svg"}
                alt={logo.title}
                className="w-full h-full object-contain p-4 sm:p-8"
              />
            </div>
          </div>

          {/* Logo Info */}
          <div className="flex flex-col gap-4 sm:gap-6">
            {/* Title & Category */}
            <div>
              <Badge variant="secondary" className="mb-2 sm:mb-3">
                {logo.category}
              </Badge>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2">
                {logo.title}
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {logo.description}
              </p>
            </div>

            {/* Uploader Info */}
            <div className="flex items-center gap-3 p-3 sm:p-4 bg-card border border-border rounded-lg">
              <Avatar className="h-10 w-10 sm:h-12 sm:w-12">
                <AvatarImage
                  src={logo.uploadedBy.avatar || "/placeholder.svg"}
                  alt={logo.uploadedBy.username}
                />
                <AvatarFallback>
                  {logo.uploadedBy.username.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">
                  {logo.uploadedBy.username}
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {logo.uploadedBy.uploadsCount} uploads
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onViewUserProfile(logo.uploadedBy.id)}
                className="shrink-0 text-xs sm:text-sm"
              >
                <User className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-1.5" />
                <span className="hidden xs:inline">View Profile</span>
                <span className="xs:hidden">Profile</span>
              </Button>
            </div>

            {/* Meta Info */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="p-3 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span className="text-xs">Downloads</span>
                </div>
                <p className="text-base sm:text-lg font-semibold text-foreground">
                  {logo.downloads.toLocaleString()}
                </p>
              </div>
              <div className="p-3 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <FileType className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span className="text-xs">Format</span>
                </div>
                <p className="text-base sm:text-lg font-semibold text-foreground uppercase">
                  {logo.fileType}
                </p>
              </div>
              <div className="p-3 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <HardDrive className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span className="text-xs">Size</span>
                </div>
                <p className="text-base sm:text-lg font-semibold text-foreground">
                  {logo.fileSize}
                </p>
              </div>
              <div className="p-3 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span className="text-xs">Uploaded</span>
                </div>
                <p className="text-base sm:text-lg font-semibold text-foreground">
                  {new Date(logo.uploadedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>

            {/* Tags */}
            <div>
              <p className="text-sm font-medium text-foreground mb-2">Tags</p>
              <div className="flex flex-wrap gap-2">
                {logo.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                size="lg"
                className="flex-1 text-sm sm:text-base"
                onClick={() => handleDownload(logo.fileType)}
              >
                <Download className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                Download {logo.fileType.toUpperCase()}
              </Button>
              {logo.fileType !== "svg" && (
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1 text-sm sm:text-base bg-transparent"
                  onClick={() => handleDownload("png")}
                >
                  <Download className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                  Download PNG
                </Button>
              )}
              <Button
                variant={isLogoFavorited ? "default" : "outline"}
                size="lg"
                className={`text-sm sm:text-base ${isLogoFavorited ? "bg-red-500 hover:bg-red-600" : "bg-transparent hover:bg-red-500/10 hover:text-red-500 hover:border-red-500"}`}
                onClick={handleFavoriteClick}
              >
                <Heart className={`h-4 w-4 sm:h-5 sm:w-5 mr-2 ${isLogoFavorited ? "fill-current" : ""}`} />
                {isLogoFavorited ? "Favorited" : "Add to Favorites"}
              </Button>
            </div>
          </div>
        </div>

        {/* Ad Slot */}
        <div className="mt-8 sm:mt-12">
          <AdSlot variant="horizontal" className="w-full" />
        </div>

        {/* Related Logos */}
        {relatedLogos.length > 0 && (
          <div className="mt-8 sm:mt-12">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">
              Related Logos
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              {relatedLogos.map((relatedLogo) => (
                <button
                  key={relatedLogo.id}
                  onClick={() => onLogoClick(relatedLogo.id)}
                  className="group bg-card border border-border rounded-lg p-3 sm:p-4 hover:border-primary/50 hover:shadow-lg transition-all text-left"
                >
                  <div className="aspect-square bg-muted rounded-md mb-3 overflow-hidden">
                    <img
                      src={relatedLogo.imageUrl || "/placeholder.svg"}
                      alt={relatedLogo.title}
                      className="w-full h-full object-contain p-2 sm:p-4 group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <h3 className="font-medium text-foreground text-sm sm:text-base truncate">
                    {relatedLogo.title}
                  </h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <Eye className="h-3 w-3" />
                    {relatedLogo.downloads.toLocaleString()}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
