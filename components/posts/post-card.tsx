"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Share, MoreHorizontal, Gift } from "lucide-react";
import { useState } from "react";

import { Post } from "types/post";
import { useAuthStore } from "@/store/authStore";
import { useModalStore } from "@/store/modalStore";
import { useComments } from "hooks/use-comments";

interface PostCardProps {
  post: Post;
  onPostClick?: (postId: number) => void;
}

export function PostCard({ post, onPostClick }: PostCardProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 50) + 1);
  const [showFullText, setShowFullText] = useState(false);
  const { user } = useAuthStore();
  const { openLogin } = useModalStore();

  const { data: comments = [] } = useComments(post.id);
  const latestComment = comments[0];

  const handleLike = () => {
    if (!user) return openLogin();

    setLiked(!liked);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  const handlePostClick = () => {
    if (!user) return openLogin();

    if (onPostClick) {
      onPostClick(post.id);
    }
  };

  const shouldTruncate = post.body.length > 150;
  const displayText = shouldTruncate && !showFullText ? post.body.substring(0, 150) + "..." : post.body;

  return (
    <Card className="w-full hover:shadow-md transition-shadow bg-white border border-gray-200">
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
        <div onClick={handlePostClick} className="cursor-pointer">
          <h3 className="font-semibold text-lg mb-2 text-balance leading-tight hover:text-blue-600 transition-colors text-gray-900">✨ {post.title} ✨</h3>
          <div className="text-gray-700 text-sm leading-relaxed">
            {displayText}
            {shouldTruncate && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowFullText(!showFullText);
                }}
                className="text-blue-600 hover:text-blue-700 ml-1 font-medium"
              >
                {showFullText ? "see less" : "...see more"}
              </button>
            )}
          </div>
        </div>

        <div className="relative rounded-lg overflow-hidden bg-gradient-to-br from-purple-600 to-blue-600 p-6 min-h-[250px]">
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
          <Button variant="ghost" size="sm" onClick={handleLike} className={`flex-1 gap-2 ${liked ? "text-blue-600" : "text-gray-600 hover:text-blue-600"}`}>
            <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
            <span className="hidden md:inline text-sm font-medium">Like</span>
          </Button>
          <Button variant="ghost" size="sm" onClick={handlePostClick} className="flex-1 gap-2 text-gray-600 hover:text-blue-600">
            <MessageCircle className="h-4 w-4" />
            <span className="hidden md:inline text-sm font-medium">Comment</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex-1 gap-2 text-gray-600 hover:text-blue-600">
            <Share className="h-4 w-4" />
            <span className="hidden md:inline text-sm font-medium">Share</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex-1 gap-2 text-gray-600 hover:text-blue-600">
            <Gift className="h-4 w-4" />
            <span className="hidden md:inline text-sm font-medium">Donate</span>
          </Button>
        </div>

        {latestComment && (
          <div className="bg-gray-50 rounded-lg p-3 mt-4">
            <div className="flex items-start gap-2">
              <Avatar className="h-8 w-8 flex-shrink-0">
                <AvatarImage src={`/placeholder-icon.png?height=32&width=32&text=${latestComment.name.charAt(0)}`} />
                <AvatarFallback className="bg-gray-200 text-gray-600 text-xs">{latestComment.name.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-sm text-gray-900">{latestComment.name}</p>
                  <span className="text-xs text-gray-500">1d</span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{latestComment.body}</p>
                <div className="flex items-center gap-4 mt-2">
                  <button className="text-xs text-gray-500 hover:text-blue-600 font-medium">Like</button>
                  <button className="text-xs text-gray-500 hover:text-blue-600 font-medium">Reply</button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center gap-3 pt-2">
          <Avatar className="h-8 w-8 flex-shrink-0">
            <AvatarImage src={user?.avatar || "/placeholder.svg?height=32&width=32"} alt={user?.name} />
            <AvatarFallback className="bg-blue-100 text-blue-600 text-xs">{user?.name?.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 bg-gray-100 rounded-full px-4 py-2">
            <input
              type="text"
              placeholder="Write your comment"
              className="w-full bg-transparent text-sm text-gray-700 placeholder-gray-500 border-none outline-none"
              onClick={handlePostClick}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
