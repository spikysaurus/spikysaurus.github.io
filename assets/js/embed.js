const grid=document.querySelector("#instagram-grid");
if(grid)JSON.parse(grid.dataset.posts||"[]").forEach(({title="Instagram post",post,image})=>{
  const card=document.createElement("article");
  card.className="instagram-card";

  const header=document.createElement("div");
  header.className="instagram-card__header";

  const label=document.createElement("span");
  label.className="instagram-card__label";
  label.textContent=title;

  const avatar=document.createElement("img");
  avatar.className="instagram-card__avatar";
  avatar.src="https://upload.wikimedia.org/wikipedia/commons/9/95/Instagram_logo_2022.svg";
  avatar.alt="Instagram";

  header.append(label,avatar);

  const previewLink=document.createElement("a");
  previewLink.className="instagram-card__preview-link";
  previewLink.href=post;
  previewLink.target="_blank";
  previewLink.rel="noopener noreferrer";
  previewLink.setAttribute("aria-label",`Open ${title} on Instagram`);

  const preview=document.createElement(image?"img":"div");
  preview.className=image?"instagram-card__image":"instagram-card__placeholder";
  if(image){preview.src=image;preview.alt=`Preview of ${title}`;preview.loading="lazy"}
  else preview.textContent="Post preview";

  previewLink.append(preview);
  card.append(header,previewLink);
  grid.append(card);
});
