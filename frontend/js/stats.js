(async () => {
  await sendVisit();
  await sendHit();

  const statsContainer = document.getElementById('stats');
  const graphContainer = document.getElementById('stats-graph');
  const graphLabel = document.getElementById('stats-graph-label');

  if (!statsContainer) {
    console.warn('[stats] No #stats in the DOM');
    return;
  }

  try {
    const { count, lastWeek } = await HttpClient.get({ url: '/hit' });

    if (count === undefined) {
      throw Error('Stats: Data unavailable');
    }

    const stats = getStats(count);

    stats.reverse().forEach(stat => {
      generateStatsRow(stat);
    });

    generateGraph(lastWeek);

  } catch(err) {
    console.error(err);

    graphContainer.classList.add('hidden');
    graphLabel.classList.add('hidden');

    generateStatsRow({
      label: 'Something went wrong:',
      value: err.message,
    });
  }

  function getStats(count) {
    return [
      {
        label: 'ALL TIME HITS',
        value: count,
        separator: ': '
      }
    ];
  }

  function generateStatsRow(stat) {
    const row = document.createElement('div');

    row.classList.add('stats-row');

    if (stat.center) {
      row.classList.add('center');
    }

    row.textContent = `${stat.label}${stat.separator || ' '}${stat.value}`;

    statsContainer.prepend(row);
  }

  function generateGraph(weekStats) {
    const graphArr = new Array(7).fill(0);
    const today = (new Date).setHours(0, 0, 0, 0);

    weekStats.forEach(({ date: dateStr, count }) => {
      const date = new Date(dateStr);

      date.setHours(0, 0, 0, 0);

      const daysAgo = (today - date) / (1000 * 60 * 60 * 24);

      graphArr[graphArr.length - daysAgo - 1] = count;
    });

    let max = 0;

    weekStats.forEach(({ count }) => {
      if (max < count) {
        max = count;
      }
    });

    graphArr.forEach(visitsPerDay => {
      const column = document.createElement('div');

      column.classList.add('stats-column');

      if (visitsPerDay) {
        column.style.height = `${(visitsPerDay / max) * 100}%`;
        column.textContent = visitsPerDay;
      } else {
        column.classList.add('stats-zero');
      }

      graphContainer.append(column);
    });
  }

  async function sendVisit() {
    if (sessionStorage.getItem('visited') === 'true') {
      return;
    }

    try {
      await HttpClient.post({ url: '/visit' });
      sessionStorage.setItem('visited', 'true');
    } catch {
      return;
    }
  }

  async function sendHit() {
    if (sessionStorage.getItem('hit-sent') === 'true') {
      return;
    }

    try {
      await HttpClient.post({ url: '/hit' });
      sessionStorage.setItem('hit-sent', 'true');
    } catch {
      return;
    }
  }
})();
