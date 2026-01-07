export const storage = {
  createAchievement,
  getAchievementsList,
  updateAchievement
}

function createAchievement(achievement) {
  const id = getAchievementsList().length + 1

  saveAchievementsList([
    ...getAchievementsList(),
    {...achievement, id}
  ])
}

function updateAchievement(achievement) {
  let list = getAchievementsList();
  list = list.map(it => {
    if (it.id === achievement.id) {
      return achievement;
    } else {
      return it;
    }
  });

  saveAchievementsList(list)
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
