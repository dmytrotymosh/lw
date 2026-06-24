import PostPreview from "../PostPreview/PostPreview";
import { useState, useEffect } from "react";
import AddPostForm from "../AddPostForm/AddPostForm";
import './PostList.css';

function PostsList({posts}) {
  return (
    <>
      <div>
        <ul className="postListWrapper">
          {posts.map((post) => (
            <li key={post.id}>
              <PostPreview post={post} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default PostsList;