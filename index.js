const plusIcon = document.querySelectorAll(".plusIcon");
const minusIcon = document.querySelectorAll(".minusIcon");
const info = document.getElementById("info");

/*plusIcon.addEventListener("click", () => {
  if (minusIcon.style.display === "none") {
    minusIcon.style.display = "block";
    plusIcon.style.display = "none";
  } else {
    minusIcon.style.display = "none";
  }
});

minusIcon.addEventListener("click", () => {
  if (plusIcon.style.display === "block") {
    plusIcon.style.display = "none";
  } else {
    minusIcon.style.display = "none";
    plusIcon.style.display = "block";
  }
});


plusIcon.addEventListener("click", () => {
  if (info.style.display === "none") {
    info.style.display = "block";
  } else {
    info.style.display = "none";
  }
});

minusIcon.addEventListener("click", () => {
  if (info.style.display === "block") {
    info.style.display = "none";
  } else {
    info.style.display = "block";
  }
});
*/

const faqs = document.querySelectorAll(".faq");

faqs.forEach((faq) => {
  faq.addEventListener("click", () => {
    faq.classList.toggle("active");
  });
});
