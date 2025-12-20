export const AddButton = ({onClick}) => {
  const element = document.createElement('button')
  element.type = 'button'
  element.innerText = '+'
  element.addEventListener('click', onClick)
  return element
}
