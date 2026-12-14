// Resolve only known site content. Never copy arbitrary URL strings into the email.
export function leadSource(input, posts) {
  if (input.form === 'article') {
    const post = posts.find(p => p.slug === input.article);
    if (post) return {label:'ブログ', detail:post.title+'\nhttps://aiplun-studio.jp/blog/'+post.slug};
  }
  if (input.form === 'partner') return {label:'AI PARTNER'};
  if (input.form === 'home') return {label:'トップページ'};
  return {label:'Webサイト'};
}
