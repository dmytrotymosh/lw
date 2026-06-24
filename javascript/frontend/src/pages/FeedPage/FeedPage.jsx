import { useState, useEffect, useMemo } from "react";
import { getFeedPosts } from "../../api/user";
import { useAuth } from "../../contexts/AuthContext";
import { getCategories } from "../../api/category";
import PostsList from "../../components/PostList/PostList";
import './FeedPage.css';

function FeedPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isFetchingError, setIsFetchingError] = useState(false);
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const { user } = useAuth();
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await getCategories();
        console.log(data);
        setCategories(data);
      } catch {
        alert('Не вдалося завантажити категорії');
      }
    };
    loadCategories();
  }, []);
  useEffect(() => {
    if (!user) return;
    async function getData() {
      try {
        console.log(`Making request to get data of user with id=${user.id}`)
        const data = await getFeedPosts(user.id);
        console.log(data);
        setPosts(data);
      } catch(error) {
        setIsFetchingError(true);
      } finally {
        setIsLoading(false);
      }
    }
    getData();
  }, [user]);
  const foundPosts = useMemo(() => {
    return posts
      .filter(post =>
        post.title.toLowerCase().includes(search.toLowerCase())
      )
      .filter(post =>
        category === '' ? true : post.category_id == category
      );
  }, [posts, search, category]);
  console.log(foundPosts);
  return (
    <>
      <h1>Стрічка</h1>
      <form className="feedPageForm">
        <input 
          value={search}
          onChange={e => setSearch(e.target.value)}
          type="text"
          name="search"
          id="search"
          placeholder="Пошук статей" />
        <select
          value={category}
          onChange={(e) => {
            console.log(e.target.value);
            setCategory(e.target.value);
          }}
          disabled={!categories.length}
        >
          <option value="">Без категорії</option>
          {categories.map((category) => (
            <option
              key={category.id}
              value={category.id}
            >
              {category.name}
            </option>
          ))}
        </select>
      </form>
      <PostsList posts={foundPosts} />
    </>
  );
}

export default FeedPage;