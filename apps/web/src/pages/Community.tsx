// apps/web/src/pages/Community.tsx
import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { uploadImage } from "../lib/uploadImage";
import GlassCard from "../components/GlassCard";
import GradientButton from "../components/GradientButton";
import SlideUp from "../components/SlideUp";

interface Post {
  id: string;
  content: string;
  images: string[];
  createdAt: string;
  userId: string;
  user: { id: string; name: string; avatarUrl: string | null };
  likeCount: number;
  likedByMe: boolean;
  comments: { id: string; content: string; user: { id: string; name: string } }[];
}

function Community() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [content, setContent] = useState("");
  const [pendingImages, setPendingImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadPosts(1);
  }, []);

  async function loadPosts(pageNum: number) {
    try {
      const data = await api.getPosts(pageNum);
      if (pageNum === 1) {
        setPosts(data);
      } else {
        setPosts((prev) => [...prev, ...data]);
      }
      setHasMore(data.length === 10); // pageSize is 10 on the backend
      setPage(pageNum);
    } catch (err) {
      console.log("Failed to load posts:", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleImageSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;

    setUploading(true);
    try {
      const urls = await Promise.all(Array.from(files).map((file) => uploadImage(file)));
      setPendingImages((prev) => [...prev, ...urls]);
    } catch (err) {
      console.log("Image upload failed:", err);
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (content.trim() === "") return;

    try {
      const newPost = await api.createPost(content, pendingImages);
      setPosts([newPost, ...posts]);
      setContent("");
      setPendingImages([]);
    } catch (err) {
      console.log("Failed to create post:", err);
    }
  }

  async function handleToggleLike(post: Post) {
    // Optimistic update — flip the UI instantly, before the network call finishes.
    setPosts((prev) =>
      prev.map((p) =>
        p.id === post.id
          ? { ...p, likedByMe: !p.likedByMe, likeCount: p.likeCount + (p.likedByMe ? -1 : 1) }
          : p
      )
    );

    try {
      if (post.likedByMe) {
        await api.unlikePost(post.id);
      } else {
        await api.likePost(post.id);
      }
    } catch (err) {
      console.log("Failed to toggle like:", err);
      loadPosts(1); // resync from server if something went wrong
    }
  }

  async function handleDelete(postId: string) {
    try {
      await api.deletePost(postId);
      setPosts((prev) => prev.filter((p) => p.id !== postId));
    } catch (err) {
      console.log("Failed to delete post:", err);
    }
  }

  return (
    <SlideUp>
      <div className="max-w-xl mx-auto mt-8 p-6">
        <h2 className="text-2xl font-bold font-display text-petal-900 mb-4 text-center">Community</h2>

        <GlassCard className="mb-6">
          <form onSubmit={handleSubmit}>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share your glow-up progress..."
              className="w-full border border-petal-200 rounded-lg p-3 mb-3 bg-white/70 focus:outline-none focus:ring-2 focus:ring-petal-400"
              rows={3}
            />
            <input type="file" accept="image/*" multiple onChange={handleImageSelect} className="mb-2" />
            {uploading && <p className="text-sm text-gray-400 mb-2">Uploading...</p>}
            {pendingImages.length > 0 && (
              <div className="flex gap-2 mb-3 flex-wrap">
                {pendingImages.map((url) => (
                  <img key={url} src={url} className="w-16 h-16 object-cover rounded-lg" />
                ))}
              </div>
            )}
            <GradientButton type="submit" className="w-full">
              Post
            </GradientButton>
          </form>
        </GlassCard>

        {loading ? (
          <p className="text-gray-400 text-center">Loading feed...</p>
        ) : (
          <>
            {posts.map((post) => (
              <PostCard key={post.id} post={post} onToggleLike={handleToggleLike} onDelete={handleDelete} />
            ))}
            {hasMore && (
              <button
                onClick={() => loadPosts(page + 1)}
                className="w-full text-petal-600 text-sm py-3"
              >
                Load more
              </button>
            )}
          </>
        )}
      </div>
    </SlideUp>
  );
}

// Separate component for a single post, kept in this same file for now to keep it simple.
function PostCard({
  post,
  onToggleLike,
  onDelete,
}: {
  post: Post;
  onToggleLike: (post: Post) => void;
  onDelete: (id: string) => void;
}) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState(post.comments);

  // We check ownership by comparing to the currently logged in user — a simple
  // way to do this without a global auth context is to just compare against
  // localStorage's saved email indirectly via the post's own data isn't enough,
  // so for now we rely on the backend's 404 response to silently block unauthorized deletes.

  async function handleAddComment() {
    if (commentText.trim() === "") return;
    try {
      const newComment = await api.addComment(post.id, commentText);
      setComments([...comments, newComment]);
      setCommentText("");
    } catch (err) {
      console.log("Failed to add comment:", err);
    }
  }

  return (
    <GlassCard className="mb-3">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-full bg-petal-100 overflow-hidden flex items-center justify-center text-sm">
          {post.user.avatarUrl ? <img src={post.user.avatarUrl} className="w-full h-full object-cover" /> : "🌸"}
        </div>
        <span className="font-medium text-gray-700 text-sm">{post.user.name}</span>
        <button onClick={() => onDelete(post.id)} className="ml-auto text-xs text-gray-300 hover:text-red-400">
          Delete
        </button>
      </div>

      <p className="text-gray-700 mb-2">{post.content}</p>

      {post.images.length > 0 && (
        <div className="flex gap-2 mb-2 flex-wrap">
          {post.images.map((url) => (
            <img key={url} src={url} className="w-24 h-24 object-cover rounded-lg" />
          ))}
        </div>
      )}

      <div className="flex gap-4 text-sm text-gray-500">
        <button onClick={() => onToggleLike(post)} className={post.likedByMe ? "text-petal-600" : ""}>
          {post.likedByMe ? "💗" : "🤍"} {post.likeCount}
        </button>
        <button onClick={() => setShowComments(!showComments)}>💬 {comments.length}</button>
      </div>

      {showComments && (
        <div className="mt-3 border-t border-petal-100 pt-3">
          {comments.map((c) => (
            <p key={c.id} className="text-sm mb-1">
              <span className="font-medium">{c.user.name}:</span> {c.content}
            </p>
          ))}
          <div className="flex gap-2 mt-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 border border-petal-200 rounded-lg p-2 text-sm"
            />
            <button onClick={handleAddComment} className="text-petal-600 text-sm">
              Send
            </button>
          </div>
        </div>
      )}
    </GlassCard>
  );
}

export default Community;