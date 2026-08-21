/**
 * ShopSphere Admin — Auto URL Generator
 *
 * MENU FORM:
 *   Type Title "Analytics"  → URL auto-fills as /analytics
 *   Type Title "My Reports" → URL auto-fills as /my-reports
 *
 * SUBMENU FORM:
 *   Type Title "Finance"    → URL auto-fills as /finance
 *   Type Title "Sales Data" → URL auto-fills as /sales-data
 *   (Exactly same behaviour as Menu form)
 *
 * Rules:
 *   - Manually type in URL field → auto-fill stops
 *   - Clear the URL field        → auto-fill resumes
 *   - Editing existing records   → does NOT override existing URL
 */

(function () {
  'use strict';

  /** Convert a title string to a clean URL slug */
  function toSlug(text) {
    return text
      .toLowerCase()
      .replace(/[''`]/g, '')           // remove apostrophes
      .replace(/[^a-z0-9\s-]/g, '')    // remove special chars
      .trim()
      .replace(/\s+/g, '-')            // spaces → hyphens
      .replace(/-+/g, '-');            // collapse multiple hyphens
  }

  function init() {
    var titleField = document.getElementById('id_title');
    var urlField   = document.getElementById('id_url');

    // Works on BOTH Menu form and SubMenu form — both have id_title and id_url
    if (!titleField || !urlField) return;

    // If record already has a URL (editing), don't override it
    var userEdited = urlField.value.trim() !== '';

    // User manually typed in URL → stop auto-fill
    urlField.addEventListener('input', function () {
      userEdited = true;
    });

    // User cleared URL field → resume auto-fill
    urlField.addEventListener('keyup', function () {
      if (urlField.value.trim() === '') {
        userEdited = false;
      }
    });

    // Title typed → auto-fill URL
    titleField.addEventListener('input', function () {
      if (userEdited) return;
      var slug = toSlug(titleField.value);
      urlField.value = slug ? '/' + slug : '';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
