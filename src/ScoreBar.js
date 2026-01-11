export const ScoreBar = ({achievements}) => {

  const score = getScore(achievements)
  const level = getLevel(achievements)

  const element = document.createElement('div')
  element.style.display = 'flex'
  element.style.width = '100%'
  element.style.fontFamily = '"Delius Swash Caps"'
  element.style.marginBottom = '1em'
  element.style.boxSizing = 'border-box'

  const scoreColumn = document.createElement('div')
  scoreColumn.style.width = '50%'
  const levelColumn = document.createElement('div')
  levelColumn.style.width = '50%'
  levelColumn.style.textAlign = 'right'
  
  element.append(scoreColumn)
  element.append(levelColumn)

  scoreColumn.innerText = `Score: ${score}`
  levelColumn.innerText = `Level: ${level}`


  return element
}

function getScore(achievements) {
  let score = 0;
  for (let i = 0; i < achievements.length; i++) {
    let item = achievements[i]
    score += item.points
  }
  return score
}

function getLevel(achievements) {
  return getScore(achievements) / 100
}
