const i18n = {
    tr: {
        appSubtitle: "Özel Müzik Alanı",
        navSongsLabel: "Şarkılarım",
        sideAddPlaylistLabel: "Spotify Linki Ekle",
        sidebarHint: "Kendi MP3 dosyalarını veya Spotify playlist linkini ekleyip anında dinle.",
        sidebarQuickAddBtn: "+ Playlist Ekle",
        searchPlaceholder: "Şarkı veya sanatçı ara...",
        heroKicker: "ÇALMA LİSTESİ",
        mySongsTitle: "Şarkılarım",
        mySongsDesc: "Seçtiğin ve eklediğin tüm parçalar burada toplanır.",
        heroPlayAllBtn: "▶ Tümünü Çal",
        quickAddPlaylistBtn: "+ Spotify Playlist Linki",
        colTrack: "# Parça",
        colSource: "Kaynak",
        noSong: "Şarkı seçilmedi",
        selectOrAdd: "Listeden bir parça seç",
        navAccountLabel: "Hesap",
        accountTitle: "Hesap",
        tabProfile: "Profil",
        tabPassword: "Passwort",
        tabEdit: "Düzenleme",
        lblName: "Kullanıcı Adı",
        lblBio: "Profil Notu",
        saveProfileBtn: "Profili Kaydet",
        profileSaved: "Profil bilgileri kaydedildi.",
        lblCurrentPass: "Mevcut Passwort",
        lblNewPass: "Yeni Passwort",
        savePassBtn: "Passwort Güncelle",
        passUpdated: "Passwort güncellendi.",
        lblLang: "Dil Seçimi",
        lblAddAudio: "Yeni Sesli Parça Ekle (MP3 Dosya Adı veya Link)",
        addCustomSongBtn: "Şarkılarım'a Sesli Ekle",
        resetDemoSongsBtn: "Varsayılan Listeyi Geri Yükle",
        spotifyModalTitle: "Spotify Playlist Linki Ekle",
        spotifyModalDesc: "Hesabına giriş yapmadan Spotify çalma listesi linkini yapıştır, istediğin parçaları seç ve Şarkılarım'a aktar.",
        transferTracksBtn: "Şarkılarım'a Aktar",
        noAudioHint: "Ses dosyası eklenmedi (Hesap > Düzenleme'den MP3 ekle)"
    },
    de: {
        appSubtitle: "Persönlicher Musikbereich",
        navSongsLabel: "Meine Songs",
        sideAddPlaylistLabel: "Spotify-Link hinzufügen",
        sidebarHint: "Eigene MP3-Dateien oder einen Spotify-Playlist-Link hinzufügen und sofort hören.",
        sidebarQuickAddBtn: "+ Playlist hinzufügen",
        searchPlaceholder: "Song oder Künstler suchen...",
        heroKicker: "WIEDERGABELISTE",
        mySongsTitle: "Meine Songs",
        mySongsDesc: "Alle ausgewählten und hinzugefügten Titel erscheinen hier.",
        heroPlayAllBtn: "▶ Alle abspielen",
        quickAddPlaylistBtn: "+ Spotify-Playlist-Link",
        colTrack: "# Titel",
        colSource: "Quelle",
        noSong: "Kein Song ausgewählt",
        selectOrAdd: "Wähle einen Titel aus der Liste",
        navAccountLabel: "Konto",
        accountTitle: "Konto",
        tabProfile: "Profil",
        tabPassword: "Passwort",
        tabEdit: "Bearbeiten",
        lblName: "Benutzername",
        lblBio: "Profilnotiz",
        saveProfileBtn: "Profil speichern",
        profileSaved: "Profildaten wurden gespeichert.",
        lblCurrentPass: "Aktuelles Passwort",
        lblNewPass: "Neues Passwort",
        savePassBtn: "Passwort aktualisieren",
        passUpdated: "Passwort wurde aktualisiert.",
        lblLang: "Sprachauswahl",
        lblAddAudio: "Neuen Audio-Titel hinzufügen (MP3-Datei oder Link)",
        addCustomSongBtn: "Als Audio zu Meine Songs",
        resetDemoSongsBtn: "Standardliste wiederherstellen",
        spotifyModalTitle: "Spotify-Playlist-Link hinzufügen",
        spotifyModalDesc: "Spotify-Playlist-Link ohne Anmeldung einfügen, Titel auswählen und übertragen.",
        transferTracksBtn: "Zu Meine Songs",
        noAudioHint: "Keine Audiodatei hinterlegt (unter Konto > Bearbeiten hinzufügen)"
    },
    en: {
        appSubtitle: "Personal Music Space",
        navSongsLabel: "My Songs",
        sideAddPlaylistLabel: "Add Spotify Link",
        sidebarHint: "Add your own MP3 files or a Spotify playlist link and play instantly.",
        sidebarQuickAddBtn: "+ Add Playlist",
        searchPlaceholder: "Search song or artist...",
        heroKicker: "PLAYLIST",
        mySongsTitle: "My Songs",
        mySongsDesc: "All your selected and added tracks are collected here.",
        heroPlayAllBtn: "▶ Play All",
        quickAddPlaylistBtn: "+ Spotify Playlist Link",
        colTrack: "# Track",
        colSource: "Source",
        noSong: "No track selected",
        selectOrAdd: "Pick a track from the list",
        navAccountLabel: "Account",
        accountTitle: "Account",
        tabProfile: "Profile",
        tabPassword: "Passwort",
        tabEdit: "Edit",
        lblName: "Username",
        lblBio: "Profile Bio",
        saveProfileBtn: "Save Profile",
        profileSaved: "Profile saved.",
        lblCurrentPass: "Current Passwort",
        lblNewPass: "New Passwort",
        savePassBtn: "Update Passwort",
        passUpdated: "Passwort updated.",
        lblLang: "Language",
        lblAddAudio: "Add Audio Track (MP3 Filename or URL)",
        addCustomSongBtn: "Add Audio to My Songs",
        resetDemoSongsBtn: "Restore Default List",
        spotifyModalTitle: "Add Spotify Playlist Link",
        spotifyModalDesc: "Paste a Spotify playlist link without logging in, pick tracks, and transfer to My Songs.",
        transferTracksBtn: "Transfer to My Songs",
        noAudioHint: "No audio file attached (add MP3 in Account > Edit)"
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
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const seekBar = document.getElementById("seekBar");
const volumeBar = document.getElementById("volumeBar");
const timeCurrentEl = document.getElementById("timeCurrent");
const timeTotalEl = document.getElementById("timeTotal");

audioEngine.volume = Number(volumeBar.value);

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

function loadTrack(autoPlay = false) {
    const t = i18n[state.lang];
    const song = state.mySongs[state.currentIndex];

    if (!song) {
        audioEngine.removeAttribute("src");
        currentTitleEl.textContent = t.noSong;
        currentArtistEl.textContent = t.selectOrAdd;
        state.isPlaying = false;
        playBtn.textContent = "▶";
        renderSongs(searchInput.value);
        return;
    }

    currentTitleEl.textContent = song.title;
    currentArtistEl.textContent = song.url ? song.artist : `${song.artist} • ${t.noAudioHint}`;

    if (song.url) {
        audioEngine.src = song.url;
        audioEngine.load();
        if (autoPlay) {
            audioEngine.play().then(() => {
                state.isPlaying = true;
                playBtn.textContent = "⏸";
                renderSongs(searchInput.value);
            }).catch(() => {
                state.isPlaying = false;
                playBtn.textContent = "▶";
                renderSongs(searchInput.value);
            });
        }
    } else {
        audioEngine.removeAttribute("src");
        state.isPlaying = false;
        playBtn.textContent = "▶";
    }
    renderSongs(searchInput.value);
}

function togglePlay() {
    const song = state.mySongs[state.currentIndex];
    if (!song || !song.url) {
        loadTrack(false);
        return;
    }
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
}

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

volumeBar.addEventListener("input", () => {
    audioEngine.volume = Number(volumeBar.value);
});

audioEngine.addEventListener("ended", () => {
    if (!state.mySongs.length) return;
    state.currentIndex = (state.currentIndex + 1) % state.mySongs.length;
    loadTrack(true);
});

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
                <span class="song-num">${isCurrent && state.isPlaying ? "🔊" : realIdx + 1}</span>
                <div>
                    <div class="song-name">${song.title}</div>
                    <div class="song-artist">${song.artist}</div>
                </div>
            </div>
            <div class="song-row-right">
                <span class="badge-pill">${song.url ? "MP3" : song.source}</span>
                <button class="del-btn" title="Sil">✕</button>
            </div>
        `;

        row.addEventListener("click", (e) => {
            if (e.target.closest(".del-btn")) return;
            state.currentIndex = realIdx;
            loadTrack(Boolean(song.url));
        });

        row.querySelector(".del-btn").addEventListener("click", () => {
            state.mySongs.splice(realIdx, 1);
            if (state.currentIndex >= state.mySongs.length) {
                state.currentIndex = Math.max(0, state.mySongs.length - 1);
            }
            saveState();
            loadTrack(false);
        });

        songListEl.appendChild(row);
    });
}

function applyLanguage() {
    const t = i18n[state.lang];
    document.documentElement.lang = state.lang;
    document.getElementById("appSubtitle").textContent = t.appSubtitle;
    document.getElementById("navSongsLabel").textContent = t.navSongsLabel;
    document.getElementById("mNavSongsLabel").textContent = t.navSongsLabel;
    document.getElementById("sideAddPlaylistLabel").textContent = t.sideAddPlaylistLabel;
    document.getElementById("sidebarHint").textContent = t.sidebarHint;
    document.getElementById("sidebarQuickAddBtn").textContent = t.sidebarQuickAddBtn;
    searchInput.placeholder = t.searchPlaceholder;
    document.getElementById("heroKicker").textContent = t.heroKicker;
    document.getElementById("mySongsTitle").textContent = t.mySongsTitle;
    document.getElementById("mySongsDesc").textContent = t.mySongsDesc;
    document.getElementById("heroPlayAllBtn").textContent = t.heroPlayAllBtn;
    document.getElementById("quickAddPlaylistBtn").textContent = t.quickAddPlaylistBtn;
    document.getElementById("colTrack").textContent = t.colTrack;
    document.getElementById("colSource").textContent = t.colSource;
    document.getElementById("navAccountLabel").textContent = t.navAccountLabel;
    document.getElementById("mNavAccountLabel").textContent = t.navAccountLabel;
    document.getElementById("accountTitle").textContent = t.accountTitle;
    document.getElementById("tabProfile").textContent = t.tabProfile;
    document.getElementById("tabPassword").textContent = t.tabPassword;
    document.getElementById("tabEdit").textContent = t.tabEdit;
    document.getElementById("lblName").textContent = t.lblName;
    document.getElementById("lblBio").textContent = t.lblBio;
    document.getElementById("saveProfileBtn").textContent = t.saveProfileBtn;
    document.getElementById("lblCurrentPass").textContent = t.lblCurrentPass;
    document.getElementById("lblNewPass").textContent = t.lblNewPass;
    document.getElementById("savePassBtn").textContent = t.savePassBtn;
    document.getElementById("lblLang").textContent = t.lblLang;
    document.getElementById("lblAddAudio").textContent = t.lblAddAudio;
    document.getElementById("addCustomSongBtn").textContent = t.addCustomSongBtn;
    document.getElementById("resetDemoSongsBtn").textContent = t.resetDemoSongsBtn;
    document.getElementById("spotifyModalTitle").textContent = t.spotifyModalTitle;
    document.getElementById("spotifyModalDesc").textContent = t.spotifyModalDesc;
    document.getElementById("transferTracksBtn").textContent = t.transferTracksBtn;

    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
    loadTrack(false);
}

// Olay Dinleyicileri
searchInput.addEventListener("input", (e) => renderSongs(e.target.value));
playBtn.addEventListener("click", togglePlay);

document.getElementById("heroPlayAllBtn").addEventListener("click", () => {
    if (!state.mySongs.length) return;
    state.currentIndex = 0;
    loadTrack(true);
});

prevBtn.addEventListener("click", () => {
    if (!state.mySongs.length) return;
    state.currentIndex = (state.currentIndex - 1 + state.mySongs.length) % state.mySongs.length;
    loadTrack(true);
});

nextBtn.addEventListener("click", () => {
    if (!state.mySongs.length) return;
    state.currentIndex = (state.currentIndex + 1) % state.mySongs.length;
    loadTrack(true);
});

// Hesap Paneli Aç/Kapat
const accountDrawer = document.getElementById("accountDrawer");
const accountBackdrop = document.getElementById("accountBackdrop");

function openAccount() {
    accountDrawer.classList.add("open");
    accountBackdrop.classList.add("open");
    accountDrawer.setAttribute("aria-hidden", "false");
}

function closeAccount() {
    accountDrawer.classList.remove("open");
    accountBackdrop.classList.remove("open");
    accountDrawer.setAttribute("aria-hidden", "true");
}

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

// Profil, Passwort ve Düzenleme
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
    document.getElementById("profileStatusMsg").textContent = i18n[state.lang].profileSaved;
});

document.getElementById("savePassBtn").addEventListener("click", () => {
    const newPass = document.getElementById("newPassInput").value.trim();
    if (!newPass) return;
    localStorage.setItem("vibe_pass_set", "1");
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

    state.mySongs.unshift({
        id: `mp3_${Date.now()}`,
        title,
        artist,
        source: "MP3",
        url
    });
    state.currentIndex = 0;
    document.getElementById("newSongTitleInput").value = "";
    document.getElementById("newSongArtistInput").value = "";
    document.getElementById("newSongUrlInput").value = "";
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

// Spotify Playlist Linki Ekleme Modalı
const spotifyModal = document.getElementById("spotifyModal");
const selectableTrackList = document.getElementById("selectableTrackList");
const selectedCountText = document.getElementById("selectedCountText");

function openSpotifyModal() {
    spotifyModal.classList.add("open");
}

function closeSpotifyModal() {
    spotifyModal.classList.remove("open");
}

document.getElementById("sideSpotifyBtn").addEventListener("click", openSpotifyModal);
document.getElementById("sidebarQuickAddBtn").addEventListener("click", openSpotifyModal);
document.getElementById("quickAddPlaylistBtn").addEventListener("click", openSpotifyModal);
document.getElementById("mobileAddBtn").addEventListener("click", openSpotifyModal);
document.getElementById("closeSpotifyModalBtn").addEventListener("click", closeSpotifyModal);
spotifyModal.addEventListener("click", (e) => {
    if (e.target === spotifyModal) closeSpotifyModal();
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
    const labelId = playlistId ? `Playlist (${playlistId.slice(0, 6)}...)` : "Spotify
