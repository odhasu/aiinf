import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const outputRoot = path.resolve(
  "public/sites/10sorlabs-com-87ca0661/root-8a5edab2",
);

const assets = [
  { path: "images/logo.png", url: "https://cdn.shopify.com/s/files/1/0986/7041/2113/files/logo_variation_2_transparent_inverted_153a78a6-2cbf-416f-8bf9-8e2779c664c6.png?v=1776956398" },
  { path: "images/og-logo.png", url: "https://10sorlabs.com/cdn/shop/files/logo_variation_2.png?v=1776956970" },
  { path: "images/carousel-selfie-31.webp", url: "https://10sorlabs.com/cdn/shop/files/ai-influencer-instagram-selfie31.webp?v=1780419329&width=600" },
  { path: "images/carousel-selfie-35.webp", url: "https://10sorlabs.com/cdn/shop/files/ai-influencer-instagram-selfie35.webp?v=1781259723&width=600" },
  { path: "images/carousel-selfie-20.webp", url: "https://10sorlabs.com/cdn/shop/files/ai-influencer-instagram-selfie20.webp?v=1780419329&width=600" },
  { path: "images/carousel-selfie-28.webp", url: "https://10sorlabs.com/cdn/shop/files/ai-influencer-instagram-selfie28.webp?v=1780419329&width=600" },
  { path: "images/carousel-selfie-27.webp", url: "https://10sorlabs.com/cdn/shop/files/ai-influencer-instagram-selfie27.webp?v=1780419330&width=600" },
  { path: "images/carousel-selfie-21.webp", url: "https://10sorlabs.com/cdn/shop/files/ai-influencer-instagram-selfie21.webp?v=1780419329&width=600" },
  { path: "images/skin-before.webp", url: "https://10sorlabs.com/cdn/shop/files/10sorlabs_compare_before_0ece109e-7917-4d43-93f3-044af17c6d16.webp?v=1781540259&width=800" },
  { path: "images/skin-after.webp", url: "https://10sorlabs.com/cdn/shop/files/10sorlabs_compare_after_592c8368-464b-46a0-87f4-96ba01823e51.webp?v=1781540261&width=800" },
  { path: "images/faceswap-after.webp", url: "https://10sorlabs.com/cdn/shop/files/10sorlabs_faceswap_after.webp?v=1781636742&width=800" },
  { path: "images/faceswap-before.webp", url: "https://10sorlabs.com/cdn/shop/files/10sorlabs_faceswap_before.webp?v=1781636740&width=800" },
  { path: "images/growth-playbooks.png", url: "https://10sorlabs.com/cdn/shop/files/ChatGPT_Image_Apr_21_2026_06_06_30_PM.png?v=1776787607&width=640" },
  { path: "images/use-case-account-2.webp", url: "https://10sorlabs.com/cdn/shop/files/10sorlabs_influencer_account_2.webp?v=1781908827&width=600" },
  { path: "images/use-case-account-3.webp", url: "https://10sorlabs.com/cdn/shop/files/10sorlabs_influencer_account_3.webp?v=1781908827&width=600" },
  { path: "images/testimonial-discord.webp", url: "https://10sorlabs.com/cdn/shop/files/testimonial-08-ai-discord-message.webp?v=1781210764&width=800" },
  { path: "images/testimonial-instagram.webp", url: "https://10sorlabs.com/cdn/shop/files/testimonial-06-ai-instagram-ofm.webp?v=1779385891&width=800" },
  { path: "images/testimonial-marketing.webp", url: "https://10sorlabs.com/cdn/shop/files/testimonial-08-ai-marketing.webp?v=1779385890&width=800" },
  { path: "images/testimonial-review.webp", url: "https://10sorlabs.com/cdn/shop/files/aigirlmethods_reviews_5_copy.webp?v=1772297604&width=800" },
  { path: "images/toolkit-package.webp", url: "https://10sorlabs.com/cdn/shop/files/10sorlabs_toolkit_package_81f41bae-178a-4b96-9238-d46fe55890c4.webp?v=1781633142&width=900" },
  { path: "videos/hero.webm", url: "https://cdn.shopify.com/videos/c/o/v/dec52c0f7cd741c1baf9d7c9f4c28f94.webm" },
  { path: "videos/hero-fallback.webm", url: "https://cdn.shopify.com/videos/c/o/v/b79cfcbc30ff4f6ab434c1e4a8160a6d.webm" },
  { path: "videos/carousel-main.webm", url: "https://cdn.shopify.com/videos/c/o/v/e69bc8bf315547b186463212d99242c8.webm" },
  { path: "videos/carousel-2.webm", url: "https://cdn.shopify.com/videos/c/o/v/b4241f366eb744f2878defd05f6f5444.webm" },
  { path: "videos/carousel-3.webm", url: "https://cdn.shopify.com/videos/c/o/v/2edd4c29591f4c6aa7f415238ac0504f.webm" },
  { path: "videos/carousel-4.webm", url: "https://cdn.shopify.com/videos/c/o/v/24094f01a9db4b189a41b706c00a6a09.webm" },
  { path: "videos/carousel-5.webm", url: "https://cdn.shopify.com/videos/c/o/v/2044b6e6b7b841abb461370b26df3ea7.webm" },
  { path: "videos/motion-after.mp4", url: "https://cdn.shopify.com/videos/c/o/v/2173175d48374701a85c58fbaf91e92d.mp4" },
  { path: "videos/motion-before.mp4", url: "https://cdn.shopify.com/videos/c/o/v/d32a20c0b6854c4296e2737874274a5f.mp4" },
  { path: "videos/tutorials.webm", url: "https://cdn.shopify.com/videos/c/o/v/10a60f7825f54fa493a6e6b5fba7285e.webm" },
  { path: "videos/use-case-1.webm", url: "https://cdn.shopify.com/videos/c/o/v/6a73624b6a5b4d17a800c22e13a6be24.webm" },
  { path: "videos/use-case-2.webm", url: "https://cdn.shopify.com/videos/c/o/v/c35bcb9e372340709624f7d0f42dbf60.webm" },
  { path: "fonts/inter-400.woff2", url: "https://10sorlabs.com/cdn/fonts/inter/inter_n4.b2a3f24c19b4de56e8871f609e73ca7f6d2e2bb9.woff2" },
  { path: "fonts/inter-500.woff2", url: "https://10sorlabs.com/cdn/fonts/inter/inter_n5.d7101d5e168594dd06f56f290dd759fba5431d97.woff2" },
  { path: "fonts/inter-700.woff2", url: "https://10sorlabs.com/cdn/fonts/inter/inter_n7.02711e6b374660cfc7915d1afc1c204e633421e4.woff2" },
  { path: "research-css/base.css", url: "https://10sorlabs.com/cdn/shop/t/1/assets/base.css?v=16049284227652606861777570413" },
  { path: "research-css/compiled.css", url: "https://10sorlabs.com/cdn/shop/t/1/compiled_assets/styles.css?v=94883605338772921401783362045" },
  { path: "research-css/pe-skin.css", url: "https://10sorlabs.com/cdn/shop/t/1/assets/pe-skin.css?v=5324239719166277771781955998" },
  { path: "research-css/overflow-list.css", url: "https://10sorlabs.com/cdn/shop/t/1/assets/overflow-list.css?v=168694168152117541881763319147" },
];

async function downloadAsset(asset) {
  const destination = path.join(outputRoot, asset.path);
  await mkdir(path.dirname(destination), { recursive: true });

  const response = await fetch(asset.url);
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}: ${asset.url}`);
  }

  const bytes = Buffer.from(await response.arrayBuffer());
  await writeFile(destination, bytes);
  return { ...asset, bytes: bytes.byteLength };
}

const downloaded = [];
const failures = [];

for (let index = 0; index < assets.length; index += 4) {
  const batch = assets.slice(index, index + 4);
  const results = await Promise.allSettled(batch.map(downloadAsset));

  results.forEach((result, resultIndex) => {
    if (result.status === "fulfilled") {
      downloaded.push(result.value);
      return;
    }

    failures.push({
      ...batch[resultIndex],
      error: result.reason instanceof Error ? result.reason.message : String(result.reason),
    });
  });
}

const paymentNames = [
  "american-express",
  "apple-pay",
  "bancontact",
  "blik",
  "google-pay",
  "ideal-wero",
  "klarna",
  "maestro",
  "mastercard",
  "mobilepay",
  "shop-pay",
  "union-pay",
  "usdc",
  "visa",
];

const sourceHtml = await fetch("https://10sorlabs.com/").then((response) => {
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}: https://10sorlabs.com/`);
  }
  return response.text();
});
const inlinePaymentSvgs = sourceHtml.match(
  /<svg class="pcf-payment-svg"[\s\S]*?<\/svg>/g,
) ?? [];

if (inlinePaymentSvgs.length < paymentNames.length) {
  failures.push({
    path: "images/payments",
    url: "https://10sorlabs.com/",
    error: `Expected ${paymentNames.length} payment SVGs, found ${inlinePaymentSvgs.length}.`,
  });
} else {
  await mkdir(path.join(outputRoot, "images/payments"), { recursive: true });
  for (let index = 0; index < paymentNames.length; index += 1) {
    const relativePath = `images/payments/${paymentNames[index]}.svg`;
    const svg = `${inlinePaymentSvgs[index]}\n`;
    await writeFile(path.join(outputRoot, relativePath), svg);
    downloaded.push({
      path: relativePath,
      url: "https://10sorlabs.com/ (inline SVG)",
      bytes: Buffer.byteLength(svg),
    });
  }
}

await writeFile(
  path.join(outputRoot, "asset-manifest.json"),
  `${JSON.stringify({ downloaded, failures }, null, 2)}\n`,
);

console.log(
  `Downloaded ${downloaded.length}/${assets.length + paymentNames.length} assets.`,
);
if (failures.length > 0) {
  console.error(JSON.stringify(failures, null, 2));
  process.exitCode = 1;
}
