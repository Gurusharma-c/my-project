document.getElementById("showReviewBtn").addEventListener("click", function () {
  document.getElementById("reviewSection").style.display = "block";
  this.style.display = "none"; 
});
const stars = document.querySelectorAll(".star");
let selectedRating = 0;

stars.forEach((star, index) => {
  star.addEventListener("click", () => {
    selectedRating = index + 1;
    updateStars();
  });
});

function updateStars() {
  stars.forEach((star, index) => {
    if (index < selectedRating) {
      star.classList.add("selected");
    } else {
      star.classList.remove("selected");
    }
  });
}
function submitReview() {
  const reviewText = document.getElementById("reviewText").value;
  const reviewsList = document.getElementById("reviewsList");

  if (selectedRating === 0 || reviewText.trim() === "") {
    alert("Please select a star rating and write a review!");
    return;
  }
  const reviewItem = document.createElement("div");
  reviewItem.classList.add("review-item");
  reviewItem.innerHTML = `<strong>${"★".repeat(selectedRating)}</strong> - ${reviewText}`;

  reviewsList.appendChild(reviewItem);
  document.getElementById("reviewText").value = "";
  selectedRating = 0;
  updateStars();
}
