"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Users, Search, TrendingUp, ChevronUp } from "lucide-react";

export function MobileSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="sm" className="w-full gap-2 mb-4 bg-transparent">
            <TrendingUp className="h-4 w-4" />
            Communities & Trending
            <ChevronUp className="h-4 w-4 ml-auto" />
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[80vh]">
          <SheetHeader className="hidden">
            <SheetTitle>menu</SheetTitle>
            <SheetDescription>menu</SheetDescription>
          </SheetHeader>
          <div className="space-y-4 py-4">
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
                  <div className="h-8 w-8 bg-secondary/10 rounded-full flex items-center justify-center">
                    <span className="text-xs font-semibold text-secondary">RC</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">React Community</p>
                    <p className="text-xs text-muted-foreground">856 members</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer">
                  <div className="h-8 w-8 bg-accent/10 rounded-full flex items-center justify-center">
                    <span className="text-xs font-semibold text-accent">WD</span>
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
        </SheetContent>
      </Sheet>
    </div>
  );
}
