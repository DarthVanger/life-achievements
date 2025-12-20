import {storage} from './storage.js'

export const AddAchievementPage = ({onAchievementCreated}) => {
  const element = document.createElement('div')

  const form = document.createElement('form')
  form.addEventListener('submit', handleSubmit)

  const heading = document.createElement('h1')
  heading.innerText = `Add Achievement`

  const titleInputLabel = document.createElement('label')
  titleInputLabel.innerText = 'Title'
  titleInputLabel.style = 'display: flex; flex-direction: column'

  const titleInput = document.createElement('input')
  titleInput.type = 'text'
  titleInput.name = 'title'

  const submitButton = document.createElement('button')
  submitButton.type = 'submit'
  submitButton.innerText = 'Save'

  form.append(heading)
  titleInputLabel.append(titleInput)
  form.append(titleInputLabel)
  form.append(submitButton)
  element.append(form)

  function handleSubmit(event) {
    event.preventDefault()

    const achievement = {
      title: titleInput.value
    }

    storage.createAchievement(achievement)

    onAchievementCreated()
  }


  return element
}
