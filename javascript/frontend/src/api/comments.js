export const getCommentsToPost = async (id) => {
  console.log(id);
  const response = await fetch(
    `http://localhost:3000/post/${id}/comments`, {
      method: 'GET',
    }
  );
  if (!response.ok) {
    throw new Error('Failed to fetch data');
  }
  return response.json();
}

export const getComment = async (id) => {
  console.log(id);
  const response = await fetch(
    `http://localhost:3000/comment/${id}`, {
      method: 'GET',
    }
  );
  if (!response.ok) {
    throw new Error('Failed to fetch data');
  }
  return response.json();
}

export const createComment = async (data) => {
  console.log(data);
  const response = await fetch(
    'http://localhost:3000/comment/',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify(data)
    }
  );
  const responseData = response.json();
  if (!response.ok) {
    console.error(responseData);
    throw new Error('Failed to add comment');
  }
  return responseData;
}