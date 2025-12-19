import React from "react";

function Post({ post }) {
  return (
    <div className="post">
      <h4>{post.username}</h4>
      <img src={post.imageUrl} alt="post" />
      <p>{post.caption}</p>
    </div>
  );
}

export default Post;
