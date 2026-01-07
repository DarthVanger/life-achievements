import {AchievementForm} from "./AchievementForm.js"
import {AddButton} from "./AddButton.js"
import {AchievementListPage} from "./AchievementListPage.js"

const App = () => {
  const element = document.createElement('div')

  const showAddAchievementForm = () => {
    element.innerHTML = ''
    element.append(AchievementForm({onAchievementCreated: handleAchievementCreated, showAchievementsList}))
  }

  const handleAddButtonClick = () => {
    showAddAchievementForm()
  }

  showAchievementsList()

  function handleAchievementCreated() {
    showAchievementsList()
  }

  function showAchievementsList() {
    element.innerHTML = ''
    element.append(AchievementListPage({showEditPage}))
    element.append(AddButton({onClick: handleAddButtonClick}))
  }

  function showEditPage(achievement) {
    element.innerHTML = ''
    element.append(AchievementForm({achievement, onAchievementCreated: handleAchievementCreated, showAchievementsList}))
  }

  return element;
};

document.body.append(App());
document.body.style.background = 'black'
document.body.style.color = 'white'
document.body.style.fontFamily = '"Roboto Slab", serif'
