import { useState } from "react";
import "./Category.css";

function Category({ category, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(category.name);
  const handleSave = () => {
    if (value.trim() === "") return;
    onUpdate(category.id, value);
    console.log('onUpdate!');
    setIsEditing(false);
  };
  return (
    <div className="category-item">
      {isEditing ? (
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoFocus
        />
      ) : (
        <span className="category-name">
          {category.name}
        </span>
      )}
      <div className="category-actions">
        { isEditing ? (
          <>
          <button onClick={() => handleSave()}>
            Зберегти
          </button>
          <button onClick={() => { 
            setIsEditing(false);
            setValue(category.name);
          }}>
            Скасувати
          </button>
          </>
        ) : (
          <button onClick={() => setIsEditing(true)}>
            Редагувати
          </button>
        )}
        <button onClick={() => onDelete(category.id)}>
          Видалити
        </button>
      </div>
    </div>
  );
}

export default Category;