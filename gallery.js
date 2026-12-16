/* Automatic gallery loader.
   Put images in ./gallery/ and name them 1.png, 2.png, 3.png, etc.
   The web server must expose a directory listing for ./gallery/ so the browser
   can discover filenames without maintaining a manual manifest. */
(() => {
  const IMAGE_EXTENSIONS = /\.(?:png|jpe?g|webp|avif|gif)$/i;

  function numericSort(a, b) {
    return Number(a.match(/^\d+/)[0]) - Number(b.match(/^\d+/)[0]);
  }

  
async function discoverImages() {
    const images = [
        "1.png",
        "2.png",
        "3.png"
    ];

    return images;
}


  function renderGallery(grid, names, onOpen) {
    grid.replaceChildren();
    names.forEach((name, index) => {
      const li = document.createElement('li');
      li.className = 'gallery-item';

      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `Open photo ${index + 1}`);

      const img = document.createElement('img');
      img.src = `./gallery/${encodeURIComponent(name)}`;
      img.alt = `Gallery photo ${index + 1}`;
      img.loading = 'lazy';
      button.append(img);
      button.addEventListener('click', () => onOpen(img.src, img.alt));

      const label = document.createElement('span');
      label.textContent = String(index + 1).padStart(2, '0');
      li.append(button, label);
      grid.append(li);
    });
  }

  window.initAutomaticGallery = async function ({ grid, lightbox, lightboxImage }) {
    try {
      const names = await discoverImages();
      renderGallery(grid, names, (src, alt) => {
        lightboxImage.src = src;
        lightboxImage.alt = alt;
        lightbox.classList.add('show');
      });
      if (!names.length) {
        const note = document.createElement('li');
        note.className = 'gallery-item';
        note.style.display = 'grid';
        note.style.placeItems = 'center';
        note.style.padding = '20px';
        note.style.color = 'rgba(255,255,255,.65)';
        note.textContent = 'Add 1.png, 2.png, 3.png… to the gallery folder';
        grid.append(note);
      }
    } catch (error) {
      console.warn(error);
      const note = document.createElement('li');
      note.className = 'gallery-item';
      note.style.display = 'grid';
      note.style.placeItems = 'center';
      note.style.padding = '20px';
      note.style.color = 'rgba(255,255,255,.7)';
      note.textContent = 'Gallery auto-detection needs a web server with directory listing enabled.';
      grid.replaceChildren(note);
    }
  };
})();
