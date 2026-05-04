// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.artbyjane.co.nz",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.artbyjane.co.nz/","title_tag":"Award Winning Artist New Zealand | Art by Jane Riley","meta_description":"Original oil paintings, seascapes and landscape art New Zealand by award winning artist Jane Riley. New Zealand contemporary art and commissions available."},{"page_url":"https://www.artbyjane.co.nz/about-the-artist","title_tag":"Award Winning Artist New Zealand | Jane Riley Artworks","meta_description":"Discover award winning artist Jane Riley. New Zealand contemporary art inspired by Aoraki Mt Cook, seascapes and landscapes. Art commissions New Zealand welcomed."},{"page_url":"https://www.artbyjane.co.nz/awards-publishing","title_tag":"Award Winning Artist New Zealand | Awards Jane Riley","meta_description":"Explore awards and publishing history of New Zealand contemporary art painter Jane Riley. Exhibitions nationwide including Contemporary Art Kaikoura, Fluke Gallery."},{"page_url":"https://www.artbyjane.co.nz/virtualgallery","title_tag":"New Zealand Contemporary Art | Jane Riley Virtual Gallery","meta_description":"Browse Jane Riley artworks in the virtual gallery. New Zealand contemporary art including circular artworks, landscape art New Zealand and seascape paintings."},{"page_url":"https://www.artbyjane.co.nz/circular","title_tag":"Porthole Artworks, Round Art | Jane Riley Artworks","meta_description":"Circular mixed media and oil paintings New Zealand featuring Mt Cook, Kaikoura landscapes and sea life. Unique round art and porthole artworks by Jane Riley."},{"page_url":"https://www.artbyjane.co.nz/landscapes","title_tag":"Landscape Art New Zealand | Jane Riley Artworks","meta_description":"Landscape art New Zealand inspired by Aoraki Mt Cook and Southern Alps. Original oil paintings New Zealand featuring mountains, rivers and Aurora skyscapes."},{"page_url":"https://www.artbyjane.co.nz/skyscapes","title_tag":"New Zealand Contemporary Art | Skyscapes by Jane","meta_description":"Atmospheric skyscapes and landscape art New Zealand in vibrant oils by Jane Riley. Aurora, Hokitika Gorge, Kaikoura dawns and Mt Cook sky paintings."},{"page_url":"https://www.artbyjane.co.nz/portholes","title_tag":"Porthole Artworks, Albatross Art | Jane Riley","meta_description":"Ocean porthole artworks with sealife, turtles, dolphins, whales and albatross art. Original mixed media and oil paintings New Zealand by Jane Riley."},{"page_url":"https://www.artbyjane.co.nz/blog","title_tag":"New Zealand Contemporary Art | Art By Jane Blog","meta_description":"News from award winning artist New Zealand Jane Riley. Exhibitions, Fluke Gallery Kaikoura, new landscape and seascape paintings, and art commissions updates."}],"keywords":["award winning artist new zealand","jane riley artworks","new zealand contemporary art","oil paintings new zealand","landscape art new zealand","seascape paintings new zealand","art commissions new zealand","whale art","mt cook","aoraki","contemporary art kaikoura","fluke gallery","porthole artworks","round art","albatross art","sealife","turtles","seals","dolphins","mountain art"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.artbyjane.co.nz/#organization",
  "name": "Art by Jane",
  "url": "https://www.artbyjane.co.nz/",
  "description": "Art by Jane showcases original oil and mixed media paintings by award-winning New Zealand artist Jane Riley. Original artworks can be purchased in New Zealand currency by contacting the artist. Commissions and comments are welcomed.",
  "image": [
    "https://static.wixstatic.com/media/562d14_bdf6f6e891234bc6a182c604d8ec6f37~mv2.jpg/v1/fill/w_147,h_144,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/562d14_bdf6f6e891234bc6a182c604d8ec6f37~mv2.jpg",
    "https://static.wixstatic.com/media/562d14_d5ca0113c3da466e8511d6d5bdc28b1a.jpg/v1/fill/w_147,h_85,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/562d14_d5ca0113c3da466e8511d6d5bdc28b1a.jpg",
    "https://static.wixstatic.com/media/562d14_6e933fa9ad424bb0a71d41da206d36ee~mv2.jpg/v1/fill/w_108,h_67,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/562d14_6e933fa9ad424bb0a71d41da206d36ee~mv2.jpg"
  ],
  "sameAs": [
    "https://static.wixstatic.com/media/e316f544f9094143b9eac01f1f19e697.png/v1/fill/w_27,h_27,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/e316f544f9094143b9eac01f1f19e697.png"
  ],
  "founder": {
    "@type": "Person",
    "name": "Jane Riley",
    "description": "Jane Riley is an award-winning New Zealand artist whose artworks depict the beauty she sees and feels, interpreted with tremendous energy, passion and flair onto canvas. Her work reflects a deep love of the natural environment, strongly influenced by her roots in Fox Glacier beneath the Southern Alps.",
    "jobTitle": "Artist",
    "url": "https://www.artbyjane.co.nz/about-the-artist"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
