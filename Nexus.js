function showSection(sectionId) {
  document.querySelectorAll('.section, .hero, .about').forEach(sec => {
    sec.style.display = 'none';
  });

  if (sectionId === 'home') {
    document.getElementById('home').style.display = 'flex';
    document.getElementById('about').style.display = 'block';
  } else {
    document.getElementById(sectionId).style.display = 'block';
  }
}

// GOOGLE SHEETS INTEGRATION
const scriptURL = "https://script.google.com/macros/s/AKfycbyIDSxn0uN3QxoVeN2HGROIWHv3EoiZESXNSX6hS8baAiipy7rDkFJr6dKw1BqdY1C9/exec";

document.getElementById("applyForm").addEventListener("submit", function(e) {
  e.preventDefault();

  fetch(scriptURL, {
    method: "POST",
    body: new FormData(document.getElementById("applyForm"))
  })
  .then(res => res.text())
  .then(data => {
    console.log("Response:", data);
    alert("Submitted!");
  })
  .catch(err => {
    console.error("ERROR:", err);
    alert("REAL ERROR OCCURRED");
  });
})