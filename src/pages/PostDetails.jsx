import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";
import CommentSection from "../components/CommentSection";

const PostDetails = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  const fetchPost = async () => {
    const res = await axios.get(`/posts/${id}`);
    setPost(res.data);
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  if (!post) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="mb-4">{post.content}</p>

      <CommentSection postId={id} />
    </div>
  );
};

export default PostDetails;