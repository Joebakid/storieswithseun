import Link from "next/link";
export default function PostCard({ post }){
return (
<article className="card p-4">
<div className="flex items-center gap-2 mb-2">
{post.status === 'draft' && <span className="badge">Draft</span>}
<span className="text-xs text-gray-500">{new Date(post.createdAt).toLocaleDateString()}</span>
</div>
<h3 className="text-xl font-semibold mb-1">
<Link href={`/post/${post.slug}`} className="hover:underline">{post.title}</Link>
</h3>
<p className="text-gray-600 line-clamp-2">{post.excerpt}</p>
</article>
);
}