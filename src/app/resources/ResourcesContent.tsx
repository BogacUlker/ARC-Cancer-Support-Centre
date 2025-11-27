"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, BookOpen, Filter, X } from "lucide-react";
import { Section } from "@/components/layout/Container";
import { SectionHeader, BlobDecorator } from "@/components/sections/SectionHeader";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { resources, resourceCategories } from "@/data/resources";
import { ResourceType } from "@/types";
import { staggerContainer, fadeInUp, viewportConfig } from "@/lib/animations";

const resourceTypes: { value: ResourceType | "all"; label: string }[] = [
  { value: "all", label: "All Types" },
  { value: "article", label: "Articles" },
  { value: "guide", label: "Guides" },
  { value: "video", label: "Videos" },
  { value: "podcast", label: "Podcasts" },
  { value: "external", label: "External Links" },
];

export function ResourcesContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Resources");
  const [selectedType, setSelectedType] = useState<ResourceType | "all">("all");

  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      const matchesSearch =
        searchQuery === "" ||
        resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesCategory =
        selectedCategory === "All Resources" ||
        resource.category === selectedCategory;

      const matchesType = selectedType === "all" || resource.type === selectedType;

      return matchesSearch && matchesCategory && matchesType;
    });
  }, [searchQuery, selectedCategory, selectedType]);

  const activeFilters = [
    ...(selectedCategory !== "All Resources" ? [selectedCategory] : []),
    ...(selectedType !== "all"
      ? [resourceTypes.find((t) => t.value === selectedType)?.label || ""]
      : []),
  ];

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All Resources");
    setSelectedType("all");
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 gradient-hero overflow-hidden">
        <BlobDecorator position="top-right" color="var(--color-accent-100)" size="md" />
        <BlobDecorator position="bottom-left" color="var(--color-secondary-100)" size="sm" />

        <div className="container-base relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-surface)] shadow-[var(--shadow-md)] text-[var(--color-accent-600)] text-sm font-medium mb-6"
            >
              <BookOpen className="w-4 h-4" />
              Knowledge is Power
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-[var(--font-lora)] text-4xl md:text-5xl font-semibold text-[var(--color-text-primary)] mb-6"
            >
              Resources Library
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto mb-8"
            >
              Explore our collection of articles, guides, videos, and more to help
              you understand your diagnosis, manage treatment, and thrive.
            </motion.p>

            {/* Search Bar */}
            <motion.div variants={fadeInUp} className="max-w-xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-text-muted)]" />
                <input
                  type="text"
                  placeholder="Search resources..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-md)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent-400)] focus:ring-2 focus:ring-[var(--color-accent-400)]/20"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Filters & Results */}
      <Section background="surface" paddingY="lg">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              {/* Categories */}
              <div>
                <h3 className="font-semibold text-[var(--color-text-primary)] mb-3 flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Categories
                </h3>
                <div className="space-y-1">
                  {resourceCategories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-3 py-2 rounded-[var(--radius-md)] text-sm transition-colors ${
                        selectedCategory === category
                          ? "bg-[var(--color-primary-100)] text-[var(--color-primary-700)]"
                          : "text-[var(--color-text-secondary)] hover:bg-[var(--color-border-light)]"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Resource Types */}
              <div>
                <h3 className="font-semibold text-[var(--color-text-primary)] mb-3">
                  Resource Type
                </h3>
                <div className="space-y-1">
                  {resourceTypes.map((type) => (
                    <button
                      key={type.value}
                      onClick={() => setSelectedType(type.value)}
                      className={`w-full text-left px-3 py-2 rounded-[var(--radius-md)] text-sm transition-colors ${
                        selectedType === type.value
                          ? "bg-[var(--color-accent-100)] text-[var(--color-accent-700)]"
                          : "text-[var(--color-text-secondary)] hover:bg-[var(--color-border-light)]"
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {(selectedCategory !== "All Resources" ||
                selectedType !== "all" ||
                searchQuery) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="w-full"
                >
                  Clear All Filters
                </Button>
              )}
            </div>
          </aside>

          {/* Results */}
          <div className="flex-1">
            {/* Active Filters */}
            {activeFilters.length > 0 && (
              <div className="flex items-center gap-2 mb-6 flex-wrap">
                <span className="text-sm text-[var(--color-text-muted)]">
                  Active filters:
                </span>
                {activeFilters.map((filter) => (
                  <Badge key={filter} variant="primary" size="sm">
                    {filter}
                  </Badge>
                ))}
              </div>
            )}

            {/* Results count */}
            <div className="mb-6">
              <p className="text-[var(--color-text-secondary)]">
                Showing{" "}
                <span className="font-medium text-[var(--color-text-primary)]">
                  {filteredResources.length}
                </span>{" "}
                resource{filteredResources.length !== 1 ? "s" : ""}
              </p>
            </div>

            {/* Resources Grid */}
            {filteredResources.length > 0 ? (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={viewportConfig}
              >
                {filteredResources.map((resource) => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-[var(--color-border-light)] flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-[var(--color-text-muted)]" />
                </div>
                <h3 className="font-semibold text-[var(--color-text-primary)] mb-2">
                  No resources found
                </h3>
                <p className="text-[var(--color-text-secondary)] mb-4">
                  Try adjusting your search or filters
                </p>
                <Button variant="outline" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
