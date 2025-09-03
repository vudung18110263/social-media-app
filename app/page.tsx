"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { PostsFeed } from "@/components/posts/posts-feed"
// import { CreatePost } from "@/components/posts/create-post"
import { MobileSidebar } from "@/components/layout/mobile-sidebar";
import { Home, Users, Search, Bell } from "lucide-react";
import { redirect, useRouter } from "next/navigation";
import { MobileNav } from "@/components/layout/mobile-nav";
import { useAuthStore } from "@/store/authStore";

function Dashboard() {
  const { user, logout } = useAuthStore();
  const router = useRouter();

  const handlePostClick = (postId: number) => {
    router.push(`/post/${postId}`);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container mx-auto px-4 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-6">
            <MobileNav />
            <h1 className="text-lg sm:text-2xl font-bold text-primary">Social Community</h1>
            <nav className="hidden md:flex items-center gap-4">
              <Button variant="ghost" size="sm" className="gap-2">
                <Home className="h-4 w-4" />
                Home
              </Button>
              <Button variant="ghost" size="sm" className="gap-2">
                <Users className="h-4 w-4" />
                Communities
              </Button>
              <Button variant="ghost" size="sm" className="gap-2">
                <Search className="h-4 w-4" />
                Explore
              </Button>
            </nav>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <Button variant="ghost" size="sm" className="h-8 w-8 sm:h-9 sm:w-9 p-0">
              <Bell className="h-4 w-4" />
            </Button>

            {user && (
              <div className="flex items-center gap-2">
                <Avatar className="h-7 w-7 sm:h-8 sm:w-8">
                  <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.name} />
                  <AvatarFallback className="bg-primary/10 text-primary text-xs sm:text-sm">{user?.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium hidden sm:block">{user?.name}</span>
              </div>
            )}
            {user ? (
              <Button variant="outline" size="sm" onClick={logout} className="text-xs sm:text-sm px-2 sm:px-3 bg-transparent">
                Logout
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  redirect("/login");
                }}
                className="text-xs sm:text-sm px-2 sm:px-3 bg-transparent"
              >
                Login
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="hidden lg:block lg:col-span-1 space-y-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Your Communities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer">
                  <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-xs font-semibold text-primary">JS</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">JavaScript Developers</p>
                    <p className="text-xs text-muted-foreground">1.2k members</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer">
                  <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-xs font-semibold text-primary">RC</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">React Community</p>
                    <p className="text-xs text-muted-foreground">856 members</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer">
                  <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-xs font-semibold text-primary">WD</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Web Design</p>
                    <p className="text-xs text-muted-foreground">643 members</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Trending Topics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-sm">
                  <p className="font-medium text-primary">#NextJS</p>
                  <p className="text-xs text-muted-foreground">2.1k posts</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-primary">#WebDevelopment</p>
                  <p className="text-xs text-muted-foreground">1.8k posts</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-primary">#ReactJS</p>
                  <p className="text-xs text-muted-foreground">1.5k posts</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Search className="h-5 w-5 text-primary" />
                  Search Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>• Search by post title or content</p>
                <p>• Filter by author name</p>
                <p>• Sort by date or alphabetically</p>
                <p>• Use filters to refine results</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Feed */}
          <div className="lg:col-span-3 space-y-4 sm:space-y-6">
            <MobileSidebar />
            {/* <CreatePost />
            <PostsFeed onPostClick={handlePostClick} /> */}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function HomePage() {
  const { user, isLoading } = useAuthStore();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground text-sm sm:text-base">Loading...</p>
        </div>
      </div>
    );
  }

  console.log("user", user);

  // if (!user) {
  //   redirect("/login")
  // }

  return <Dashboard />;
}
