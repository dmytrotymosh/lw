import './PostPreview.css';
import { Link } from 'react-router-dom';

function PostPreview({post}) {
  const formatDate = (dateString) => {
    return new Intl.DateTimeFormat('uk-UA', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(new Date(dateString));
  };
  return (
    <div className="postPreviewWrapper">
      <Link className="postPreviewTitle" to={`/post/${post.id}`}>
        {post.title}
      </Link>
      <p className='authorInfo'>Автор: { post.author_name }</p>
      <p className="contentPreview">{ `${post.content.slice(0, 150)}...` }</p>
      <span>{ formatDate(post.created_at) }</span>
    </div>
  );
}

export default PostPreview;