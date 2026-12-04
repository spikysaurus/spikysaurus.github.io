const grid = document.querySelector("#instagram-grid");

if (grid) {
  const posts = (grid.dataset.posts || "")
    .split(",")
    .map(url => url.trim())
    .filter(Boolean);

  posts.forEach(url => {
    const wrapper = document.createElement("div");
    const post = document.createElement("blockquote");

    post.className = "instagram-media";
    post.dataset.instgrmPermalink = url;
    post.dataset.instgrmVersion = "14";

    wrapper.append(post);
    grid.append(wrapper);
  });

  const instagramScript = document.createElement("script");
  instagramScript.src = "https://www.instagram.com/embed.js";
  instagramScript.async = true;
  document.body.append(instagramScript);

  new MutationObserver(() => {
    grid.querySelectorAll("iframe").forEach(iframe => {
      iframe.style.setProperty("width", "700px", "important");
      iframe.style.setProperty("max-width", "100%", "important");
    });
  }).observe(grid, { childList: true, subtree: true });
}
