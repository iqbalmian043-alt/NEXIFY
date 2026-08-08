document.querySelector(".contact-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = this.querySelector('input[placeholder="Your Name"]').value;
    const email = this.querySelector('input[placeholder="Your Email"]').value;
    const subject = this.querySelector('input[placeholder="Project Subject"]').value;
    const message = this.querySelector("textarea").value;

    const phone = "923190669009";

    const whatsappMessage =
        `Hello NEXIFY!%0A%0A` +
        `Name: ${encodeURIComponent(name)}%0A` +
        `Email: ${encodeURIComponent(email)}%0A` +
        `Subject: ${encodeURIComponent(subject)}%0A%0A` +
        `Message:%0A${encodeURIComponent(message)}`;

    const whatsappURL = `https://wa.me/${phone}?text=${whatsappMessage}`;

    window.open(whatsappURL, "_blank");

    this.reset();
});