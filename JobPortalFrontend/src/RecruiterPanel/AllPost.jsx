import React from "react";

const AllPosts = () => {
  const posts = [
    { id: 1, title: "React Developer", company: "TechCorp", type: "Remote" },
    {
      id: 2,
      title: "Backend Engineer",
      company: "DevHouse",
      type: "In-office",
    },
  ];

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <div key={post.id} className="p-4 border rounded-md bg-gray-50">
          <h3 className="font-semibold text-lg">{post.title}</h3>
          <p className="text-gray-700">
            {post.company} &bull; {post.type}
          </p>
        </div>
      ))}
    </div>
  );
};

export default AllPosts;
