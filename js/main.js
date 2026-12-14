(function () {
  "use strict";

  /* ------------------------------------------------------------------
     1. Theme Persistence (Light / Night Canopy Dark Mode)
     ------------------------------------------------------------------ */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("margas-theme");
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const toggle = document.querySelector("[data-theme-toggle]");
    if (toggle) {
      toggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
      toggle.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  document.addEventListener("DOMContentLoaded", function () {
    const themeToggle = document.querySelector("[data-theme-toggle]");
    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        localStorage.setItem("margas-theme", next);
        applyTheme(next);
      });
    }

    /* ------------------------------------------------------------------
       2. Mobile Navigation Drawer & Active Section Highlighting
       ------------------------------------------------------------------ */
    const menuToggle = document.querySelector("[data-menu-toggle]");
    const navLinks = document.querySelector("[data-nav-links]");
    if (menuToggle && navLinks) {
      menuToggle.addEventListener("click", function () {
        const open = navLinks.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(open));
      });

      navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          navLinks.classList.remove("is-open");
          menuToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    const sectionNavLinks = Array.from(
      document.querySelectorAll('[data-nav-links] a[href^="#"]')
    );
    const navSections = sectionNavLinks
      .map(function (link) {
        const hash = link.getAttribute("href");
        const section = hash ? document.querySelector(hash) : null;
        return section ? { link: link, hash: hash, section: section } : null;
      })
      .filter(Boolean);

    if (navSections.length > 0) {
      let scrollLockUntil = 0;
      let scrollRaf = 0;

      function setActiveNav(hash) {
        sectionNavLinks.forEach(function (link) {
          const isMatch = link.getAttribute("href") === hash;
          link.classList.toggle("active", isMatch);
          if (isMatch) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      }

      function updateActiveNavFromScroll() {
        scrollRaf = 0;
        if (Date.now() < scrollLockUntil) return;

        const atBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 24;

        if (atBottom) {
          setActiveNav(navSections[navSections.length - 1].hash);
          return;
        }

        let currentHash = navSections[0].hash;
        navSections.forEach(function (item) {
          if (item.section.getBoundingClientRect().top <= 140) {
            currentHash = item.hash;
          }
        });
        setActiveNav(currentHash);
      }

      sectionNavLinks.forEach(function (link) {
        link.addEventListener("click", function () {
          const hash = link.getAttribute("href");
          if (!hash) return;
          setActiveNav(hash);
          scrollLockUntil = Date.now() + 900;
        });
      });

      window.addEventListener("hashchange", function () {
        if (
          navSections.some(function (item) {
            return item.hash === window.location.hash;
          })
        ) {
          setActiveNav(window.location.hash);
          scrollLockUntil = Date.now() + 900;
        }
      });

      window.addEventListener(
        "scroll",
        function () {
          if (!scrollRaf) {
            scrollRaf = window.requestAnimationFrame(updateActiveNavFromScroll);
          }
        },
        { passive: true }
      );

      window.addEventListener("resize", updateActiveNavFromScroll, { passive: true });

      if (
        window.location.hash &&
        navSections.some(function (item) {
          return item.hash === window.location.hash;
        })
      ) {
        setActiveNav(window.location.hash);
        scrollLockUntil = Date.now() + 900;
      } else {
        updateActiveNavFromScroll();
      }
    }

    /* ------------------------------------------------------------------
       3. Nav Blog Count Badge
       ------------------------------------------------------------------ */
    const posts = Array.isArray(window.BLOG_POSTS) ? window.BLOG_POSTS : [];
    document.querySelectorAll("[data-post-count]").forEach(function (el) {
      el.textContent = String(posts.length);
    });

    /* ------------------------------------------------------------------
       4. Expandable Career Projects Toggle
       ------------------------------------------------------------------ */
    document.querySelectorAll("[data-expand-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const targetId = btn.getAttribute("data-expand-target");
        const panel = document.getElementById(targetId);
        if (!panel) return;
        const expanded = panel.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(expanded));
        btn.textContent = expanded
          ? btn.getAttribute("data-label-less")
          : btn.getAttribute("data-label-more");
      });
    });

    /* ------------------------------------------------------------------
       5. Homepage Latest Post Renderer (syncs from js/posts.js)
       ------------------------------------------------------------------ */
    const homeFeatured = document.getElementById("home-featured-post");
    if (homeFeatured && posts.length > 0) {
      const latest = posts[0];
      const tagsHtml = latest.tags
        .map(function (tag) {
          return '<span class="tag">' + escapeHtml(tag) + "</span>";
        })
        .join("");

      const specsHtml = (latest.highlights || [])
        .map(function (item) {
          return (
            "<li>" +
            '<span class="spec-key">' + escapeHtml(item.key) + "</span>" +
            '<span class="spec-val">' + escapeHtml(item.value) + "</span>" +
            "</li>"
          );
        })
        .join("");

      homeFeatured.innerHTML =
        "<div>" +
        '<div class="post-meta-row">' +
        '<span class="tag tag-accent">' + escapeHtml(latest.category) + "</span>" +
        "<span>" + escapeHtml(latest.dateLabel) + "</span>" +
        "<span>&middot;</span>" +
        "<span>" + escapeHtml(latest.readTime) + "</span>" +
        "</div>" +
        '<h3><a href="' + escapeAttr(latest.url) + '">' + escapeHtml(latest.title) + "</a></h3>" +
        "<p>" + escapeHtml(latest.excerpt) + "</p>" +
        '<div class="post-tags">' + tagsHtml + "</div>" +
        "</div>" +
        '<div class="featured-post-aside">' +
        '<ul class="spec-list">' + specsHtml + "</ul>" +
        '<div style="margin-top: 20px; display: flex; flex-wrap: wrap; gap: 10px;">' +
        '<a class="btn btn-primary" href="' + escapeAttr(latest.url) + '">Read article &rarr;</a>' +
        '<a class="btn btn-secondary" href="blog/index.html">All entries</a>' +
        "</div>" +
        "</div>";
    }

    const homeRecent = document.getElementById("home-recent-posts");
    if (homeRecent && posts.length > 1) {
      homeRecent.innerHTML = posts
        .slice(1, 4)
        .map(function (post) {
          return (
            '<article class="recent-post-card">' +
            '<div class="post-meta-row" style="margin-bottom: 8px;">' +
            '<span class="tag tag-accent">' + escapeHtml(post.category) + "</span>" +
            "<span>" + escapeHtml(post.dateLabel) + "</span>" +
            "<span>&middot;</span>" +
            "<span>" + escapeHtml(post.readTime) + "</span>" +
            "</div>" +
            '<h3><a href="' + escapeAttr(post.url) + '">' + escapeHtml(post.title) + "</a></h3>" +
            "<p>" + escapeHtml(post.excerpt) + "</p>" +
            '<a class="read-more" href="' + escapeAttr(post.url) + '">Read entry &rarr;</a>' +
            "</article>"
          );
        })
        .join("");
    }

    /* ------------------------------------------------------------------
       6. Blog Archive Filter & Search (blog/index.html)
       ------------------------------------------------------------------ */
    const archiveContainer = document.getElementById("blog-archive-list");
    const tagFiltersEl = document.getElementById("blog-tag-filters");
    const searchInput = document.getElementById("blog-search");

    if (archiveContainer) {
      let activeTag = "All";
      let query = "";

      const allTags = ["All"];
      posts.forEach(function (post) {
        (post.tags || []).forEach(function (t) {
          if (allTags.indexOf(t) === -1) allTags.push(t);
        });
      });

      function renderFilters() {
        if (!tagFiltersEl) return;
        tagFiltersEl.innerHTML = allTags
          .map(function (tag) {
            const cls = tag === activeTag ? "filter-pill is-active" : "filter-pill";
            return (
              '<button type="button" class="' + cls + '" data-tag="' + escapeAttr(tag) + '">' +
              escapeHtml(tag) +
              "</button>"
            );
          })
          .join("");

        tagFiltersEl.querySelectorAll(".filter-pill").forEach(function (btn) {
          btn.addEventListener("click", function () {
            activeTag = btn.getAttribute("data-tag") || "All";
            renderFilters();
            renderArchive();
          });
        });
      }

      function resolveBlogUrl(url) {
        return url.replace(/^blog\//, "");
      }

      function renderArchive() {
        const filtered = posts.filter(function (post) {
          const matchesTag =
            activeTag === "All" || (post.tags || []).indexOf(activeTag) !== -1;
          const haystack = (
            post.title +
            " " +
            post.excerpt +
            " " +
            (post.tags || []).join(" ") +
            " " +
            (post.category || "")
          ).toLowerCase();
          const matchesQuery = !query || haystack.indexOf(query) !== -1;
          return matchesTag && matchesQuery;
        });

        if (filtered.length === 0) {
          archiveContainer.innerHTML =
            '<div class="empty-state">No entries match your filter yet. Try clearing the search or choosing <strong>All</strong>.</div>';
          return;
        }

        archiveContainer.innerHTML = filtered
          .map(function (post) {
            const postHref = resolveBlogUrl(post.url);
            const tagsHtml = (post.tags || [])
              .map(function (tag) {
                return '<span class="tag">' + escapeHtml(tag) + "</span>";
              })
              .join("");

            return (
              '<article class="post-card">' +
              '<div class="post-meta-row">' +
              '<span class="tag tag-accent">' + escapeHtml(post.category) + "</span>" +
              "<span>" + escapeHtml(post.dateLabel) + "</span>" +
              "<span>&middot;</span>" +
              "<span>" + escapeHtml(post.readTime) + "</span>" +
              "</div>" +
              '<h2><a href="' + escapeAttr(postHref) + '">' + escapeHtml(post.title) + "</a></h2>" +
              "<p>" + escapeHtml(post.excerpt) + "</p>" +
              '<div class="post-card-footer">' +
              '<div class="post-tags" style="margin-top: 0;">' + tagsHtml + "</div>" +
              '<a class="read-more" href="' + escapeAttr(postHref) + '">Read entry &rarr;</a>' +
              "</div>" +
              "</article>"
            );
          })
          .join("");
      }

      if (searchInput) {
        searchInput.addEventListener("input", function () {
          query = searchInput.value.trim().toLowerCase();
          renderArchive();
        });
      }

      renderFilters();
      renderArchive();
    }

    /* ------------------------------------------------------------------
       7. Blog Article Reading Progress & Scrollspy TOC
       ------------------------------------------------------------------ */
    const progressBar = document.getElementById("reading-progress");
    const articleBody = document.querySelector("[data-article-body]");

    if (progressBar && articleBody) {
      function updateProgress() {
        const rect = articleBody.getBoundingClientRect();
        const total = Math.max(1, articleBody.offsetHeight - window.innerHeight * 0.65);
        const scrolled = Math.min(Math.max(-rect.top, 0), total);
        progressBar.style.width = ((scrolled / total) * 100).toFixed(1) + "%";
      }

      window.addEventListener("scroll", updateProgress, { passive: true });
      window.addEventListener("resize", updateProgress, { passive: true });
      updateProgress();
    }

    const tocLinks = Array.from(document.querySelectorAll(".toc a[href^='#']"));
    if (tocLinks.length > 0 && "IntersectionObserver" in window) {
      const headings = tocLinks
        .map(function (link) {
          return document.querySelector(link.getAttribute("href"));
        })
        .filter(Boolean);

      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const id = "#" + entry.target.id;
              tocLinks.forEach(function (link) {
                link.classList.toggle("is-active", link.getAttribute("href") === id);
              });
            }
          });
        },
        { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
      );

      headings.forEach(function (h) {
        observer.observe(h);
      });
    }

    /* ------------------------------------------------------------------
       8. Click-to-Reveal Email (anti-scraper: assembled only on click)
       ------------------------------------------------------------------ */
    document.querySelectorAll("[data-connect-email]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const user = ["i", "margariti"].join("");
        const domain = ["gmail", "com"].join(".");
        const addr = user + "@" + domain;

        const link = document.createElement("a");
        link.href = "mai" + "lto:" + addr;
        link.textContent = addr;
        link.className = "email-revealed";

        btn.replaceWith(link);
        link.focus();
      });
    });
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }
})();
