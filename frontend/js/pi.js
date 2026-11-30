(async () => {
  const cpuEl = document.getElementById('pi-cpu');
  const statusOkEl = document.getElementById('pi-ok');
  const statusNokEl = document.getElementById('pi-nok');
  const metricsCpuTempEl = document.getElementById('pi-metrics-cputemp');
  const cpuRowEl = document.getElementById('pi-row-cpu');

  const health = await HttpClient.get({ url: '/pi/health' });
  const metrics = await HttpClient.get({ url: '/pi/metrics' });

  showHealthStatus(!!health?.status);
  showCpuTemp(metrics?.temp?.cpu);

  function showHealthStatus(isLive) {
    isLive
      ? statusOkEl.classList.remove('hidden')
      : statusNokEl.classList.remove('hidden');
  }

  function showCpuTemp(temperature) {
    if (!temperature) {
      return;
    }

    const formatted = (temperature / 1000).toFixed();

    metricsCpuTempEl.textContent = `${formatted} °C`;
  }

  cpuRowEl.addEventListener('mouseenter', () => {
    cpuEl.classList.add('active');
  });
  cpuRowEl.addEventListener('mouseleave', () => {
    cpuEl.classList.remove('active');
  });

})();
