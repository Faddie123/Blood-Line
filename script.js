document.querySelector(".search-bar").addEventListener("submit", function (event) {
  event.preventDefault();
});

document.querySelectorAll(".group-card").forEach(function (card) {
  card.addEventListener("click", function () {
    document.querySelectorAll(".group-card").forEach(function (item) {
      item.classList.remove("selected");
    });
    card.classList.add("selected");
  });
});
