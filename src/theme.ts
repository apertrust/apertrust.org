// The reader's theme, light or dark, one choice for every Apertrust site.
//
// The choice is a cookie on apertrust.org itself, so the website and the Guide
// (guide.apertrust.org) share it; elsewhere, as on localhost, it is the page's own. Until
// the reader picks one, the page follows the computer's setting. The page's data-theme
// carries it, which tokens.css colours by.

/** The cookie that holds the choice, "light" or "dark". */
export const themeCookie = "apertrust-theme";

/** Set data-theme before the page is drawn, so it never flashes the other theme: inlined
 * in each page's head, the website's layout and the Guide's ThemeProvider. */
export const themeScript = `(function () {
  var chosen = document.cookie.match(/(?:^|; )${themeCookie}=(light|dark)/);
  var dark = chosen ? chosen[1] === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
})();`;
