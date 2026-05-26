const modal = document.getElementById("modal");

const viewProjectBtn = document.getElementById("viewProjectBtn");

viewProjectBtn.addEventListener("click", function () {

  modal.style.display = "block";

  document.body.style.overflow = "hidden";

});

function closeModal() {

  modal.style.display = "none";

  document.body.style.overflow = "auto";

}

// CLOSE WHEN CLICKING OUTSIDE

window.addEventListener("click", function (event) {

  if (event.target === modal) {

    closeModal();

  }

});