const hearts = document.querySelectorAll('.like-icon');
const likeButtons = document.querySelectorAll('.card__like-button');
const iconButtons = document.querySelectorAll('.card__icon-button');

function toggleLike(heart, iconButton, likeButton) {
  const liked = heart.classList.toggle('is-liked');

  iconButton.setAttribute('aria-pressed', String(liked));
  likeButton.querySelector('.button__text').textContent = liked ? 'Unlike' : 'Like';
}

iconButtons.forEach((iconButton, index) => {
  const likeButton = likeButtons[index];
  const toggle = () => toggleLike(hearts[index], iconButton, likeButton);

  iconButton.addEventListener('click', toggle);
  likeButton.addEventListener('click', toggle);
});
