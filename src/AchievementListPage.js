import {storage} from './storage.js'

export const AchievementListPage = () => {
  const element = document.createElement('div')

  const achievements = storage.getAchievementsList()
  achievements.sort((a, b) => b.id - a.id)

  for (const achievement of achievements) {
    const achievementItem = document.createElement('div')
    achievementItem.innerText = achievement.title
    element.append(achievementItem)
  }

  return element
}
