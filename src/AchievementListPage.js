import {storage} from './storage.js'
import {ScoreBar} from './ScoreBar.js'

export const AchievementListPage = ({showEditPage}) => {
  const element = document.createElement('div')

  const heading = document.createElement('h1')
  heading.innerText = 'Life Achievements'
  heading.style.fontFamily = '"Delius Swash Caps"'
  heading.style.textAlign = 'center'

  element.append(heading)


  const achievements = storage.getAchievementsList()
  achievements.sort((a, b) => b.id - a.id)

  element.append(ScoreBar({achievements}))

  for (const achievement of achievements) {
    const achievementItem = document.createElement('div')
    achievementItem.style.background = '#3c84c1'
    achievementItem.style.padding = '0.5em'
    achievementItem.style.borderRadius = '0.2em'
    achievementItem.style.color = 'black'

    const achievementTitle = document.createElement('div')
    achievementTitle.innerText = achievement.title
    achievementTitle.style.fontSize = '1.5em'

    const achievementPoints = document.createElement('div')
    achievementPoints.style = 'display: inline-block; background: #0068c0; color: white; padding: 0.25em; border-radius: 0.2em'
    achievementPoints.innerText = `+${achievement.points}`

    achievementItem.append(achievementTitle);
    achievementItem.append(achievementPoints);

    achievementItem.addEventListener('click', () => showEditPage(achievement));



    element.append(achievementItem)
  }

  return element
}
