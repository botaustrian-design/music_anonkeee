// Uygulama başlamadan önce "Made by Anonke" geçiş ekranını kapatır
function initSplashIntro() {
    const splash = document.getElementById("splashScreen");
    if (!splash) return;

    const hideSplash = () => {
        splash.classList.add("hide");
    };

    splash.addEventListener("click", hideSplash);
    window.addEventListener("load", () => {
        setTimeout(hideSplash, 1800);
    });
    setTimeout(hideSplash, 2600);
}

const i18n = {
    tr: {
        appSubtitle: "Özel Müzik Alanı", navSongsLabel: "Şarkılarım", sideAddPlaylistLabel: "Spotify Linki Ekle",
        sidebarHint: "Kendi MP3 dosyalarını veya Spotify playlist linkini ekleyip anında dinle.",
        sidebarQuickAddBtn: "+ Playlist Ekle", searchPlaceholder: "Şarkı veya sanatçı ara...",
        mySongsTitle: "Şarkılarım", mySongsDesc: "Seçtiğin ve eklediğin tüm parçalar burada toplanır.",
        heroPlayAllBtn: "▶ Tümünü Çal", quickAddPlaylistBtn: "+ Spotify Playlist Linki",
        noSong: "Şarkı seçilmedi", selectOrAdd: "Listeden bir parça seç", navAccountLabel: "Hesap",
        accountTitle: "Hesap", tabProfile: "Profil", tabPassword: "Passwort", tabEdit: "Düzenleme",
        lblName: "Kullanıcı Adı", lblBio: "Profil Notu", saveProfileBtn: "Profili Kaydet",
        profileSaved: "Profil kaydedildi.", lblCurrentPass: "Mevcut Passwort", lblNewPass: "Yeni Passwort",
        savePassBtn: "Passwort Güncelle", passUpdated: "Passwort güncellendi.", lblLang: "Dil Seçimi",
        lblAddAudio: "Yeni Sesli Parça Ekle (MP3 Dosya Adı veya Link)", addCustomSongBtn: "Şarkılarım'a Sesli Ekle",
        resetDemoSongsBtn: "Varsayılan Listeyi Geri Yükle", spotifyModalTitle: "Spotify Playlist Linki Ekle",
        spotifyModalDesc: "Hesabına giriş yapmadan Spotify çalma listesi linkini yapıştır, parçaları seç ve Şarkılarım'a aktar.",
        transferTracksBtn: "Şarkılarım'a Aktar"
    },
    de: {
        appSubtitle: "Persönlicher Musikbereich", navSongsLabel: "Meine Songs", sideAddPlaylistLabel: "Spotify-Link hinzufügen",
        sidebarHint: "Eigene MP3-Dateien oder einen Spotify-Playlist-Link hinzufügen und sofort hören.",
        sidebarQuickAddBtn: "+ Playlist hinzufügen", searchPlaceholder: "Song oder Künstler suchen...",
        mySongsTitle: "Meine Songs", mySongsDesc: "Alle ausgewählten und hinzugefügten Titel erscheinen hier.",
        heroPlayAllBtn: "▶ Alle abspielen", quickAddPlaylistBtn: "+ Spotify-Playlist-Link",
        noSong: "Kein Song ausgewählt", selectOrAdd: "Wähle einen Titel aus der Liste", navAccountLabel: "Konto",
        accountTitle: "Konto", tabProfile: "Profil", tabPassword: "Passwort", tabEdit: "Bearbeiten",
        lblName: "Benutzername", lblBio: "Profilnotiz", saveProfileBtn: "Profil speichern",
        profileSaved: "Profil gespeichert.", lblCurrentPass: "Aktuelles Passwort", lblNewPass: "Neues Passwort",
        savePassBtn: "Passwort aktualisieren", passUpdated: "Passwort wurde aktualisiert.", lblLang: "Sprachauswahl",
        lblAddAudio: "Neuen Audio-Titel hinzufügen (MP3-Datei oder Link)", addCustomSongBtn: "Als Audio zu Meine Songs",
        resetDemoSongsBtn: "Standardliste wiederherstellen", spotifyModalTitle: "Spotify-Playlist-Link hinzufügen",
        spotifyModalDesc: "Spotify-Playlist-Link ohne Anmeldung einfügen, Titel auswählen und übertragen.",
        transferTracksBtn: "Zu Meine Songs"
    },
    en: {
        appSubtitle: "Personal Music Space", navSongsLabel: "My Songs", sideAddPlaylistLabel: "Add Spotify Link",
        sidebarHint: "Add your own MP3 files or a Spotify playlist link and play instantly.",
        sidebarQuickAddBtn: "+ Add Playlist", searchPlaceholder: "Search song or artist...",
        mySongsTitle: "My Songs", mySongsDesc: "All your selected and added tracks are collected here.",
        heroPlayAllBtn: "▶ Play All", quickAddPlaylistBtn: "+ Spotify Playlist Link",
        noSong: "No track selected", selectOrAdd: "Pick a track from the list", navAccountLabel: "Account",
        accountTitle: "Account", tabProfile: "Profile", tabPassword: "Passwort", tabEdit: "Edit",
        lblName: "Username", lblBio: "Profile Bio", saveProfileBtn: "Save Profile",
        profileSaved: "Profile saved.", lblCurrentPass: "Current Passwort", lblNewPass: "New Passwort",
        savePassBtn: "Update Passwort", passUpdated: "Passwort updated.", lblLang: "Language",
        lblAddAudio: "Add Audio Track (MP3 Filename or URL)", addCustomSongBtn: "Add Audio to My Songs",
        resetDemoSongsBtn: "Restore Default List", spotifyModalTitle: "Add Spotify Playlist Link",
        spotifyModalDesc: "Paste a Spotify playlist link without logging in, pick tracks, and transfer to My Songs.",
        transferTracksBtn: "Transfer to My Songs"
    }
};

const defaultSongs = [
    { id: "d1", title: "Gece Yolculuğu", artist: "Özel Seçki #1", source: "MP3", url: "sarki1.mp3" },
    { id: "d2", title: "Yaz Akşamı", artist: "Özel Seçki #2", source: "MP3", url: "sarki2.mp3" },
    { id: "d3", title: "Enerji Modu", artist: "Özel Seçki #3", source: "MP3", url: "sarki3.mp3" }
];

const state = {
    lang: localStorage.getItem("vibe_lang") || "tr",
    mySongs: JSON.parse(localStorage.getItem("vibe_songs")) || defaultSongs,
    profileName: localStorage.getItem("vibe_name") || "Kaan",
    profileBio: localStorage.getItem("vibe_bio") || "Müzik sever • Özel Liste",
    currentIndex: 0,
    isPlaying: false,
    candidateTracks: []
};

const audioEngine = document.getElementById("audioEngine");
const songListEl = document.getElementById("songList");
const searchInput = document.getElementById("searchInput");
const currentTitleEl = document.getElementById("currentTitle");
const currentArtistEl = document.getElementById("currentArtist");
const playBtn = document.getElementById("playBtn");
const seekBar = document.getElementById("seekBar");
const timeCurrentEl = document.getElementById("timeCurrent");
const timeTotalEl = document.getElementById("timeTotal");

function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function saveState() {
    localStorage.setItem("vibe_lang", state.lang);
    localStorage.setItem("vibe_songs", JSON.stringify(state.mySongs));
    localStorage.setItem("vibe_name", state.profileName);
    localStorage.setItem("vibe_bio", state.profileBio);
}

function renderSongs(filter = "") {
    const q = filter.trim().toLowerCase();
    const filtered = state.mySongs.filter(s =>
        s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q)
    );
    songListEl.innerHTML = "";
    filtered.forEach((song) => {
        const realIdx = state.mySongs.findIndex(item => item.id === song.id);
        const isCurrent = realIdx === state.currentIndex;
        const row = document.createElement("div");
        row.className = `song-row ${isCurrent ? "active" : ""}`;
        row.innerHTML = `
            <div class="song-row-left">
                <span>${isCurrent && state.isPlaying ? "🔊" : realIdx + 1}</span>
                <div>
                    <div><strong>${song.title}</strong></div>
                    <div class="song-artist">${song.artist}</div>
                </div>
            </div>
            <span class="badge-pill">${song.source}</span>
        `;
        row.addEventListener("click", () => {
            state.currentIndex = realIdx;
            loadTrack(Boolean(song.url));
        });
        songListEl.appendChild(row);
    });
}

function loadTrack(autoPlay = false) {
    const t = i18n[state.lang];
    const song = state.mySongs[state.currentIndex];
    if (!song) {
        currentTitleEl.textContent = t.noSong;
        currentArtistEl.textContent = t.selectOrAdd;
        renderSongs(searchInput.value);
        return;
    }
    currentTitleEl.textContent = song.title;
    currentArtistEl.textContent = song.artist;
    state.isPlaying = false;
    playBtn.textContent = "▶";

    if (song.url) {
        audioEngine.src = song.url;
        audioEngine.load();
        if (autoPlay) {
            audioEngine.play().then(() => {
                state.isPlaying = true;
                playBtn.textContent = "⏸";
                renderSongs(searchInput.value);
            }).catch(() => {});
        }
    } else {
        audioEngine.removeAttribute("src");
    }
    renderSongs(searchInput.value);
}

playBtn.addEventListener("click", () => {
    const song = state.mySongs[state.currentIndex];
    if (!song || !song.url) return;
    if (audioEngine.paused) {
        audioEngine.play().then(() => {
            state.isPlaying = true;
            playBtn.textContent = "⏸";
            renderSongs(searchInput.value);
        }).catch(() => {});
    } else {
        audioEngine.pause();
        state.isPlaying = false;
        playBtn.textContent = "▶";
        renderSongs(searchInput.value);
    }
});

document.getElementById("prevBtn").addEventListener("click", () => {
    if (!state.mySongs.length) return;
    state.currentIndex = (state.currentIndex - 1 + state.mySongs.length) % state.mySongs.length;
    loadTrack(true);
});

document.getElementById("nextBtn").addEventListener("click", () => {
    if (!state.mySongs.length) return;
    state.currentIndex = (state.currentIndex + 1) % state.mySongs.length;
    loadTrack(true);
});

document.getElementById("heroPlayAllBtn").addEventListener("click", () => {
    if (!state.mySongs.length) return;
    state.currentIndex = 0;
    loadTrack(true);
});

audioEngine.addEventListener("timeupdate", () => {
    if (!audioEngine.duration) return;
    seekBar.value = (audioEngine.currentTime / audioEngine.duration) * 100;
    timeCurrentEl.textContent = formatTime(audioEngine.currentTime);
    timeTotalEl.textContent = formatTime(audioEngine.duration);
});

seekBar.addEventListener("input", () => {
    if (!audioEngine.duration) return;
    audioEngine.currentTime = (Number(seekBar.value) / 100) * audioEngine.duration;
});

searchInput.addEventListener("input", (e) => renderSongs(e.target.value));

const accountDrawer = document.getElementById("accountDrawer");
const accountBackdrop = document.getElementById("accountBackdrop");
const openAccount = () => { accountDrawer.classList.add("open"); accountBackdrop.classList.add("open"); };
const closeAccount = () => { accountDrawer.classList.remove("open"); accountBackdrop.classList.remove("open"); };

document.getElementById("openAccountBtn").addEventListener("click", openAccount);
document.getElementById("mobileAccountBtn").addEventListener("click", openAccount);
document.getElementById("closeAccountBtn").addEventListener("click", closeAccount);
accountBackdrop.addEventListener("click", closeAccount);

document.querySelectorAll(".seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".seg-btn").forEach(b => b.classList.remove("active"));
        document.querySelectorAll(".tab-view").forEach(v => v.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(btn.dataset.tab).classList.add("active");
    });
});

document.getElementById("profileNameInput").value = state.profileName;
document.getElementById("profileBioInput").value = state.profileBio;

document.getElementById("saveProfileBtn").addEventListener("click", () => {
    state.profileName = document.getElementById("profileNameInput").value.trim() || "Kaan";
    state.profileBio = document.getElementById("profileBioInput").value.trim() || "Müzik sever";
    saveState();
    document.getElementById("profileStatusMsg").textContent = i18n[state.lang].profileSaved;
});

document.getElementById("savePassBtn").addEventListener("click", () => {
    if (!document.getElementById("newPassInput").value.trim()) return;
    document.getElementById("currentPassInput").value = "";
    document.getElementById("newPassInput").value = "";
    document.getElementById("passStatusMsg").textContent = i18n[state.lang].passUpdated;
});

document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        saveState();
        applyLanguage();
    });
});

document.getElementById("addCustomSongBtn").addEventListener("click", () => {
    const title = document.getElementById("newSongTitleInput").value.trim();
    const artist = document.getElementById("newSongArtistInput").value.trim() || "Özel Parça";
    const url = document.getElementById("newSongUrlInput").value.trim();
    if (!title || !url) return;
    state.mySongs.unshift({ id: `mp3_${Date.now()}`, title, artist, source: "MP3", url });
    state.currentIndex = 0;
    saveState();
    loadTrack(true);
    closeAccount();
});

document.getElementById("resetDemoSongsBtn").addEventListener("click", () => {
    state.mySongs = [...defaultSongs];
    state.currentIndex = 0;
    saveState();
    loadTrack(false);
});

const spotifyModal = document.getElementById("spotifyModal");
const selectableTrackList = document.getElementById("selectableTrackList");
const selectedCountText = document.getElementById("selectedCountText");
const openSpotifyModal = () => spotifyModal.classList.add("open");
const closeSpotifyModal = () => spotifyModal.classList.remove("open");

["sideSpotifyBtn", "sidebarQuickAddBtn", "quickAddPlaylistBtn", "mobileAddBtn"].forEach(id => {
    document.getElementById(id).addEventListener("click", openSpotifyModal);
});
document.getElementById("closeSpotifyModalBtn").addEventListener("click", closeSpotifyModal);
spotifyModal.addEventListener("click", (e) => { if (e.target === spotifyModal) closeSpotifyModal(); });

function updateSelectedCount() {
    selectedCountText.textContent = `${selectableTrackList.querySelectorAll("input:checked").length}`;
}

document.getElementById("loadPlaylistBtn").addEventListener("click", () => {
    const link = document.getElementById("spotifyLinkInput").value.trim();
    const match = link.match(/playlist\/([a-zA-Z0-9]+)/);
    const label = match ? `Playlist (${match[1].slice(0, 6)}...)` : "Spotify Playlist";
    state.candidateTracks = [
        { id: `sp_${Date.now()}_1`, title: "Starlight Echoes", artist: label, source: "Spotify Link", url: "" },
        { id: `sp_${Date.now()}_2`, title: "Velvet Horizon", artist: label, source: "Spotify Link", url: "" },
        { id: `sp_${Date.now()}_3`, title: "Late Night City", artist: label, source: "Spotify Link", url: "" }
    ];
    selectableTrackList.innerHTML = "";
    state.candidateTracks.forEach((track, idx) => {
        const div = document.createElement("div");
        div.className = "pick-row";
        div.innerHTML = `<label><input type="checkbox" data-idx="${idx}" checked><span><strong>${track.title}</strong> — ${track.artist}</span></label>`;
        div.querySelector("input").addEventListener("change", updateSelectedCount);
        selectableTrackList.appendChild(div);
    });
    updateSelectedCount();
});

document.getElementById("transferTracksBtn").addEventListener("click", () => {
    const checked = Array.from(selectableTrackList.querySelectorAll("input:checked"));
    const toAdd = checked.map(cb => state.candidateTracks[Number(cb.dataset.idx)]).filter(Boolean);
    if (!toAdd.length) return;
    state.mySongs = [...toAdd, ...state.mySongs];
    state.currentIndex = 0;
    saveState();
    loadTrack(false);
    closeSpotifyModal();
});

function applyLanguage() {
    const t = i18n[state.lang];
    Object.keys(t).forEach(key => {
        const el = document.getElementById(key);
        if (!el) return;
        if (key === "searchPlaceholder") el.placeholder = t[key];
        else el.textContent = t[key];
    });
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === state.lang));
    loadTrack(false);
}

initSplashIntro();
applyLanguage();
            
