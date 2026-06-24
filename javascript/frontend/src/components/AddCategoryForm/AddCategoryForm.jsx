import { useState } from "react";
import { createCategory } from "../../api/category";
import './AddCategoryForm.css';

function AddCategoryForm({onCreate}) {
  const [name, setName] = useState('');
  const [errors, setErrors] = useState([]);
  const addCategoryHandler = async (event) => {
    event.preventDefault();
    const validationErrors = [];
    if (!name.trim()) {
      validationErrors.push(
        'Назва є обов\'язковою!'
      );
    }
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors([]);
    try {
      const response = await createCategory(name);
      setName('');
      onCreate(response.id);
    } catch(error) {
      console.log(error);
      setErrors([
        'Не вдалося створити категорію'
      ]);
    }
  }
  return (
    <>
      <form className="addCategoryForm" onSubmit={addCategoryHandler}>
        <input
          type="text"
          placeholder="Назва"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
          }}
        />
        <input
          type="submit"
          value="Створити категорію"
        />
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

export default AddCategoryForm;