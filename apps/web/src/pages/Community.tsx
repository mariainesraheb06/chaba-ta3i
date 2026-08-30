// apps/web/src/pages/Community.tsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { api } from "../lib/api";
import { uploadImage } from "../lib/uploadImage";
import GlassCard from "../components/GlassCard";
import NeonButton from "../components/NeonButton";
import SlideUp from "../components/SlideUp";
import ImageLightbox from "../components/ImageLightbox";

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
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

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
      setHasMore(data.length === 10);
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
      loadPosts(1);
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

  function handleUpdated(postId: string, newContent: string) {
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, content: newContent } : p)));
  }

  return (
    <SlideUp>
      <div className="max-w-xl mx-auto mt-8 p-6">
        <h2 className="text-2xl font-bold font-display text-petal-200 mb-4 text-center">Community</h2>

        <GlassCard className="mb-6">
          <form onSubmit={handleSubmit}>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share your glow-up progress..."
              className="w-full border border-white/10 rounded-lg p-3 mb-3 bg-white/5 text-gray-200 placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-petal-400/50"
              rows={3}
            />
            <input type="file" accept="image/*" multiple onChange={handleImageSelect} className="mb-2 text-gray-400 text-sm" />
            {uploading && <p className="text-sm text-gray-400 mb-2">Uploading...</p>}
            {pendingImages.length > 0 && (
              <div className="flex gap-2 mb-3 flex-wrap">
                {pendingImages.map((url) => (
                  <img key={url} src={url} className="w-16 h-16 object-cover rounded-lg" />
                ))}
              </div>
            )}
            <NeonButton type="submit" className="w-full">
              Post
            </NeonButton>
          </form>
        </GlassCard>

        {loading ? (
          <p className="text-gray-400 text-center">Loading feed...</p>
        ) : posts.length === 0 ? (
          <p className="text-gray-400 text-center py-8">Your community is waiting for you. 🌸</p>
        ) : (
          <>
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onToggleLike={handleToggleLike}
                onDelete={handleDelete}
                onUpdated={handleUpdated}
                onImageClick={setLightboxImage}
              />
            ))}
            {hasMore && (
              <button onClick={() => loadPosts(page + 1)} className="w-full text-petal-400 text-sm py-3">
                Load more
              </button>
            )}
          </>
        )}
      </div>

      <ImageLightbox imageUrl={lightboxImage} onClose={() => setLightboxImage(null)} />
    </SlideUp>
  );
}

function PostCard({
  post,
  onToggleLike,
  onDelete,
  onUpdated,
  onImageClick,
}: {
  post: Post;
  onToggleLike: (post: Post) => void;
  onDelete: (id: string) => void;
  onUpdated: (postId: string, newContent: string) => void;
  onImageClick: (url: string) => void;
}) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState(post.comments);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);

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

  async function handleSaveEdit() {
    try {
      await api.updatePost(post.id, editContent, post.images);
      onUpdated(post.id, editContent);
      setIsEditing(false);
    } catch (err) {
      console.log("Failed to update post:", err);
    }
  }

  return (
    <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
      <GlassCard className="mb-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-petal-600/20 overflow-hidden flex items-center justify-center text-sm">
            {post.user.avatarUrl ? <img src={post.user.avatarUrl} className="w-full h-full object-cover" /> : "🌸"}
          </div>
          <span className="font-medium text-gray-200 text-sm">{post.user.name}</span>
          <button onClick={() => setIsEditing(!isEditing)} className="ml-auto text-xs text-gray-500 hover:text-petal-300">
            Edit
          </button>
          <button onClick={() => onDelete(post.id)} className="text-xs text-gray-500 hover:text-red-400">
            Delete
          </button>
        </div>

        {isEditing ? (
          <div className="mb-2">
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="w-full border border-white/10 rounded-lg p-2 text-sm mb-2 bg-white/5 text-gray-200"
              rows={2}
            />
            <button onClick={handleSaveEdit} className="text-xs text-petal-300 font-medium">
              Save
            </button>
          </div>
        ) : (
          <p className="text-gray-300 mb-2">{post.content}</p>
        )}

        {post.images.length > 0 && (
          <div className="flex gap-2 mb-2 flex-wrap">
            {post.images.map((url) => (
              <img
                key={url}
                src={url}
                onClick={() => onImageClick(url)}
                className="w-24 h-24 object-cover rounded-lg cursor-pointer hover:opacity-90 transition"
              />
            ))}
          </div>
        )}

        <div className="flex gap-4 text-sm text-gray-500">
          <motion.button
            onClick={() => onToggleLike(post)}
            whileTap={{ scale: 1.3 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className={post.likedByMe ? "text-petal-400" : ""}
          >
            {post.likedByMe ? "💗" : "🤍"} {post.likeCount}
          </motion.button>
          <button onClick={() => setShowComments(!showComments)}>💬 {comments.length}</button>
        </div>

        {showComments && (
          <div className="mt-3 border-t border-white/10 pt-3">
            {comments.map((c) => (
              <p key={c.id} className="text-sm mb-1 text-gray-300">
                <span className="font-medium text-gray-100">{c.user.name}:</span> {c.content}
              </p>
            ))}
            <div className="flex gap-2 mt-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 border border-white/10 rounded-lg p-2 text-sm bg-white/5 text-gray-200 placeholder:text-gray-500"
              />
              <button onClick={handleAddComment} className="text-petal-300 text-sm">
                Send
              </button>
            </div>
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
}

export default Community;