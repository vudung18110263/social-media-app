"use client";

import type React from "react";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageCircle, Send, Heart, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import { useAuthStore } from "@/store/authStore";
import { Comment } from "types/comment";

interface CommentsSectionProps {
  postId: number;
  comments: Comment[];
  onCommentAdded: (comment: Comment) => void;
}

export function CommentsSection({ postId, comments, onCommentAdded }: CommentsSectionProps) {
  const [newComment, setNewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [randomLikes, setRandomLikes] = useState<number | null>(null);
  const { user } = useAuthStore();

  useEffect(() => {
    setRandomLikes(Math.floor(Math.random() * 20) + 1);
  }, []);

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newComment.trim()) {
      toast.error("Error", {
        description: "Please enter a comment",
      });
      return;
    }

    if (!user) return;

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockComment: Comment = {
        id: Date.now(),
        postId: postId,
        name: user.name,
        email: user.email,
        body: newComment.trim(),
      };

      onCommentAdded(mockComment);
      setNewComment("");
      toast.success("Success", {
        description: "Comment added successfully!",
      });
    } catch (error) {
      toast.error("Error", {
        description: "Failed to add comment. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-0">
      <div>
        {comments.length === 0 ? (
          <div className="text-center py-8">
            <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">No comments yet</p>
            <p className="text-sm text-gray-400">Be the first to share your thoughts!</p>
          </div>
        ) : (
          <div className="space-y-4 py-4">
            {comments.map((comment, index) => (
              <div key={comment.id} className="flex items-start gap-3">
                <Avatar className="h-8 w-8 flex-shrink-0">
                  <AvatarImage src={`/placeholder-40x40.png?height=32&width=32&text=${comment.name.charAt(0)}`} alt={comment.name} />
                  <AvatarFallback className="bg-gray-200 text-gray-600 text-xs">{comment.name.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-sm text-gray-900">{comment.name}</p>
                    <span className="text-xs text-gray-500">{index === 0 ? "1d" : index === 1 ? "2d" : "3d"}</span>
                    <Button variant="ghost" size="sm" className="ml-auto p-1 h-auto text-gray-400 hover:text-gray-600">
                      <MoreHorizontal className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="bg-gray-100 rounded-2xl px-3 py-2 mb-2">
                    <p className="text-sm text-gray-700 leading-relaxed">{comment.body}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <button className="text-xs text-gray-500 hover:text-blue-600 font-medium flex items-center gap-1">
                      <Heart className="h-3 w-3" />
                      Like
                    </button>
                    <button className="text-xs text-gray-500 hover:text-blue-600 font-medium">Reply</button>
                    {index < 3 && (
                      <div className="flex items-center gap-1 ml-2">
                        <div className="flex items-center bg-white rounded-full px-2 py-1 border border-gray-200 shadow-sm">
                          <span className="text-xs">👍</span>
                          <span className="text-xs">❤️</span>
                          <span className="text-xs text-gray-600 ml-1">{randomLikes}</span>
                        </div>
                      </div>
                    )}
                  </div>
                  {index === comments.length - 1 && comments.length > 3 && (
                    <button className="text-xs text-gray-500 hover:text-blue-600 font-medium mt-2 flex items-center gap-1">
                      <span>↳</span>6 replies
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {user && (
        <div className="border-t border-gray-100 p-4">
          <form onSubmit={handleSubmitComment} className="flex items-start gap-3">
            <Avatar className="h-8 w-8 flex-shrink-0">
              <AvatarImage src={user.avatar || "/placeholder.svg?height=32&width=32"} alt={user.name} />
              <AvatarFallback className="bg-blue-100 text-blue-600 text-xs">{user.name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 bg-gray-100 rounded-full px-4 py-2 flex items-center gap-2">
              <input
                type="text"
                placeholder="Write your comment"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-500 border-none outline-none"
              />
              <div className="flex items-center gap-1">
                <Button
                  type="submit"
                  disabled={isSubmitting || !newComment.trim()}
                  variant="ghost"
                  size="sm"
                  className="p-1 h-auto text-blue-600 hover:text-blue-700 disabled:text-gray-400"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
