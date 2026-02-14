import { client } from "@/sanity/lib/client";

export default async function BlogPage() {
  const posts = await client.fetch(`*[_type == "post"]`);

  return (
    <div>
      <h1>Blog</h1>

      {posts.map((post: any) => (
        <div key={post._id}>
          <h2>{post.title}</h2>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
}
