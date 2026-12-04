export const slugify = (text = "") =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const getCategoryPath = (itemOrSlug) => {
  if (!itemOrSlug) return "/shop";

  if (typeof itemOrSlug === "string") {
    const clean = itemOrSlug.replace(/^\/+/, "").replace(/^shop\/?/, "");
    return clean ? `/shop/${slugify(clean)}` : "/shop";
  }

  const slug = itemOrSlug.slug || slugify(itemOrSlug.name);
  return slug ? `/shop/${slug}` : "/shop";
};

export const getProductPath = (product) => {
  const id = product?._id || product?.id;
  return id ? `/product/${id}` : "/shop";
};

export const normalizeLink = (link = "/shop") => {
  if (!link || link === "/") return "/";
  if (link.startsWith("/shop")) return link;
  const clean = link.replace(/^\/+/, "");
  return `/shop/${clean}`;
};

export const getImageUrl = (image, apiUrl = "") => {
  const raw = typeof image === "string" ? image : image?.url || image?.path || "";
  if (!raw) return "/images/p1.webp";
  if (raw.startsWith("http") || raw.startsWith("/images/") || raw.startsWith("data:")) {
    return raw;
  }
  const base = apiUrl ? apiUrl.replace(/\/+$/, "") : "";
  const path = raw.replace(/^\/+/, "");
  return base ? `${base}/${path}` : `/${path}`;
};
