import {storage} from './storage.js'

export const AchievementForm = ({achievement, onAchievementCreated, showAchievementsList}) => {
  const element = document.createElement('div')

  const backButton = document.createElement('img')
  backButton.src = 'img/back-button.png'
  backButton.style.filter = 'invert(1)'
  backButton.style.marginRight = '0.5em'
  backButton.addEventListener('click', showAchievementsList)

  const form = document.createElement('form')
  form.addEventListener('submit', handleSubmit)

  const heading = document.createElement('h1')
  heading.innerText = achievement ? `Edit Achievement` : `Add Achievement`
  heading.style.display = 'flex'
  heading.style.alignItems = 'center'

  const titleInputLabel = document.createElement('label')
  titleInputLabel.innerText = 'Title'
  titleInputLabel.style = 'display: flex; flex-direction: column'
  titleInputLabel.style.fontSize = '1.5em'

  const titleInput = document.createElement('input')
  titleInput.type = 'text'
  titleInput.name = 'title'

  const pointsInputLabel = document.createElement('label')
  pointsInputLabel.innerText = 'Points'
  pointsInputLabel.style = 'display: flex; flex-direction: column'

  const pointsInput = document.createElement('input')
  titleInput.type = 'text'
  titleInput.name = 'points'

  const submitButton = document.createElement('button')
  submitButton.type = 'submit'
  submitButton.innerText = 'Save'
  submitButton.style.border = 'none'
  submitButton.style.marginTop = '1em'
  submitButton.style.background = '#3c84c1'
  submitButton.style.color = 'white'
  submitButton.style.padding = '0.5em'
  submitButton.style.borderRadius = '0.2em'

  

  form.append(heading)
  heading.prepend(backButton)
  titleInputLabel.append(titleInput)
  pointsInputLabel.append(pointsInput)
  form.append(titleInputLabel)
  form.append(pointsInputLabel)
  form.append(submitButton)
  element.append(form)

  if (achievement) {
    titleInput.value = achievement.title;
    pointsInput.value = achievement.points;
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newAchievement = {
      title: titleInput.value,
      points: Number(pointsInput.value)
    }

    if (!achievement) {
      storage.createAchievement(newAchievement)
    } else {
      storage.updateAchievement({id: achievement.id, ...newAchievement})
    }

    onAchievementCreated()
  }


  return element
}
