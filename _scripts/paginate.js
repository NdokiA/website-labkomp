/*
  splits lists into numbered pages.
  use the "rows" parameter of list.html
*/
{
  const itemSelector = ".portrait, .citation, .post-excerpt, .card";
  const lists = [];
  let lastQuery = "";

  // group items into visual rows (new row starts when item is not further right)
  const getRows = (items) => {
    const rows = [];
    let previous = Infinity;
    for (const item of items) {
      const left = item.getBoundingClientRect().left;
      if (left <= previous + 1) rows.push([]);
      rows[rows.length - 1].push(item);
      previous = left;
    }
    return rows;
  };

  const render = (list) => {
    const { element, nav, perPage } = list;
    // (skip items nested in other items, e.g. author portrait in blog post)
    const all = [...element.querySelectorAll(itemSelector)].filter(
      (item) => !item.parentElement.closest(itemSelector)
    );
    const headings = [...element.querySelectorAll(":scope > h3")];

    // show everything, so rows can be measured
    [...all, ...headings].forEach((el) => el.classList.remove("page-hidden"));

    // ignore items hidden by search
    const items = all.filter((item) => item.style.display !== "none");
    const rows = getRows(items);
    const pages = Math.max(1, Math.ceil(rows.length / perPage));
    list.page = Math.min(list.page, pages);

    // hide items that aren't on current page
    const start = (list.page - 1) * perPage;
    const shown = new Set(rows.slice(start, start + perPage).flat());
    items.forEach((item) =>
      item.classList.toggle("page-hidden", !shown.has(item))
    );

    // hide year headings that have no items on current page
    let heading = null;
    const used = new Set();
    for (const el of element.querySelectorAll(`:scope > h3, ${itemSelector}`)) {
      if (headings.includes(el)) heading = el;
      else if (shown.has(el)) used.add(heading);
    }
    headings.forEach((el) => el.classList.toggle("page-hidden", !used.has(el)));

    // make page number buttons
    nav.replaceChildren();
    for (let page = 1; pages > 1 && page <= pages; page++) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = page;
      button.setAttribute("aria-label", `Page ${page}`);
      if (page === list.page) button.setAttribute("aria-current", "page");
      button.addEventListener("click", () => {
        list.page = page;
        render(list);
        nav.children[page - 1].focus({ preventScroll: true });
        // go back to top of list if it is scrolled out of view
        if (element.getBoundingClientRect().top < 0) element.scrollIntoView();
      });
      nav.append(button);
    }
  };

  // after page loads
  window.addEventListener("load", () => {
    for (const element of document.querySelectorAll(".paginate")) {
      const nav = document.createElement("nav");
      nav.className = "page-numbers";
      nav.setAttribute("aria-label", "Pages");
      element.after(nav);
      const perPage = Math.max(1, parseInt(element.dataset.rows) || 1);
      lists.push({ element, nav, perPage, page: 1 });
    }
    lists.forEach(render);
  });

  // after search runs, go back to page 1 if search changed
  window.addEventListener("searchdone", ({ detail }) => {
    if (detail !== lastQuery) lists.forEach((list) => (list.page = 1));
    lastQuery = detail;
    lists.forEach(render);
  });

  // number of items per row can change with window width
  let width = window.innerWidth;
  window.addEventListener("resize", () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    lists.forEach(render);
  });
}
