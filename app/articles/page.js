import Link from "next/link"
export default function ArticlesPage() {
  return(
    <div>
      <h2>Articles Page</h2>
      <Link href="/posts">
        <button>Take me to the posts page</button>
      </Link>
    </div>
  );
};