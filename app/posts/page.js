import Todo from "../components/todo";
import Link from "next/link";
export default async function PostsPage() {
  const response= await fetch(
      "https://jsonplaceholder.typicode.com/posts",
      {
        next: {
          revalidate:120,
        },
      });
  const posts = await response.json();
  const postsJSX = posts.map((post)=> {
    return(
      <Link href={`/posts/${post.id}`} style={{ width:"70%"}}>
        <div style={{
          width:"100%",
          background: "yellow", 
          border:"10px", 
          borderRadius: "10px",
          marginTop: "20px"
        }}>
          <h1>{post.title}</h1>
          <p>{post.body}</p>
        </div>
      </Link>

    );
  });
  return(
    <div>
      <h1>Posts Page</h1>
      <div style={{display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center"}}>{postsJSX}</div>
      {/* <h2>{todo.title}</h2> */}
      {/* <div>
        <Todo/>
      </div> */}
    </div>
  )
}