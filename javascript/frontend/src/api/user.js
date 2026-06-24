export const register = async (data) => {
  const response = await fetch(
    'http://localhost:3000/user/register',
    {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );
  if (!response.ok) {
    throw new Error('Failed to register');
  }
  return response.json();
}

export const login = async (data) => {
  const response = await fetch(
    'http://localhost:3000/user/login',
    {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );
  if (!response.ok) {
    throw new Error('Failed to login');
  }
  return response.json();
}

export const getProfile = async () => {
  const response = await fetch(
    'http://localhost:3000/user/me',
    {
      method: 'GET',
      headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
      }
    }
  );
  if (!response.ok) {
    console.error(response.json());
    throw new Error('Failed to get profile');
  }
  return response.json();
}

export const getUserPosts = async (id) => {
  console.log(`Making request to get posts of user ${id}`);
  const response = await fetch(
    `http://localhost:3000/user/${id}/posts`,
    {
      method: 'GET'
    }
  );
  if (!response.ok) {
    console.log(await response.json());
    throw new Error('Failed to fetch posts');
  }
  return response.json();
}

export const getFeedPosts = async (id) => {
  const response = await fetch(
    `http://localhost:3000/user/feed`,
    {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    }
  );
  if (!response.ok) {
    console.log(await response.json());
    throw new Error('Failed to fetch posts');
  }
  return response.json();
}