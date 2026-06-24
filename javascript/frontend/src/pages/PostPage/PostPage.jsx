import { useParams } from "react-router-dom";
import { getPost } from '../../api/post';
import { getCommentsToPost, getComment, createComment } from "../../api/comments";
import Post from "../../components/Post/Post";
import { useEffect, useState } from "react";
import Comment from "../../components/Comment/Comment";
import AddCommentForm from "../../components/AddCommentForm/AddCommentForm";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import './PostPage.css';

function PostPage() {
  const { user } = useAuth();
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const loadPost = async () => {
      try {
        const data = await getPost(id);
        setPost(data);
      } catch {
        alert('Не вдалося завантажити пост');
      }
    };
    const loadComments = async () => {
      try {
        const data = await getCommentsToPost(id);
        setComments(data);
      } catch {
        alert('Не вдалося завантажити коментарі')
      }
    }
    loadPost();
    loadComments();
  }, [id]);
  if (!post) {
    return <div>Завантаження...</div>;
  }

  const handleCreate = async (content) => {
    try {
      const createdId = await createComment({
        content: content,
        postId: id,
        authorId: user.id,
      });
      console.log(createdId);
      const createdComment = await getComment(createdId.id);
      console.log(createdComment);
      setComments((prev) => [
        ...prev,
        createdComment
      ]);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <>
      <button className="backButton" onClick={() => navigate(-1)}>Назад</button>
      <Post post={post} />
      <h3 className="commentsTitle">Обговорення</h3>
      {
      comments.length > 0
        ? (
            <ul className="commentsList">
              {comments.map((comment) => (
                <li key={comment.id}>
                  <Comment comment={comment} />
                </li>
              ))}
            </ul>
          )
        : <p className="noCommentsMessage">Немає коментарів</p>
    }
      <AddCommentForm onCreate={handleCreate} />
    </>
  );
}

export default PostPage;