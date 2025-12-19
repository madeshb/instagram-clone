import React, { useState } from "react";
import Post from "./Post";
import postsData from "../data/posts";

function Feed() {
  const [posts] = useState(postsData);

  return (
    <div className="feed">
      {posts.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}

export default Feed;
