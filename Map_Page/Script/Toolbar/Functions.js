export function clickedVisual(icon) {
  if (icon.classList.contains('icon-clicked')) {
    icon.classList.remove('icon-clicked');
  } else {
    icon.classList.add('icon-clicked');
  }
}