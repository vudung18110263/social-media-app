"use client";

import { useEffect, useState } from "react";
import { redirect, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft, Heart, MessageCircle, Share, MoreHorizontal, Gift } from "lucide-react";

import type { Post } from "types/post";
import { useAuthStore } from "@/store/authStore";
import type { User } from "types/user";
import type { Comment } from "types/comment";
import { CommentsSection } from "./comments-section";

interface PostDetailsClientProps {
  initialPost: Post & { user?: User };
  initialComments: Comment[];
  initialUsers: User[];
}

export function PostDetailsClient({ initialPost, initialComments, initialUsers }: PostDetailsClientProps) {
  const router = useRouter();
  const { user, hasHydrated } = useAuthStore();
  const [post] = useState(initialPost);
  const [comments, setComments] = useState(initialComments);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [showFullText, setShowFullText] = useState(false);

  useEffect(() => {
    setLikeCount(Math.floor(Math.random() * 50) + 1);
  }, []);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  const handleBack = () => {
    router.back();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.body.substring(0, 100) + "...",
          url: window.location.href,
        });
      } catch (error) {
        console.log("Error sharing:", error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const shouldTruncate = post.body.length > 150;
  const displayText = shouldTruncate && !showFullText ? post.body.substring(0, 150) + "..." : post.body;

  if (hasHydrated && !user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-50 border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 py-3 sm:py-4 flex items-center justify-between">
          <Button variant="ghost" onClick={handleBack} className="gap-2 hover:bg-gray-100">
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back</span>
          </Button>
          <h1 className="text-base sm:text-lg font-semibold text-gray-900">Post Details</h1>
          <div className="w-12 sm:w-16" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-4 sm:py-6">
        <div className="max-w-2xl mx-auto space-y-4 sm:space-y-6">
          <article>
            <Card className="w-full bg-white border border-gray-200 shadow-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={`/placeholder-40x40.png?height=40&width=40&text=${post.user?.name?.charAt(0) || "U"}`} alt="User avatar" />
                      <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">{post.user?.name?.charAt(0) || "U"}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-sm text-gray-900">{post.user?.name || `User ${post.userId}`}</p>
                      <p className="text-xs text-gray-500">Posted to Community • 5d</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-600">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-balance leading-tight text-gray-900">✨ {post.title} ✨</h3>
                  <div className="text-gray-700 text-sm leading-relaxed">
                    {displayText}
                    {shouldTruncate && (
                      <button onClick={() => setShowFullText(!showFullText)} className="text-blue-600 hover:text-blue-700 ml-1 font-medium">
                        {showFullText ? "see less" : "...see more"}
                      </button>
                    )}
                  </div>
                </div>

                <div className="relative rounded-lg overflow-hidden bg-gradient-to-br from-purple-600 to-blue-600 p-6 min-h-[300px] flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-4xl font-bold mb-2">QUIZ 06</div>
                    <div className="text-lg">Kiểm tra ngay!</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-1">
                    <div className="flex items-center">
                      <span className="text-lg">👍</span>
                      <span className="text-lg">❤️</span>
                      <span className="text-lg">👏</span>
                    </div>
                    <span className="text-sm text-gray-600 ml-2">{likeCount}</span>
                    <span className="text-gray-300 mx-2">•</span>
                    <span className="text-sm text-gray-600">{comments.length} comments</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLike}
                    className={`flex-1 gap-2 ${liked ? "text-blue-600" : "text-gray-600 hover:text-blue-600"}`}
                  >
                    <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
                    <span className="hidden md:inline text-sm font-medium">Like</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="flex-1 gap-2 text-gray-600 hover:text-blue-600">
                    <MessageCircle className="h-4 w-4" />
                    <span className="hidden md:inline text-sm font-medium">Comment</span>
                  </Button>
                  <Button variant="ghost" size="sm" onClick={handleShare} className="flex-1 gap-2 text-gray-600 hover:text-blue-600">
                    <Share className="h-4 w-4" />
                    <span className="hidden md:inline text-sm font-medium">Share</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="flex-1 gap-2 text-gray-600 hover:text-blue-600">
                    <Gift className="h-4 w-4" />
                    <span className="hidden md:inline text-sm font-medium">Donate</span>
                  </Button>
                </div>
                <section aria-label="Comments" className="bg-white">
                  <CommentsSection postId={post.id} comments={comments} onCommentAdded={(newComment) => setComments((prev) => [...prev, newComment])} />
                </section>
              </CardContent>
            </Card>
          </article>
        </div>
      </main>
    </div>
  );
}
