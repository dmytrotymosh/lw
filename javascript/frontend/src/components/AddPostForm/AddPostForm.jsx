import { useEffect, useState } from "react";
import { createPost } from "../../api/post";
import { getCategories } from "../../api/category";
import './AddPostForm.css';

function AddPostForm({onCreate}) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [errors, setErrors] = useState([]);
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
  const addPostHandler = async (event) => {
    event.preventDefault();
    const validationErrors = [];
    if (!title.trim()) {
      validationErrors.push(
        'Title is required'
      );
    }
    if (!content.trim()) {
      validationErrors.push(
        'Content is required'
      );
    }
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors([]);
    try {
      console.log(`Category id before sending ${category}`);
      const response = await createPost({
        title: title,
        content: content,
        categoryId: category == '' ? null : category,
      });
      console.log(response);
      setTitle('');
      setContent('');
      setCategory('');
      onCreate(response.id);
    } catch(error) {
      setErrors([
        'Не вдалося додати пост'
      ]);
    }
  }
  return (
    <>
      <form className="addPostForm" onSubmit={addPostHandler}>
        <input
          type="text"
          placeholder="Заголовок"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
          }}
        />
        <textarea
          type="text"
          placeholder="Текст посту"
          value={content}
          onChange={(event) => {
            setContent(event.target.value);
          }}
        >
        </textarea>
        <div className="formRow">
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
          <input
            type="submit"
            value="Створити пост"
          />
          </div>
      </form>
      {
        errors.map((error, index) => (
          <div key={index}>
            {error}
          </div>
        ))
      }
    </>
  )
}

export default AddPostForm;