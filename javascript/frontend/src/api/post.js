export const getPosts = async () => {
  const response = await fetch(
    'http://localhost:3000/post/',
    {
      method: 'GET'
    }
  );
  if (!response.ok) {
    throw new Error('Failed to fetch posts');
  }
  return response.json();
}

export const getPost = async (id) => {
  const response = await fetch(
    `http://localhost:3000/post/${id}`,
    {
      method: 'GET'
    }
  );
  if (!response.ok) {
    console.log(response.json());
    throw new Error('Failed to fetch post');
  }
  return response.json();
}


export const createPost = async (data) => {
  const response = await fetch(
    'http://localhost:3000/post/',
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
    throw new Error('Failed to add post');
  }
  return responseData;
}