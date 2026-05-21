import albums from "./albums.json" with {type: 'json'};
let albumInfoModal = document.getElementById('album-info-modal');
let albumArt = document.getElementById('modal-album-art');
let albumTitle = document.getElementById('modal-album-title');
let artistName = document.getElementById('modal-artist-name');
let albumYear = document.getElementById('modal-year');
let tracks = document.getElementById('modal-tracks');
albumInfoModal.addEventListener('mousedown', ({target: dialog}) => {
    if (dialog.nodeName === 'DIALOG') {
        closeAlbumModal()
    }
})

Object.keys(albums).forEach((key) => {
    document.getElementById(key).addEventListener('click', () => {showAlbumModal(key)});
})

function showAlbumModal(key) {
    const albumInfo = albums[key];
    albumArt.src = albumInfo.art;
    albumTitle.innerText = albumInfo.title;
    artistName.innerText = albumInfo.artist;
    albumYear.innerText = albumInfo.year;
    albumInfo.tracks.forEach((trackName, index) => {
        let trackListing = document.createElement('div');
        trackListing.innerHTML = `<strong class="track-number">${index + 1}.</strong> ${trackName}`
        tracks.appendChild(trackListing);
    })
    albumInfoModal.showModal();
}

function closeAlbumModal() {
    albumInfoModal.close();
    albumArt.src = null;
    albumTitle.innerText = "";
    artistName.innerText = "";
    albumYear.innerText = "";
    tracks.innerHTML = "";
}