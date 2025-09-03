import { Metadata } from "next";
import { notFound } from "next/navigation";

import { PostDetailsClient } from "@/components/posts/post-details-client";
import { fetchPostById } from "api/post";
import { fetchUsers } from "api/user";
import { fetchCommentsByPostId } from "api/comment";

interface PostPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { id } = await params;
  const postId = Number.parseInt(id);

  console.log("postId", postId);

  if (isNaN(postId)) {
    return {
      title: "Post Not Found",
      description: "The requested post could not be found.",
    };
  }

  try {
    const [post, users] = await Promise.all([fetchPostById(postId), fetchUsers()]);

    if (!post) {
      return {
        title: "Post Not Found",
        description: "The requested post could not be found.",
      };
    }

    const user = users.find((u) => u.id === post.userId);
    const description = post.body.length > 160 ? `${post.body.substring(0, 157)}...` : post.body;

    return {
      title: `${post.title} | Social Platform`,
      description,
      authors: [{ name: user?.name || `User ${post.userId}` }],
      keywords: ["social media", "post", "discussion", "community", user?.name || "", ...post.title.split(" ").slice(0, 5)].filter(Boolean),
      alternates: {
        canonical: `/posts/${postId}`,
      },
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Error Loading Post",
      description: "An error occurred while loading the post.",
    };
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;
  const postId = Number.parseInt(id);

  console.log("postId", postId);

  if (isNaN(postId)) {
    notFound();
  }

  try {
    const [post, comments, users] = await Promise.all([fetchPostById(postId), fetchCommentsByPostId(postId), fetchUsers()]);

    if (!post) {
      notFound();
    }

    const postWithUser = {
      ...post,
      user: users.find((u) => u.id === post.userId),
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              headline: post.title,
              description: post.body.length > 160 ? `${post.body.substring(0, 157)}...` : post.body,
              author: {
                "@type": "Person",
                name: postWithUser.user?.name || `User ${post.userId}`,
              },
            }),
          }}
        />

        <PostDetailsClient initialPost={postWithUser} initialComments={comments} initialUsers={users} />
      </>
    );
  } catch (error) {
    console.error("Error loading post:", error);
    notFound();
  }
}
