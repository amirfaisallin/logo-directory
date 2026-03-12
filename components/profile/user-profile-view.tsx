"use client";

import { useMemo } from "react";
import { mockUsers, mockLogos } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { AdSlot } from "@/components/ui/ad-slot";
import { ArrowLeft, Calendar, Upload, Download, Eye } from "lucide-react";

interface UserProfileViewProps {
  userId: string | null;
  onBack: () => void;
  onLogoClick: (logoId: string) => void;
}

export function UserProfileView({ userId, onBack, onLogoClick }: UserProfileViewProps) {
  const user = useMemo(() => {
    return mockUsers.find((u) => u.id === userId);
  }, [userId]);

  const userLogos = useMemo(() => {
    if (!user) return [];
    return mockLogos.filter((logo) => logo.uploadedBy.id === user.id);
  }, [user]);

  const totalDownloads = useMemo(() => {
    return userLogos.reduce((sum, logo) => sum + logo.downloads, 0);
  }, [userLogos]);

  if (!user) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">User Not Found</h2>
        <p className="text-muted-foreground mb-6 text-center">
          The user profile you are looking for does not exist.
        </p>
        <Button onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>
      </div>
    );
  }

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
            <span>Back</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        {/* Top Ad Banner */}
        <div className="mb-6 sm:mb-8">
          <AdSlot variant="horizontal" className="w-full" />
        </div>

        {/* Profile Header */}
        <div className="bg-card border border-border rounded-xl p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
            <Avatar className="h-20 w-20 sm:h-24 sm:w-24 lg:h-28 lg:w-28">
              <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.username} />
              <AvatarFallback className="text-xl sm:text-2xl">
                {user.username.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 mb-2">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground">
                  {user.username}
                </h1>
                {user.role === "admin" && (
                  <Badge variant="secondary" className="text-xs">
                    Admin
                  </Badge>
                )}
              </div>
              <p className="text-sm sm:text-base text-muted-foreground mb-4">
                {user.email}
              </p>

              {/* Stats */}
              <div className="flex flex-wrap justify-center sm:justify-start gap-4 sm:gap-6">
                <div className="flex items-center gap-2 text-sm">
                  <Upload className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium text-foreground">{user.uploadsCount}</span>
                  <span className="text-muted-foreground">uploads</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Download className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium text-foreground">{totalDownloads.toLocaleString()}</span>
                  <span className="text-muted-foreground">total downloads</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    Joined {new Date(user.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ad Slot */}
        <div className="mb-6 sm:mb-8">
          <AdSlot variant="horizontal" className="w-full" />
        </div>

        {/* User's Logos */}
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6">
            Uploaded Logos ({userLogos.length})
          </h2>

          {userLogos.length === 0 ? (
            <div className="bg-card border border-border rounded-xl p-8 sm:p-12 text-center">
              <Upload className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-base sm:text-lg font-medium text-foreground mb-2">
                No logos uploaded yet
              </h3>
              <p className="text-sm text-muted-foreground">
                This user has not uploaded any logos.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              {userLogos.map((logo) => (
                <button
                  key={logo.id}
                  onClick={() => onLogoClick(logo.id)}
                  className="group bg-card border border-border rounded-lg p-3 sm:p-4 hover:border-primary/50 hover:shadow-lg transition-all text-left"
                >
                  <div className="aspect-square bg-muted rounded-md mb-3 overflow-hidden">
                    <img
                      src={logo.imageUrl || "/placeholder.svg"}
                      alt={logo.title}
                      className="w-full h-full object-contain p-2 sm:p-4 group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <h3 className="font-medium text-foreground text-sm sm:text-base truncate">
                    {logo.title}
                  </h3>
                  <div className="flex items-center justify-between mt-1">
                    <Badge variant="outline" className="text-xs truncate max-w-[60%]">
                      {logo.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      {logo.downloads.toLocaleString()}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
