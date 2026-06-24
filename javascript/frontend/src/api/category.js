export const getCategories = async () => {
  const response = await fetch(
    'http://localhost:3000/category/', {
      method: 'GET'
    }
  );
  if (!response.ok) {
    throw new Error('Failed to fetch data');
  }
  return response.json();
}

export const getCategory = async (id) => {
  console.log(id);
  const response = await fetch(
    `http://localhost:3000/category/${id}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Failed to fetch data');
  }
  return response.json();
}

export const createCategory = async (name) => {
  const response = await fetch(
    'http://localhost:3000/category/', 
    {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({
        name: name,
      }),
    }
  );
  if (!response.ok) {
    console.log(await response.json());
    throw new Error('Failed to create category');
  }
  return response.json();
}

export const updateCategory = async (id, name) => {
  const response = await fetch(
    `http://localhost:3000/category/${id}`, 
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({
        name: name,
      })
    }
  );
  if (!response.ok) {
    console.log(response.json());
    throw new Error('Failed to update category');
  }
  return response.json();
}

export const deleteCategory = async (id) => {
  const response = await fetch(
    `http://localhost:3000/category/${id}`,
    {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
    }
  );
  if (!response.ok) {
    throw new Error('Failed to delete category');
  }
}