// Shared site settings. The weekly agent and Jermel edit only this block.
const SITE = {
  name: "PourMath",
  // Paste your Amazon Associates tag here once approved, e.g. "pourmath-20". Empty = plain links.
  amazonTag: ""
};

{
  // Gear links: <a data-amz="search words">. Builds an Amazon search link, tagged when a tag is set.
  for (const a of document.querySelectorAll("a[data-amz]")) {
    const q = encodeURIComponent(a.dataset.amz);
    a.href = "https://www.amazon.com/s?k=" + q + (SITE.amazonTag ? "&tag=" + encodeURIComponent(SITE.amazonTag) : "");
    a.rel = "sponsored noopener";
    a.target = "_blank";
  }
  const y = document.getElementById("yr");
  if (y) y.textContent = new Date().getFullYear();
}
