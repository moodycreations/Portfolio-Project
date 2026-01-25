let isModalOpen = false;
let contrastToggle = false;

    function toggleContrast() {
        contrastToggle = !contrastToggle;
        if (contrastToggle) {
            document.body.classList += " dark-theme"
        } else {
            document.body.classList.remove("dark-theme")
        }
    }

document.addEventListener("DOMContentLoaded", () => {
  const shapes = document.querySelectorAll(".shape");
  let mouseX = 0;
  let mouseY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
  });

  function animate() {
    shapes.forEach((shape, i) => {
      const speed = (i + 1) * 10;
      shape.style.transform =
        `translate(${mouseX * speed}px, ${mouseY * speed}px)`;
    });
    requestAnimationFrame(animate);
  }

  animate();
});


    function contact(event) {
  event.preventDefault();

  const loading = document.querySelector(".modal__overlay--loading");
  const success = document.querySelector(".modal__overlay--success");

  loading.classList.add("modal__overlay--visible");

  emailjs
    .sendForm(
      "service_3o5pby6",
      "template_94hxdxy",
      event.target,
      "JjJ0mqkN5_9XaCc08"
    )
    .then(() => {
      loading.classList.remove("modal__overlay--visible");
      success.classList.add("modal__overlay--visible");
    })
    .catch(() => {
      loading.classList.remove("modal__overlay--visible");
      alert(
        "The email service is temporarily unavailable. Please contact me directly at antavious0321@gmail.com."
      );
    });
}


    function toggleModal() {
        if (isModalOpen) {
            isModalOpen = false;
            return document.body.classList.remove("modal--open");
        }
        isModalOpen = true;
        document.body.classList += " modal--open";
    }

    //template_94hxdxy
    //service_3o5pby6
    //JjJ0mqkN5_9XaCc08