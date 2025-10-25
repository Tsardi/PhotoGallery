document.addEventListener('DOMContentLoaded', function () {
    // Get the modal
    const modal = document.getElementById("imageModal");

    // Get the image and insert it inside the modal
    const modalImg = document.getElementById("modalImage");
    const galleryItems = document.querySelectorAll(".gallery-item");

    galleryItems.forEach(item => {
        item.onclick = function () {
            modal.style.display = "block";
            modalImg.src = this.src;
        }
    });

    // Get the <span> element that closes the modal
    const span = document.getElementsByClassName("close")[0];

    // When the user clicks on <span> (x), close the modal
    span.onclick = function () {
        modal.style.display = "none";
    }
});