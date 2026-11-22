(async () => {
  await sendVisit();

  const statsContainer = document.getElementById('stats');

  if (!statsContainer) {
    console.warn('[stats] No #stats in the DOM');
    return;
  }

  const stats = await getStats();

  stats.forEach(stat => {
    generateStatsRow(stat);
  });

  async function getStats() {
    try {
      const { count } = await HttpClient.get({ url: '/visit/stats' });

      return [
        {
          label: '### STATS ###',
          value: '',
          separator: '',
          center: true,
        },
        {
          label: 'Visits',
          value: count,
          separator: ': '
        }
      ];
    } catch(err) {
      console.error(err);

      return [{
        label: 'Server not responding',
        value: 'X_X',
        center: true,
      }];
    }
  }

  function generateStatsRow(stat) {
    const row = document.createElement('div');

    row.classList.add('stats-row');

    if (stat.center) {
      row.classList.add('center');
    }

    row.textContent = `${stat.label}${stat.separator || ' '}${stat.value}`;

    statsContainer.appendChild(row);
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
})();
