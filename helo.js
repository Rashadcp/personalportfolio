
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });


  
  document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Form submitted! We will contact you soon.");
    // Optionally clear the form
    this.reset();
  });


  const text = "I am a Web Developer";
  let i = 0;

  function typeWriter() {
    if (i < text.length) {
      document.getElementById("type-effect").innerHTML += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    }
  }
  typeWriter();

