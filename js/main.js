const statsContainer = document.querySelector('.stats-container');

function displayStats(stats) {
  stats.forEach((stat) => {
    const div = document.createElement('div');
    div.classList.add('stat');

    const img = document.createElement('img');
    img.setAttribute('src', stat.icon);
    img.setAttribute('alt', '');

    const h3 = document.createElement('h3');
    h3.textContent = stat.category;

    const span = document.createElement('span');
    span.classList.add('stat-score');

    const scoreSpan = document.createElement('span');
    scoreSpan.classList.add('bold-text');
    scoreSpan.textContent = stat.score;

    const maxScoreSpan = document.createElement('span');
    maxScoreSpan.classList.add('grey-text');
    maxScoreSpan.textContent = '/ 100';

    span.appendChild(scoreSpan);
    span.appendChild(maxScoreSpan);

    div.appendChild(img);
    div.appendChild(h3);
    div.appendChild(span);

    statsContainer.appendChild(div);
  });
}

fetch('./data/data.json').then((response) => {
  if (!response.ok) {
    return console.log('Oops! Something went wrong.');
  }

  return response.json();
}).then((data) => {
  displayStats(data);
});
