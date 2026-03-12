"use client";

import React from "react";

import { useState, useRef } from "react";
import { useAuth } from "@/contexts/auth-context";
import { mockLogos, mockCategories } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AdSlot } from "@/components/ui/ad-slot";
import {
  ArrowLeft,
  Upload,
  Camera,
  Save,
  X,
  Download,
  Eye,
  Pencil,
  Trash2,
  ImageIcon,
  Heart,
} from "lucide-react";

interface ProfilePageProps {
  onBack: () => void;
  onLogoClick: (logoId: string) => void;
}

export function ProfilePage({ onBack, onLogoClick }: ProfilePageProps) {
  const { user, isAuthenticated, openLoginModal, favorites, removeFavorite } = useAuth();
  const [activeTab, setActiveTab] = useState<"profile" | "uploads" | "favorites" | "upload">("profile");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Profile form state
  const [username, setUsername] = useState(user?.username || "");
  const [bio, setBio] = useState("");
  const [website, setWebsite] = useState("");

  // Upload form state
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadDescription, setUploadDescription] = useState("");
  const [uploadCategory, setUploadCategory] = useState("");
  const [uploadTags, setUploadTags] = useState("");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);

  // Get user's logos
  const userLogos = mockLogos.filter((logo) => logo.uploadedBy.id === user?.id);
  
  // Get favorite logos
  const favoriteLogos = mockLogos.filter((logo) => favorites.includes(logo.id));

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
          Sign in Required
        </h2>
        <p className="text-muted-foreground mb-6 text-center">
          Please sign in to view your profile.
        </p>
        <div className="flex gap-3">
          <Button onClick={onBack} variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <Button onClick={openLoginModal}>Sign In</Button>
        </div>
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Logo uploaded successfully!");
    setUploadTitle("");
    setUploadDescription("");
    setUploadCategory("");
    setUploadTags("");
    setUploadFile(null);
    setUploadPreview(null);
    setActiveTab("uploads");
  };

  const handleSaveProfile = () => {
    alert("Profile saved successfully!");
  };

  const handleRemoveFavorite = (e: React.MouseEvent, logoId: string) => {
    e.stopPropagation();
    removeFavorite(logoId);
  };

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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Top Ad Banner */}
        <div className="mb-6 sm:mb-8">
          <AdSlot variant="horizontal" className="w-full" />
        </div>

        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="relative">
            <Avatar className="h-20 w-20 sm:h-24 sm:w-24">
              <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.username} />
              <AvatarFallback className="text-xl sm:text-2xl">
                {user?.username?.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <button className="absolute bottom-0 right-0 p-1.5 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors">
              <Camera className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          </div>
          <div className="text-center sm:text-left">
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">{user?.username}</h1>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
            <div className="flex items-center justify-center sm:justify-start gap-4 mt-2 text-sm text-muted-foreground">
              <span>{user?.uploadsCount} uploads</span>
              <span className="flex items-center gap-1">
                <Heart className="h-4 w-4 text-red-500" />
                {favorites.length} favorites
              </span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-border mb-6 overflow-x-auto">
          {["profile", "uploads", "favorites", "upload"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as typeof activeTab)}
              className={`px-3 sm:px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab
                  ? "text-foreground border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === "profile" && "Profile"}
              {tab === "uploads" && "My Uploads"}
              {tab === "favorites" && (
                <span className="flex items-center gap-1.5">
                  <Heart className="h-4 w-4" />
                  Favorites ({favorites.length})
                </span>
              )}
              {tab === "upload" && "Upload Logo"}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "profile" && (
          <div className="bg-card border border-border rounded-xl p-4 sm:p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Edit Profile</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us about yourself..."
                  className="mt-1.5 min-h-[100px]"
                />
              </div>
              <div>
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://yourwebsite.com"
                  className="mt-1.5"
                />
              </div>
              <Button onClick={handleSaveProfile} className="w-full sm:w-auto">
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        )}

        {activeTab === "uploads" && (
          <div>
            {userLogos.length === 0 ? (
              <div className="bg-card border border-border rounded-xl p-8 sm:p-12 text-center">
                <Upload className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-base sm:text-lg font-medium text-foreground mb-2">
                  No uploads yet
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Start uploading logos to build your portfolio.
                </p>
                <Button onClick={() => setActiveTab("upload")}>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Your First Logo
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                {userLogos.map((logo) => (
                  <div
                    key={logo.id}
                    className="group bg-card border border-border rounded-lg p-3 sm:p-4 relative"
                  >
                    <button
                      onClick={() => onLogoClick(logo.id)}
                      className="w-full text-left"
                    >
                      <div className="aspect-square bg-muted rounded-md mb-3 overflow-hidden">
                        <img
                          src={logo.imageUrl || "/placeholder.svg"}
                          alt={logo.title}
                          className="w-full h-full object-contain p-2 sm:p-4"
                        />
                      </div>
                      <h3 className="font-medium text-foreground text-sm truncate">
                        {logo.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Download className="h-3 w-3" />
                          {logo.downloads}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {logo.downloads * 3}
                        </span>
                      </div>
                    </button>
                    <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 bg-background/90 rounded hover:bg-background">
                        <Pencil className="h-3 w-3 text-foreground" />
                      </button>
                      <button className="p-1.5 bg-background/90 rounded hover:bg-destructive/90 hover:text-white">
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "favorites" && (
          <div>
            {favoriteLogos.length === 0 ? (
              <div className="bg-card border border-border rounded-xl p-8 sm:p-12 text-center">
                <Heart className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-base sm:text-lg font-medium text-foreground mb-2">
                  No favorites yet
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Browse logos and click the heart icon to add them to your favorites.
                </p>
                <Button onClick={onBack}>
                  Browse Logos
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                {favoriteLogos.map((logo) => (
                  <div
                    key={logo.id}
                    className="group bg-card border border-border rounded-lg p-3 sm:p-4 relative"
                  >
                    <button
                      onClick={() => onLogoClick(logo.id)}
                      className="w-full text-left"
                    >
                      <div className="aspect-square bg-muted rounded-md mb-3 overflow-hidden">
                        <img
                          src={logo.imageUrl || "/placeholder.svg"}
                          alt={logo.title}
                          className="w-full h-full object-contain p-2 sm:p-4"
                        />
                      </div>
                      <h3 className="font-medium text-foreground text-sm truncate">
                        {logo.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Download className="h-3 w-3" />
                          {logo.downloads}
                        </span>
                        <span>{logo.brand}</span>
                      </div>
                    </button>
                    <button
                      onClick={(e) => handleRemoveFavorite(e, logo.id)}
                      className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                      aria-label="Remove from favorites"
                    >
                      <Heart className="h-4 w-4 fill-current" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "upload" && (
          <div className="bg-card border border-border rounded-xl p-4 sm:p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Upload New Logo</h2>
            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div>
                <Label>Logo File</Label>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className={`mt-1.5 border-2 border-dashed rounded-lg p-6 sm:p-8 text-center cursor-pointer transition-colors ${
                    uploadPreview
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  {uploadPreview ? (
                    <div className="relative inline-block">
                      <img
                        src={uploadPreview || "/placeholder.svg"}
                        alt="Preview"
                        className="max-h-32 sm:max-h-40 mx-auto rounded"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadFile(null);
                          setUploadPreview(null);
                        }}
                        className="absolute -top-2 -right-2 p-1 bg-destructive text-destructive-foreground rounded-full"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <ImageIcon className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-3" />
                      <p className="text-sm text-muted-foreground">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        SVG, PNG, JPG (max 5MB)
                      </p>
                    </>
                  )}
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".svg,.png,.jpg,.jpeg"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>

              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="Enter logo title"
                  className="mt-1.5"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={uploadDescription}
                  onChange={(e) => setUploadDescription(e.target.value)}
                  placeholder="Describe your logo..."
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label>Category</Label>
                <Select value={uploadCategory} onValueChange={setUploadCategory}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockCategories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.slug}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="tags">Tags</Label>
                <Input
                  id="tags"
                  value={uploadTags}
                  onChange={(e) => setUploadTags(e.target.value)}
                  placeholder="tech, modern, minimal (comma separated)"
                  className="mt-1.5"
                />
              </div>

              <Button type="submit" className="w-full" disabled={!uploadFile || !uploadTitle}>
                <Upload className="h-4 w-4 mr-2" />
                Upload Logo
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
