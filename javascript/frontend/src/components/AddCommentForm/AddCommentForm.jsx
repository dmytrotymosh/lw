import { useState } from "react";
import { createComment } from "../../api/comments";
import './AddCommentForm.css';

function AddCommentForm({onCreate}) {
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState([]);
  const addCommentHandler = async (event) => {
    event.preventDefault();
    const validationErrors = [];
    if (!content.trim()) {
      validationErrors.push(
        'Назва є обов\'язковою!'
      );
    }
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors([]);
    onCreate(content);
    setContent('');
  }
  return (
    <>
      <form className="addCommentForm" onSubmit={addCommentHandler}>
        <input
          type="text"
          placeholder="Коментар"
          value={content}
          onChange={(event) => {
            setContent(event.target.value);
          }}
        />
        <input
          type="submit"
          value="Додати коментар"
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

export default AddCommentForm;