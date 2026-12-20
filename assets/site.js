// Shared site settings. The weekly agent and Jermel edit only this block.
const SITE = {
  name: "PourMath",
  // Paste your Amazon Associates tag here once approved, e.g. "pourmath-20". Empty = plain links.
  amazonTag: "",
  // Supabase project "resin-tools". The publishable key is safe to ship in a web page;
  // the database rules decide what each signed-in person can read or write.
  supabaseUrl: "https://fcfaizkzgqhlxxcklges.supabase.co",
  supabaseKey: "sb_publishable_1Ckwim0VeiS9RJDTcVffLQ_-Yuf3a97",
  passPrice: "$5/month"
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
