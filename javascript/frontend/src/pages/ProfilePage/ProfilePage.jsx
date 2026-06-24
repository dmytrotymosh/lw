import { useState, useEffect } from "react";
import { getPosts } from "../../api/post";
import { getPost } from "../../api/post";
import AddPostForm from "../../components/AddPostForm/AddPostForm"
import PostsList from "../../components/PostList/PostList";
import { useAuth } from "../../contexts/AuthContext";
import { getUserPosts } from "../../api/user";
import './ProfilePage.css';

function ProfilePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isFetchingError, setIsFetchingError] = useState(false);
  const [posts, setPosts] = useState([]);

  const { user, loading } = useAuth();

  useEffect(() => {
    if (!user) return;

    async function getData() {
      try {
        const data = await getUserPosts(user.id);
        setPosts(data);
      } catch {
        setIsFetchingError(true);
      } finally {
        setIsLoading(false);
      }
    }

    getData();
  }, [user]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <div>Not authorized</div>;
  }

  const handleCreate = async (id) => {
    try {
      const createdPost = await getPost(id);
      console.log(createdPost);
      setPosts((prev) => [
        ...prev,
        createdPost
      ]);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <>
      <h1>Профіль</h1>
      <h2>Ваші дані</h2>
      <table className="userInfo">
        <tr>
          <td>
            Ім'я
          </td>
          <td>
            {user.name}
          </td>
        </tr>
        <tr>
          <td>
            Пошта
          </td>
          <td>
            {user.email}
          </td>
        </tr>
      </table>
      <h2>Ваші пости</h2>
      <AddPostForm onCreate={handleCreate} />
      <PostsList posts={posts} />
    </>
  )
}

export default ProfilePage;