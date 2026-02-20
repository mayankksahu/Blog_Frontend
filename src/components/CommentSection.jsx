import { useEffect, useState } from "react";
import axios from "../api/axios";
import { useAuth } from "../context/AuthContext";

const CommentSection = ({ postId }) => {
    const { user } = useAuth();
    const [comments, setComments] = useState([]);
    const [content, setContent] = useState("");

    const fetchComments = async () => {
        try {
            const res = await axios.get(`/posts/${postId}`);
            setComments(res.data.comments ?? []);
        } catch (error) {
            console.error("Failed to fetch comments");
        }
    };

    useEffect(() => {
        fetchComments();
    }, [postId]);

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!content.trim()) return;

        await axios.post("/comments", {
            content,
            postId,
        });

        setContent("");
        fetchComments();
    };

    const handleDelete = async (id) => {
        await axios.delete(`/comments/${id}`);
        fetchComments();
    };

    return (
        <div className="mt-6">
            <h3 className="text-lg font-bold mb-2">Comments</h3>

            {user && (
                <form onSubmit={handleAddComment} className="flex gap-2 mb-4">
                    <input
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Write a comment..."
                        className="border p-2 flex-1"
                    />
                    <button className="bg-black text-white px-4">Post</button>
                </form>
            )}

            <div className="space-y-2">
                {comments.map((c) => (
                    <div key={c._id} className="border p-2 rounded">
                        <p>{c.content}</p>
                        <div className="text-sm text-gray-500 flex justify-between">
                            <span>{c.user?.name || "User"}</span>
                            {user &&
                                (user._id === c.user?._id || user.role === "admin") && (
                                    <button
                                        onClick={() => handleDelete(c._id)}
                                        className="text-red-500"
                                    >
                                        Delete
                                    </button>
                                )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CommentSection;