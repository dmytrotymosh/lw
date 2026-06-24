import './Comment.css';

function Comment({comment}) {
  console.log(comment);
  const formatDate = (dateString) => {
    return new Intl.DateTimeFormat('uk-UA', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(new Date(dateString));
  };
  return (
    <div className="commentWrapper">
      <span className='additionalInfo'>{ comment.author_name }</span>
      <p className='commentText'>{ comment.content }</p>
      <span className='additionalInfo'>{ formatDate(comment.created_at) }</span>
    </div>
  );
}

export default Comment;