import {AddAchievementPage} from "./AddAchievementPage.js"
import {AddButton} from "./AddButton.js"
import {AchievementListPage} from "./AchievementListPage.js"

const App = () => {
  const element = document.createElement('div')

  const showAddAchievementForm = () => {
    element.innerHTML = ''
    element.append(AddAchievementPage({onAchievementCreated: handleAchievementCreated}))
  }

  const handleAddButtonClick = () => {
    showAddAchievementForm()
  }

  showAchievementsList()
  element.append(AddButton({onClick: handleAddButtonClick}))

  function handleAchievementCreated() {
    showAchievementsList()
  }

  function showAchievementsList() {
    element.innerHTML = ''
    element.append(AchievementListPage())
  }

  return element;
};

document.body.append(App());
