// Memastikan library AFRAME sudah siap sebelum mendaftarkan komponen
if (typeof AFRAME === 'undefined') {
  console.error('Library aframe.min.js belum dimuat atau tidak ditemukan di folder js/!');
} else {

  // LATIHAN 2: Custom Component Blink (Wajib)
  AFRAME.registerComponent('blink', {
    schema: {
      interval: {type: 'number', default: 1000} // interval kedip dalam milidetik
    },
    init: function () {
      this.el.setAttribute('visible', true);
      this.timer = 0;
    },
    tick: function (time, timeDelta) {
      this.timer += timeDelta;
      if (this.timer >= this.data.interval) {
        var currentVisible = this.el.getAttribute('visible');
        this.el.setAttribute('visible', !currentVisible);
        this.timer = 0;
      }
    }
  });

  // LATIHAN 1: Interaksi Klik Ganti Warna Kerucut (Cone)
  AFRAME.registerComponent('change-color-on-click', {
    init: function () {
      // Varian warna lava/vulkanik sesuai tema
      var colors = ['#FF4500', '#FF8C00', '#8B0000', '#FF3300', '#FFCC00'];
      var el = this.el;
      el.addEventListener('click', function () {
        var randomColor = colors[Math.floor(Math.random() * colors.length)];
        el.setAttribute('material', 'color', randomColor);
      });
    }
  });

  // KOMPONEN KUSTOM: Menampilkan/Menyembunyikan Panel Info Hotspot 360°
  AFRAME.registerComponent('hotspot-handler', {
    schema: {
      targetPanel: {type: 'selector'}
    },
    init: function () {
      var panel = this.data.targetPanel;
      this.el.addEventListener('click', function () {
        var currentVisible = panel.getAttribute('visible');
        panel.setAttribute('visible', !currentVisible);
      });
    }
  });
}