export const AddButton = ({onClick}) => {
  const element = document.createElement('img')
  element.src = 'img/plus-button.png'
  element.style.position = 'fixed'
  element.style.bottom = '0.5em'
  element.style.right = '0.5em'

  element.addEventListener('click', onClick)
  return element
}
