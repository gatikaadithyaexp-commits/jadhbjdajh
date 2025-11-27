document.getElementById('searchBar').addEventListener('keyup', function() {
  let query = this.value.toLowerCase();
  let cards = document.querySelectorAll('.restaurant-card');

  cards.forEach(card => {
    let name = card.getAttribute('data-name').toLowerCase();
    let dish = card.getAttribute('data-dish').toLowerCase();

    if (name.includes(query) || dish.includes(query)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});