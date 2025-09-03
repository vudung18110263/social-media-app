"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { useMemo, useState } from "react";
import { SearchAndFilter, type SortOption } from "./search-and-filter";
import { Card, CardContent } from "@/components/ui/card";
import { PostCard } from "./post-card";
import { Pagination } from "./pagination";
import { usePosts } from "hooks/use-posts";

interface PostsFeedProps {
  onPostClick?: (postId: number) => void;
}

export function PostsFeed({ onPostClick }: PostsFeedProps) {
  const { data, isLoading, error } = usePosts();
  const posts = data?.posts || [];

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const filteredAndSortedPosts = useMemo(() => {
    let filtered = posts;

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = posts.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.body.toLowerCase().includes(query) ||
          post.user?.name.toLowerCase().includes(query) ||
          post.user?.username.toLowerCase().includes(query)
      );
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return b.id - a.id;
        case "oldest":
          return a.id - b.id;
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "title-desc":
          return b.title.localeCompare(a.title);
        case "user-asc":
          return (a.user?.name || "").localeCompare(b.user?.name || "");
        case "user-desc":
          return (b.user?.name || "").localeCompare(a.user?.name || "");
        default:
          return 0;
      }
    });

    return sorted;
  }, [posts, searchQuery, sortBy]);

  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredAndSortedPosts.slice(startIndex, endIndex);
  }, [filteredAndSortedPosts, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredAndSortedPosts.length / itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, sortBy]);

  const handleClearFilters = () => {
    setSearchQuery("");
    setSortBy("newest");
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="w-full">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 bg-muted rounded-full animate-pulse" />
                <div className="space-y-2">
                  <div className="h-4 w-24 bg-muted rounded animate-pulse" />
                  <div className="h-3 w-16 bg-muted rounded animate-pulse" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-4 w-3/4 bg-muted rounded animate-pulse" />
                <div className="h-3 w-full bg-muted rounded animate-pulse" />
                <div className="h-3 w-2/3 bg-muted rounded animate-pulse" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card className="w-full">
        <CardContent className="p-6 text-center">
          <p className="text-destructive">Failed to load posts. Please try again.</p>
        </CardContent>
      </Card>
    );
  }

  if (posts.length === 0) {
    return (
      <Card className="w-full">
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">No posts available</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <SearchAndFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onClearFilters={handleClearFilters}
        resultsCount={filteredAndSortedPosts.length}
      />

      {filteredAndSortedPosts.length === 0 ? (
        <Card className="w-full">
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground">{searchQuery ? `No posts found for "${searchQuery}"` : "No posts match your filters"}</p>
            {(searchQuery || sortBy !== "newest") && (
              <Button variant="outline" size="sm" onClick={handleClearFilters} className="mt-2 bg-transparent">
                Clear filters
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="space-y-6">
            {paginatedPosts.map((post) => (
              <PostCard key={post.id} post={post} onPostClick={onPostClick} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredAndSortedPosts.length}
            itemsPerPage={itemsPerPage}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
          />
        </>
      )}
    </div>
  );
}
