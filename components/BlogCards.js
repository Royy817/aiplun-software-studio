import SwipeRail from './SwipeRail';
import { posts } from '../lib/posts';
export default function BlogCards({limit,swipe=false,items}){const sortedPosts=items||[...posts].sort((a,b)=>b.date.localeCompare(a.date));const visiblePosts=limit?sortedPosts.slice(0,limit):sortedPosts;const cards=visiblePosts.map(post=><a className="blog-card" key={post.slug} href={'/blog/'+post.slug}><div className="blog-card-meta"><span>{post.category}</span><time dateTime={post.date}>{post.date.replaceAll('-', '.')}</time></div><h3>{post.title}</h3><p>{post.description}</p><span className="blog-read">{post.category === '企業のAI活用事例' ? '企業の活用事例を読む ↗' : '記事を読む ↗'}</span></a>);
return swipe ? <SwipeRail id="journal-track" label="記事" className="blog-cards">{cards}</SwipeRail> : <div className="blog-cards">{cards}</div>;
}
