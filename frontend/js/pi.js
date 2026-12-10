(async () => {
  const cpuEl = document.getElementById('pi-cpu');
  // const statusOkEl = document.getElementById('pi-ok');
  // const statusNokEl = document.getElementById('pi-nok');
  const metricsCpuTempEl = document.getElementById('pi-metrics-cputemp');
  const metricsUptimeEl = document.getElementById('pi-metrics-uptime');

  const cpuRowEl = document.getElementById('pi-row-cpu');

  // const health = await HttpClient.get({ url: '/pi/health' });
  const metrics = await HttpClient.get({ url: '/pi/metrics' });

  // showHealthStatus(!!health?.status);
  showCpuTemp(metrics?.temp?.cpu);
  showUptime(metrics?.uptime);
  showLocalTime(metrics?.localTime?.timestamp);

  // function showHealthStatus(isLive) {
  //   isLive
  //     ? statusOkEl.classList.remove('hidden')
  //     : statusNokEl.classList.remove('hidden');
  // }

  function showCpuTemp(temperature) {
    if (!temperature || !metricsCpuTempEl) {
      return;
    }

    const formatted = (temperature / 1000).toFixed();

    metricsCpuTempEl.textContent = `${formatted}°C`;
  }

  function showUptime(time) {
    if (!time || !metricsUptimeEl) {
      return;
    }

    const { days, hours, minutes } = time;
    const labelArr = [];

    if (days > 0) {
      labelArr.push(`${days} d`);
    }

    if (hours > 0) {
      labelArr.push(`${hours} h`);
    }

    if (minutes > 0) {
      labelArr.push(`${minutes} min`);
    }

    metricsUptimeEl.textContent = labelArr.join(', ');
  }

  function showLocalTime(timestamp) {
    if (!Clock || !timestamp) {
      return;
    }

    Clock.start({
      timestamp,
      outputElSelector: '#pi-metrics-time'
    });
  }

  cpuRowEl?.addEventListener('mouseenter', () => {
    cpuEl?.classList.add('active');
  });
  cpuRowEl?.addEventListener('mouseleave', () => {
    cpuEl?.classList.remove('active');
  });

})();
