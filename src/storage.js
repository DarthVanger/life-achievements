export const storage = {
  createAchievement,
  getAchievementsList,
}

function createAchievement(achievement) {
  const id = getAchievementsList().length + 1

  saveAchievementsList([
    ...getAchievementsList(),
    {...achievement, id}
  ])
}

function getAchievementsList() {
  const achievementsListString = localStorage.getItem('achievements')
  let achievementsList = []
  if (achievementsListString) {
    achievementsList = JSON.parse(achievementsListString)
  }
  return achievementsList
}

function saveAchievementsList(achievementsList) {
  localStorage.setItem('achievements', JSON.stringify(achievementsList, null, 2))
}
