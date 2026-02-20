import { useEffect, useState } from "react";
import axios from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  if (!user) return null;
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({
    title: "",
    content: "",
    tags: "",
    status: "draft",
  });

  const fetchPosts = async () => {
    const res = await axios.get("/posts");
    setPosts(res.data.posts);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();

    await axios.post("/posts", {
      ...form,
      tags: form.tags.split(",").map((t) => t.trim()),
    });

    setForm({ title: "", content: "", tags: "", status: "draft" });
    fetchPosts();
  };

  const handleDelete = async (id) => {
    await axios.delete(`/posts/${id}`);
    fetchPosts();
  };

  return (
    <div className="p-6">
      {(user.role === "writer" || user.role === "admin") && (
        <form onSubmit={handleCreate} className="mb-6 space-y-3">
          <input
            placeholder="Title"
            className="border p-2 w-full"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <textarea
            placeholder="Content"
            className="border p-2 w-full"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
          />
          <input
            placeholder="Tags (comma separated)"
            className="border p-2 w-full"
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
          />
          <select
            className="border p-2 w-full"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
          <button className="bg-black text-white p-2">
            Create Post
          </button>
        </form>
      )}

      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post._id} className="border p-4 rounded">
            <h2 className="font-bold">{post.title}</h2>
            <p>{post.content.substring(0, 100)}...</p>

            {(user.role === "admin" ||
              user._id === post.author?._id) && (
              <button
                onClick={() => handleDelete(post._id)}
                className="text-red-500 mt-2"
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;