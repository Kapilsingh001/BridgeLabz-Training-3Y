const API = "http://localhost:3001/products";

function showProducts(products) {
  const results = $("#results").empty();
  if (!products.length) {
    $("#status").text("No products found.");
    return;
  }
  $("#status").text(`${products.length} product(s) found.`);
  products.forEach(product => {
    results.append(`
      <article class="product">
        <img src="${product.image}" alt="${product.name}">
        <div><h3>${product.name}</h3><div class="price">₹${product.price}</div></div>
      </article>`);
  });
}

let request;
$("#search").on("input", function () {
  const query = $(this).val().trim();
  $("#status").text("Loading...");
  if (request) request.abort();
  request = $.ajax({
    url: API,
    method: "GET",
    data: query ? { q: query } : {},
    dataType: "json"
  }).done(showProducts)
    .fail((xhr, status) => {
      if (status !== "abort") $("#status").text("Could not load products. Is JSON Server running?");
    });
});

$(document).ready(() => $("#search").trigger("input"));
