const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");
const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");

const videoURL = "https://www.youtube.com/embed/JB8iGUEQlOs?autoplay=1";

openModal.onclick = () => {
  modal.style.display = "flex";
  modalVideo.src = videoURL;
};

closeModal.onclick = () => {
  modal.style.display = "none";
  modalVideo.src = "";
};

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    modalVideo.src = "";
  }
};
