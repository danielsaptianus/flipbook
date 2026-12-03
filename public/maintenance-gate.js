(function () {
  // Ubah ke false jika website sudah siap dibuka kembali untuk umum
  var MAINTENANCE_MODE = true;

  var params = new URLSearchParams(window.location.search);
  if (params.get('preview') === '1') {
    sessionStorage.setItem('ceritara_preview', '1');
  } else if (params.get('preview') === '0') {
    sessionStorage.removeItem('ceritara_preview');
  }

  var isPreview = sessionStorage.getItem('ceritara_preview') === '1';
  var onMaintenancePage = /maintenance\.html$/i.test(window.location.pathname);

  if (MAINTENANCE_MODE && !isPreview && !onMaintenancePage) {
    window.location.replace('/maintenance.html');
  } else if (!MAINTENANCE_MODE && onMaintenancePage) {
    window.location.replace('/');
  }
})();
