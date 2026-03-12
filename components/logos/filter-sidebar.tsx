"use client";

import { useState } from "react";
import { mockCategories } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ChevronDown, ChevronUp, X, SlidersHorizontal } from "lucide-react";

interface FilterSidebarProps {
  selectedCategories: string[];
  selectedFileTypes: string[];
  onCategoryChange: (categories: string[]) => void;
  onFileTypeChange: (fileTypes: string[]) => void;
  onClearFilters: () => void;
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

const fileTypes = [
  { id: "svg", label: "SVG", count: 1234 },
  { id: "png", label: "PNG", count: 2567 },
  { id: "jpg", label: "JPG", count: 890 },
];

export function FilterSidebar({
  selectedCategories,
  selectedFileTypes,
  onCategoryChange,
  onFileTypeChange,
  onClearFilters,
  isMobileOpen = false,
  onMobileClose,
}: FilterSidebarProps) {
  const [categoriesOpen, setCategoriesOpen] = useState(true);
  const [fileTypesOpen, setFileTypesOpen] = useState(true);

  const hasActiveFilters =
    selectedCategories.length > 0 || selectedFileTypes.length > 0;

  const toggleCategory = (slug: string) => {
    if (selectedCategories.includes(slug)) {
      onCategoryChange(selectedCategories.filter((c) => c !== slug));
    } else {
      onCategoryChange([...selectedCategories, slug]);
    }
  };

  const toggleFileType = (id: string) => {
    if (selectedFileTypes.includes(id)) {
      onFileTypeChange(selectedFileTypes.filter((f) => f !== id));
    } else {
      onFileTypeChange([...selectedFileTypes, id]);
    }
  };

  const filterContent = (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4" />
          <h2 className="font-semibold text-foreground">Filters</h2>
        </div>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="h-8 text-xs text-muted-foreground hover:text-foreground"
          >
            Clear all
          </Button>
        )}
      </div>

      {/* Categories */}
      <div className="space-y-3">
        <button
          onClick={() => setCategoriesOpen(!categoriesOpen)}
          className="flex w-full items-center justify-between text-sm font-medium text-foreground"
        >
          <span>Categories</span>
          {categoriesOpen ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>
        {categoriesOpen && (
          <div className="space-y-2">
            {mockCategories.map((category) => (
              <div key={category.id} className="flex items-center gap-2">
                <Checkbox
                  id={`cat-${category.slug}`}
                  checked={selectedCategories.includes(category.slug)}
                  onCheckedChange={() => toggleCategory(category.slug)}
                />
                <Label
                  htmlFor={`cat-${category.slug}`}
                  className="flex-1 text-sm text-foreground/80 cursor-pointer"
                >
                  {category.name}
                </Label>
                <span className="text-xs text-muted-foreground">{category.count}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* File Types */}
      <div className="space-y-3">
        <button
          onClick={() => setFileTypesOpen(!fileTypesOpen)}
          className="flex w-full items-center justify-between text-sm font-medium text-foreground"
        >
          <span>File Type</span>
          {fileTypesOpen ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>
        {fileTypesOpen && (
          <div className="space-y-2">
            {fileTypes.map((type) => (
              <div key={type.id} className="flex items-center gap-2">
                <Checkbox
                  id={`type-${type.id}`}
                  checked={selectedFileTypes.includes(type.id)}
                  onCheckedChange={() => toggleFileType(type.id)}
                />
                <Label
                  htmlFor={`type-${type.id}`}
                  className="flex-1 text-sm text-foreground/80 cursor-pointer"
                >
                  {type.label}
                </Label>
                <span className="text-xs text-muted-foreground">{type.count}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="space-y-2 pt-4 border-t border-border">
          <p className="text-xs font-medium text-muted-foreground uppercase">
            Active Filters
          </p>
          <div className="flex flex-wrap gap-2">
            {selectedCategories.map((slug) => {
              const category = mockCategories.find((c) => c.slug === slug);
              return (
                <button
                  key={slug}
                  onClick={() => toggleCategory(slug)}
                  className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                >
                  {category?.name}
                  <X className="h-3 w-3" />
                </button>
              );
            })}
            {selectedFileTypes.map((type) => (
              <button
                key={type}
                onClick={() => toggleFileType(type)}
                className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              >
                {type.toUpperCase()}
                <X className="h-3 w-3" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
            onClick={onMobileClose}
          />
          <div className="absolute left-0 top-0 bottom-0 w-80 bg-background p-6 shadow-lg overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-semibold text-foreground">Filters</h2>
              <button
                onClick={onMobileClose}
                className="p-2 hover:bg-accent rounded-lg transition-colors"
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterContent}
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-24 p-4 bg-card border border-border rounded-lg">
          {filterContent}
        </div>
      </aside>
    </>
  );
}
