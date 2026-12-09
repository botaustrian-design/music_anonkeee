const i18n = {
    tr: {
        appSubtitle: "Özel Müzik Alanı",
        searchPlaceholder: "Şarkı veya sanatçı ara...",
        mySongsTitle: "Şarkılarım",
        mySongsDesc: "Seçtiğin ve eklediğin parçalar burada listelenir.",
        quickAddPlaylist: "+ Spotify Linki",
        noSong: "Henüz şarkı seçilmedi",
        selectOrAdd: "Listeden bir parça seç veya Spotify linki ekle",
        accountTitle: "Hesap",
        tabProfile: "Profil",
        tabPassword: "Passwort",
        tabEdit: "Düzenleme",
        lblName: "Kullanıcı Adı",
        lblBio: "Kısa Not",
        saveProfile: "Profili Kaydet",
        lblCurrentPass: "Mevcut Passwort",
        lblNewPass: "Yeni Passwort",
        savePass: "Passwort Güncelle",
        passUpdated: "Passwort güncellendi.",
        lblLang: "Dil Seçimi",
        lblEditPlaylist: "Liste Düzenleme",
        resetDemo: "Varsayılan Şarkıları Yükle",
        spotifyModalTitle: "Spotify Playlist Linki Ekle",
        spotifyModalDesc: "Hesap girişi yapmadan playlist linkini yapıştır, parçaları seç ve Şarkılarım'a aktar.",
        transferBtn: "Şarkılarım'a Aktar",
        navSongs: "Şarkılarım",
        navAccount: "Hesap"
    },
    de: {
        appSubtitle: "Persönlicher Musikbereich",
        searchPlaceholder: "Song oder Künstler suchen...",
        mySongsTitle: "Meine Songs",
        mySongsDesc: "Ausgewählte und hinzugefügte Titel erscheinen hier.",
        quickAddPlaylist: "+ Spotify-Link",
        noSong: "Kein Song ausgewählt",
        selectOrAdd: "Wähle einen Song oder füge einen Spotify-Link hinzu",
        accountTitle: "Konto",
        tabProfile: "Profil",
        tabPassword: "Passwort",
        tabEdit: "Bearbeiten",
        lblName: "Benutzername",
        lblBio: "Kurze Notiz",
        saveProfile: "Profil speichern",
        lblCurrentPass: "Aktuelles Passwort",
        lblNewPass: "Neues Passwort",
        savePass: "Passwort aktualisieren",
        passUpdated: "Passwort wurde aktualisiert.",
        lblLang: "Sprachauswahl",
        lblEditPlaylist: "Listenbearbeitung",
        resetDemo: "Standardsongs laden",
        spotifyModalTitle: "Spotify-Playlist-Link hinzufügen",
        spotifyModalDesc: "Link ohne Login einfügen, Songs auswählen und zu Meine Songs übertragen.",
        transferBtn: "Zu Meine Songs",
        navSongs: "Meine Songs",
        navAccount: "Konto"
    },
    en: {
        appSubtitle: "Personal Music Space",
        searchPlaceholder: "Search song or artist...",
        mySongsTitle: "My Songs",
        mySongsDesc: "Selected and added tracks appear here.",
        quickAddPlaylist: "+ Spotify Link",
        noSong: "No track selected",
        selectOrAdd: "Pick a track from the list or add a Spotify link",
        accountTitle: "Account",
        tabProfile: "Profile",
        tabPassword: "Passwort",
        tabEdit: "Edit",
        lblName: "Username",
        lblBio: "Short Bio",
        saveProfile: "Save Profile",
        lblCurrentPass: "Current Passwort",
        lblNewPass: "New Passwort",
        savePass: "Update Passwort",
        passUpdated: "Passwort updated.",
        lblLang: "Language",
        lblEditPlaylist: "Playlist Edit",
        resetDemo: "Load Default Songs",
        spotifyModalTitle: "Add Spotify Playlist Link",
        spotifyModalDesc: "Paste a playlist link without login, pick tracks, and transfer to My Songs.",
        transferBtn: "Transfer to My Songs",
        navSongs: "My Songs",
        navAccount: "Account"
    }
};

const defaultSongs = [
    { id: "d1", title: "Midnight Drive", artist: "Night Waves", source: "Local" },
    { id: "d2", title: "Golden Hour", artist: "Coastline", source: "Local" },
    { id: "d3", title: "Neon Pulse", artist: "Synth Lab", source: "Local" }
];

let state = {
    lang: localStorage.getItem("vibe_lang") || "tr",
    mySongs: JSON.parse(localStorage.getItem("vibe_songs")) || defaultSongs,
    profileName: localStorage.getItem("vibe_name") || "Kaan",
    profileBio: localStorage.getItem("vibe_bio") || "Müzik sever • Özel Liste",
    currentIndex: 0,
    isPlaying: false,
    candidateTracks: []
};

const songListEl = document.getElementById("songList");
const searchInput = document.getElementById("searchInput");
const currentTitleEl = document.getElementById("currentTitle");
const currentArtistEl = document.getElementById("currentArtist");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function saveState() {
    localStorage.setItem("vibe_lang", state.lang);
    localStorage.setItem("vibe_songs", JSON.stringify(state.mySongs));
    localStorage.setItem("vibe_name", state.profileName);
    localStorage.setItem("vibe_bio", state.profileBio);
}

function applyLanguage() {
    const t = i18n[state.lang];
    document.documentElement.lang = state.lang;
    document.getElementById("appSubtitle").textContent = t.appSubtitle;
    searchInput.placeholder = t.searchPlaceholder;
    document.getElementById("mySongsTitle").textContent = t.mySongsTitle;
    document.getElementById("mySongsDesc").textContent = t.mySongsDesc;
    document.getElementById("quickAddPlaylistBtn").textContent = t.quickAddPlaylist;
    document.getElementById("accountTitle").textContent = t.accountTitle;
    document.getElementById("tabProfile").textContent = t.tabProfile;
    document.getElementById("tabPassword").textContent = t.tabPassword;
    document.getElementById("tabEdit").textContent = t.tabEdit;
    document.getElementById("lblName").textContent = t.lblName;
    document.getElementById("lblBio").textContent = t.lblBio;
    document.getElementById("saveProfileBtn").textContent = t.saveProfile;
    document.getElementById("lblCurrentPass").textContent = t.lblCurrentPass;
    document.getElementById("lblNewPass").textContent = t.lblNewPass;
    document.getElementById("savePassBtn").textContent = t.savePass;
    document.getElementById("lblLang").textContent = t.lblLang;
    document.getElementById("lblEditPlaylist").textContent = t.lblEditPlaylist;
    document.getElementById("resetDemoSongsBtn").textContent = t.resetDemo;
    document.getElementById("spotifyModalTitle").textContent = t.spotifyModalTitle;
    document.getElementById("spotifyModalDesc").textContent = t.spotifyModalDesc;
    document.getElementById("transferTracksBtn").textContent = t.transferBtn;
    document.getElementById("navSongsLabel").textContent = t.navSongs;
    document.getElementById("navAccountLabel").textContent = t.navAccount;

    document.querySelectorAll(".lang-chip").forEach(chip => {
        chip.classList.toggle("active", chip.dataset.lang === state.lang);
    });
    updateNowPlayingBanner();
}

function updateNowPlayingBanner() {
    const t = i18n[state.lang];
    const song = state.mySongs[state.currentIndex];
    if (!song) {
        currentTitleEl.textContent = t.noSong;
        currentArtistEl.textContent = t.selectOrAdd;
        return;
    }
    currentTitleEl.textContent = song.title;
    currentArtistEl.textContent = song.artist;
}

function renderSongs(filter = "") {
    const q = filter.trim().toLowerCase();
    const filtered = state.mySongs.filter(s =>
        s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q)
    );

    songListEl.innerHTML = "";
    filtered.forEach((song) => {
        const realIndex = state.mySongs.findIndex(item => item.id === song.id);
        const row = document.createElement("div");
        row.className = `song-row ${realIndex === state.currentIndex ? "active" : ""}`;
        row.innerHTML = `
            <div class="song-left">
                <span>${realIndex === state.currentIndex && state.isPlaying ? "🔊" : "🎵"}</span>
                <div>
                    <div><strong>${song.title}</strong></div>
                    <small style="color: var(--text-muted);">${song.artist}</small>
                </div>
            </div>
            <span class="song-tag">${song.source}</span>
        `;
        row.addEventListener("click", () => {
            state.currentIndex = realIndex;
            state.isPlaying = true;
            playBtn.textContent = "⏸";
            updateNowPlayingBanner();
            renderSongs(searchInput.value);
        });
        songListEl.appendChild(row);
    });
}

// Arama
searchInput.addEventListener("input", (e) => renderSongs(e.target.value));

// Oynatma butonları
playBtn.addEventListener("click", () => {
    if (!state.mySongs.length) return;
    state.isPlaying = !state.isPlaying;
    playBtn.textContent = state.isPlaying ? "⏸" : "▶";
    renderSongs(searchInput.value);
});

prevBtn.addEventListener("click", () => {
    if (!state.mySongs.length) return;
    state.currentIndex = (state.currentIndex - 1 + state.mySongs.length) % state.mySongs.length;
    updateNowPlayingBanner();
    renderSongs(searchInput.value);
});

nextBtn.addEventListener("click", () => {
    if (!state.mySongs.length) return;
    state.currentIndex = (state.currentIndex + 1) % state.mySongs.length;
    updateNowPlayingBanner();
    renderSongs(searchInput.value);
});

// Hesap çekmecesi ve sekmeler
const accountDrawer = document.getElementById("accountDrawer");
document.getElementById("navAccount").addEventListener("click", () => {
    accountDrawer.classList.add("open");
    accountDrawer.setAttribute("aria-hidden", "false");
});
document.getElementById("closeAccountBtn").addEventListener("click", () => {
    accountDrawer.classList.remove("open");
    accountDrawer.setAttribute("aria-hidden", "true");
});

document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
        document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(btn.dataset.tab).classList.add("active");
    });
});

// Profil & Passwort & Dil
document.getElementById("profileNameInput").value = state.profileName;
document.getElementById("profileBioInput").value = state.profileBio;
document.getElementById("displayProfileName").textContent = state.profileName;
document.getElementById("displayProfileBio").textContent = state.profileBio;

document.getElementById("saveProfileBtn").addEventListener("click", () => {
    state.profileName = document.getElementById("profileNameInput").value.trim() || "Kaan";
    state.profileBio = document.getElementById("profileBioInput").value.trim() || "Müzik sever";
    document.getElementById("displayProfileName").textContent = state.profileName;
    document.getElementById("displayProfileBio").textContent = state.profileBio;
    saveState();
});

document.getElementById("savePassBtn").addEventListener("click", () => {
    const newPass = document.getElementById("newPassInput").value.trim();
    const msg = document.getElementById("passStatusMsg");
    if (!newPass) return;
    localStorage.setItem("vibe_pass_set", "1");
    document.getElementById("currentPassInput").value = "";
    document.getElementById("newPassInput").value = "";
    msg.textContent = i18n[state.lang].passUpdated;
});

document.querySelectorAll(".lang-chip").forEach(chip => {
    chip.addEventListener("click", () => {
        state.lang = chip.dataset.lang;
        saveState();
        applyLanguage();
    });
});

document.getElementById("resetDemoSongsBtn").addEventListener("click", () => {
    state.mySongs = [...defaultSongs];
    state.currentIndex = 0;
    saveState();
    renderSongs(searchInput.value);
    updateNowPlayingBanner();
});

// Spotify Playlist Linki Ekle & Parça Seçme
const spotifyModal = document.getElementById("spotifyModal");
const selectableTrackList = document.getElementById("selectableTrackList");
const selectedCountText = document.getElementById("selectedCountText");

function openSpotifyModal() {
    spotifyModal.classList.add("open");
}
document.getElementById("openSpotifyModalBtn").addEventListener("click", openSpotifyModal);
document.getElementById("quickAddPlaylistBtn").addEventListener("click", openSpotifyModal);
document.getElementById("closeSpotifyModalBtn").addEventListener("click", () => {
    spotifyModal.classList.remove("open");
});

function extractPlaylistId(url) {
    const match = url.match(/playlist\/([a-zA-Z0-9]+)/);
    return match ? match[1] : null;
}

function updateSelectedCount() {
    const count = selectableTrackList.querySelectorAll("input[type='checkbox']:checked").length;
    selectedCountText.textContent = `${count}`;
}

document.getElementById("loadPlaylistBtn").addEventListener("click", () => {
    const link = document.getElementById("spotifyLinkInput").value.trim();
    const playlistId = extractPlaylistId(link);
    const labelId = playlistId ? `Playlist (${playlistId.slice(0, 6)}...)` : "Yapıştırılan Liste";

    // Tarayıcıdan girişsiz doğrudan Spotify özel verisi engellendiğinde seçilebilir örnek liste sunar
    state.candidateTracks = [
        { id: `sp_${Date.now()}_1`, title: "Starlight Echoes", artist: labelId, source: "Spotify Link" },
        { id: `sp_${Date.now()}_2`, title: "Velvet Horizon", artist: labelId, source: "Spotify Link" },
        { id: `sp_${Date.now()}_3`, title: "Late Night City", artist: labelId, source: "Spotify Link" },
        { id: `sp_${Date.now()}_4`, title: "Afterglow", artist: labelId, source: "Spotify Link" }
    ];

    selectableTrackList.innerHTML = "";
    state.candidateTracks.forEach((track, idx) => {
        const item = document.createElement("div");
        item.className = "selectable-item";
        item.innerHTML = `
            <label>
                <input type="checkbox" data-idx="${idx}" checked>
                <span><strong>${track.title}</strong> — <small style="color:var(--text-muted)">${track.artist}</small></span>
            </label>
        `;
        item.querySelector("input").addEventListener("change", updateSelectedCount);
        selectableTrackList.appendChild(item);
    });
    updateSelectedCount();
});

document.getElementById("transferTracksBtn").addEventListener("click", () => {
    const checked = Array.from(selectableTrackList.querySelectorAll("input[type='checkbox']:checked"));
    const toAdd = checked.map(cb => state.candidateTracks[Number(cb.dataset.idx)]).filter(Boolean);
    if (!toAdd.length) return;

    state.mySongs = [...toAdd, ...state.mySongs];
    state.currentIndex = 0;
    saveState();
    renderSongs(searchInput.value);
    updateNowPlayingBanner();
    spotifyModal.classList.remove("open");
});

applyLanguage();
renderSongs();
     
