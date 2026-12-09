(function () {
  const isLiveServer = window.location.port === '5500';
  const apiBase = isLiveServer
    ? window.location.protocol + '//' + window.location.hostname + ':5000'
    : '';

  window.RotaSmartApi = {
    baseUrl: apiBase,
    loadAsset: function (fileName) {
      if (!/^[a-z0-9-]+\.js$/i.test(String(fileName || ''))) {
        throw new Error('Invalid RotaSmart asset name.');
      }
      const script = document.createElement('script');
      script.src = apiBase + '/assets/' + fileName;
      script.async = false;
      document.head.appendChild(script);
      return script;
    },
    fetch: function (path, options) {
      return window.fetch(apiBase + path, {
        ...(options || {}),
        credentials: 'include'
      });
    }
  };

  const pageName = String(window.location.pathname || '').split('/').pop().toLowerCase();
  if (!['upkeep.html', 'admin-dashboard.html', 'login.html', ''].includes(pageName)) {
    const checkMaintenanceMode = async () => {
      try {
        const settingsResponse = await window.RotaSmartApi.fetch('/api/settings');
        const settingsData = await settingsResponse.json().catch(() => ({}));
        if (!settingsResponse.ok || settingsData.settings?.isMaintenance !== true) return;

        const meResponse = await window.RotaSmartApi.fetch('/api/auth/me');
        const meData = await meResponse.json().catch(() => ({}));
        const role = meData.user?.governance?.role || meData.user?.role || '';
        if (meResponse.ok && meData.user && role !== 'admin') {
          window.location.replace('upkeep.html');
        }
      } catch (error) {
        console.warn('Unable to check maintenance mode:', error);
      }
    };
    window.addEventListener('DOMContentLoaded', checkMaintenanceMode);
  }
})();
