import './Post.css';

function Post({post}) {
  console.log(post);
  const formatDate = (dateString) => {
    return new Intl.DateTimeFormat('uk-UA', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(new Date(dateString));
  };
  return (
    <div className="postWrapper">
      <span className='additionalInfo'>{ formatDate(post.created_at) }</span>
      <h2 className='postTitle'>{ post.title }</h2>
      <p className='postText'>{ post.content }</p>
      <span className='additionalInfo'>{ post.author_name }</span>
    </div>
  );
}

export default Post;