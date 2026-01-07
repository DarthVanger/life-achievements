import {storage} from './storage.js'

export const AchievementListPage = ({showEditPage}) => {
  const element = document.createElement('div')

  const achievements = storage.getAchievementsList()
  achievements.sort((a, b) => b.id - a.id)

  for (const achievement of achievements) {
    const achievementItem = document.createElement('div')

    const achievementTitle = document.createElement('div')
    achievementTitle.innerText = achievement.title

    const achievementPoints = document.createElement('div')
    achievementPoints.style = 'display: inline-block; background: purple; color: white'
    achievementPoints.innerText = `+${achievement.points}`

    achievementItem.append(achievementTitle);
    achievementItem.append(achievementPoints);

    achievementItem.addEventListener('click', () => showEditPage(achievement));



    element.append(achievementItem)
  }

  return element
}
