"use client";

import React from "react"

import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import {
  mockAdminStats,
  mockUsers,
  mockLogos,
  mockDownloadTrends,
} from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  ArrowLeft,
  Users,
  ImageIcon,
  Download,
  AlertTriangle,
  Search,
  MoreVertical,
  Check,
  X,
  Ban,
  Trash2,
  BarChart3,
  Settings,
  Home,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface AdminDashboardProps {
  onBack: () => void;
  onViewUserProfile?: (userId: string) => void;
}

type AdminTab = "overview" | "users" | "logos" | "analytics" | "settings";

export function AdminDashboard({ onBack, onViewUserProfile }: AdminDashboardProps) {
  const { isAdmin, openLoginModal } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [userSearch, setUserSearch] = useState("");
  const [logoSearch, setLogoSearch] = useState("");

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <AlertTriangle className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
          Access Denied
        </h2>
        <p className="text-muted-foreground mb-6 text-center">
          You need admin privileges to access this page.
        </p>
        <div className="flex gap-3">
          <Button onClick={onBack} variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <Button onClick={openLoginModal}>Sign In as Admin</Button>
        </div>
      </div>
    );
  }

  const filteredUsers = mockUsers.filter(
    (user) =>
      user.username.toLowerCase().includes(userSearch.toLowerCase()) ||
      user.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  const filteredLogos = mockLogos.filter(
    (logo) =>
      logo.title.toLowerCase().includes(logoSearch.toLowerCase()) ||
      logo.brand.toLowerCase().includes(logoSearch.toLowerCase())
  );

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <Home className="h-4 w-4" /> },
    { id: "users", label: "Users", icon: <Users className="h-4 w-4" /> },
    { id: "logos", label: "Logos", icon: <ImageIcon className="h-4 w-4" /> },
    { id: "analytics", label: "Analytics", icon: <BarChart3 className="h-4 w-4" /> },
    { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to Home</span>
            </button>
            <h1 className="text-lg sm:text-xl font-bold text-foreground">Admin Dashboard</h1>
            <div className="w-20" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Tabs */}
        <div className="flex gap-1 sm:gap-2 border-b border-border mb-6 overflow-x-auto pb-px -mx-4 px-4 sm:mx-0 sm:px-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors rounded-t-md ${
                activeTab === tab.id
                  ? "text-foreground bg-accent border-b-2 border-primary -mb-px"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
              }`}
            >
              {tab.icon}
              <span className="hidden xs:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-card border border-border rounded-xl p-4 sm:p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Users className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="text-xs sm:text-sm text-muted-foreground">Total Users</span>
                </div>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground">
                  {mockAdminStats.totalUsers.toLocaleString()}
                </p>
              </div>
              <div className="bg-card border border-border rounded-xl p-4 sm:p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                    <ImageIcon className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <span className="text-xs sm:text-sm text-muted-foreground">Total Logos</span>
                </div>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground">
                  {mockAdminStats.totalLogos.toLocaleString()}
                </p>
              </div>
              <div className="bg-card border border-border rounded-xl p-4 sm:p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <Download className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <span className="text-xs sm:text-sm text-muted-foreground">Downloads</span>
                </div>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground">
                  {(mockAdminStats.totalDownloads / 1000).toFixed(0)}K
                </p>
              </div>
              <div className="bg-card border border-border rounded-xl p-4 sm:p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                    <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <span className="text-xs sm:text-sm text-muted-foreground">Reports</span>
                </div>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground">
                  {mockAdminStats.pendingReports}
                </p>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-card border border-border rounded-xl p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">
                  Weekly Downloads
                </h3>
                <div className="flex items-end gap-2 h-40 sm:h-48">
                  {mockDownloadTrends.map((day) => (
                    <div key={day.date} className="flex-1 flex flex-col items-center gap-2">
                      <div
                        className="w-full bg-primary/20 rounded-t"
                        style={{
                          height: `${(day.downloads / 2500) * 100}%`,
                          minHeight: "8px",
                        }}
                      >
                        <div
                          className="w-full bg-primary rounded-t transition-all"
                          style={{ height: "100%" }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">{day.date}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-card border border-border rounded-xl p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">
                  Recent Activity
                </h3>
                <div className="space-y-3">
                  {mockLogos.slice(0, 5).map((logo) => (
                    <div key={logo.id} className="flex items-center gap-3">
                      <div className="h-8 w-8 sm:h-10 sm:w-10 bg-muted rounded overflow-hidden shrink-0">
                        <img
                          src={logo.imageUrl || "/placeholder.svg"}
                          alt={logo.title}
                          className="w-full h-full object-contain p-1"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {logo.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {logo.downloads} downloads
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search users..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
              <p className="text-sm text-muted-foreground">
                {filteredUsers.length} users
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">
                        User
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 hidden sm:table-cell">
                        Role
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 hidden md:table-cell">
                        Uploads
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 hidden lg:table-cell">
                        Joined
                      </th>
                      <th className="text-right text-xs font-medium text-muted-foreground px-4 py-3">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="hover:bg-muted/30">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={user.avatar || "/placeholder.svg"} />
                              <AvatarFallback className="text-xs">
                                {user.username.slice(0, 2).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-medium text-foreground">
                                {user.username}
                              </p>
                              <p className="text-xs text-muted-foreground">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 hidden sm:table-cell">
                          <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                            {user.role}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm text-foreground hidden md:table-cell">
                          {user.uploadsCount}
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground hidden lg:table-cell">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
<DropdownMenuContent align="end">
                                              <DropdownMenuItem 
                                                onClick={() => onViewUserProfile?.(user.id)}
                                              >
                                                View Profile
                                              </DropdownMenuItem>
                                              <DropdownMenuItem>Edit User</DropdownMenuItem>
                                              <DropdownMenuItem className="text-destructive">
                                                <Ban className="h-4 w-4 mr-2" />
                                                Ban User
                                              </DropdownMenuItem>
                                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Logos Tab */}
        {activeTab === "logos" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search logos..."
                  value={logoSearch}
                  onChange={(e) => setLogoSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
              <p className="text-sm text-muted-foreground">
                {filteredLogos.length} logos
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">
                        Logo
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 hidden sm:table-cell">
                        Category
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 hidden md:table-cell">
                        Uploader
                      </th>
                      <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 hidden lg:table-cell">
                        Downloads
                      </th>
                      <th className="text-right text-xs font-medium text-muted-foreground px-4 py-3">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredLogos.map((logo) => (
                      <tr key={logo.id} className="hover:bg-muted/30">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 bg-muted rounded overflow-hidden shrink-0">
                              <img
                                src={logo.imageUrl || "/placeholder.svg"}
                                alt={logo.title}
                                className="w-full h-full object-contain p-1"
                              />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground truncate max-w-[150px] sm:max-w-none">
                                {logo.title}
                              </p>
                              <p className="text-xs text-muted-foreground uppercase">
                                {logo.fileType}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 hidden sm:table-cell">
                          <Badge variant="outline">{logo.category}</Badge>
                        </td>
                        <td className="px-4 py-3 text-sm text-foreground hidden md:table-cell">
                          {logo.uploadedBy.username}
                        </td>
                        <td className="px-4 py-3 text-sm text-foreground hidden lg:table-cell">
                          {logo.downloads.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-green-600 hover:text-green-700 hover:bg-green-50"
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-card border border-border rounded-xl p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">
                  Downloads Over Time
                </h3>
                <div className="flex items-end gap-2 h-48">
                  {mockDownloadTrends.map((day, i) => (
                    <div key={day.date} className="flex-1 flex flex-col items-center gap-2">
                      <div
                        className="w-full bg-primary rounded-t transition-all hover:bg-primary/80"
                        style={{ height: `${(day.downloads / 2500) * 100}%` }}
                      />
                      <span className="text-xs text-muted-foreground">{day.date}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-card border border-border rounded-xl p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">
                  Top Categories
                </h3>
                <div className="space-y-3">
                  {["Technology", "Sports", "Fashion", "Finance", "Food & Beverage"].map(
                    (cat, i) => (
                      <div key={cat}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-foreground">{cat}</span>
                          <span className="text-muted-foreground">
                            {Math.floor(Math.random() * 1000) + 500}
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${100 - i * 15}%` }}
                          />
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="max-w-2xl">
            <div className="bg-card border border-border rounded-xl p-4 sm:p-6 space-y-6">
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-foreground mb-4">
                  Site Settings
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Site Name</label>
                    <Input defaultValue="LogoVault" className="mt-1.5" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Site Description</label>
                    <Input
                      defaultValue="Premium Logo Directory"
                      className="mt-1.5"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Contact Email</label>
                    <Input defaultValue="admin@logovault.com" className="mt-1.5" />
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-border">
                <Button>Save Settings</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
