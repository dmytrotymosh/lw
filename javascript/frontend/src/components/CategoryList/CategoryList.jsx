import Category from "../Category/Category";
import { getCategories, deleteCategory, getCategory, updateCategory } from "../../api/category";
import { useEffect, useState } from "react";
import AddCategoryForm from "../AddCategoryForm/AddCategoryForm";
import './CategoryList.css';

function CategoryList() {
  const [isLoading, setIsLoading] = useState(true);
  const [isFetchingError, setIsFetchingError] = useState(false);
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    async function getData() {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        setIsFetchingError(true);
      } finally {
        setIsLoading(false);
      }
    }
    getData();
  }, []);
  const handleUpdate = async (id, name) => {
    console.log('handleUpdate called');
    try {
      const updated = await updateCategory(id, name);
      console.log(updated);
      setCategories(prev =>
        prev.map(cat =>
          cat.id === id ? updated : cat
        )
      );
    } catch (e) {
      console.log(e);
    }
  };
  const handleDelete = async (id) => {
    try {
      await deleteCategory(id);
      console.log(id);
      setCategories(prev =>
        prev.filter(cat => cat.id !== id)
      );
    } catch (e) {
      console.log(e);
    }
  };
  const handleCreate = async (id) => {
    try {
      const createdCategory = await getCategory(id);
      console.log(createdCategory);
      setCategories((prev) => [
        ...prev,
        createdCategory
      ]);
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <>
      <h1>Категорії</h1>
      <AddCategoryForm onCreate={handleCreate} />
      {isLoading && <span>Завантажуємо дані...</span>}
      {isFetchingError && <span>Помилка завантаження :</span>}
      <div className="categoryList">
        {categories.map(category => (
          <Category
            key={category.id}
            category={category}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </>
  );
}

export default CategoryList;