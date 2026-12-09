function initSplashIntro() {
    const splash = document.getElementById("splashScreen");
    if (!splash) return;

    const hideSplash = () => splash.classList.add("hide");
    splash.addEventListener("click", hideSplash);
    window.addEventListener("load", () => setTimeout(hideSplash, 1700));
    setTimeout(hideSplash, 2500);
}

// Spotify linkini (playlist, track, album) embed URL'sine çevirir
function parseSpotifyUrl(rawUrl) {
    if (!rawUrl) return null;
    const clean = rawUrl.trim();
    const match = clean.match(/open\.spotify\.com\/(?:intl-[a-z]{2}\/)?(playlist|track|album|episode)\/([a-zA-Z0-9]+)/i);
    if (!match) return null;
    const type = match[1].toLowerCase();
    const id = match[2];
    return {
        type,
        id,
        embedUrl: `https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=0`,
        externalUrl: `https://open.spotify.com/${type}/${id}`
    };
}

const i18n = {
    tr: {
        appSubtitle: "Özel Müzik Alanı", navSongsLabel: "Şarkılarım", sideAddPlaylistLabel: "Spotify Linki Kaydet",
        sidebarHint: "Spotify linkini bir kez kaydet, tekrar tekrar şarkı eklemeden sitede çal.",
        sidebarQuickAddBtn: "+ Spotify Linki Kaydet", searchPlaceholder: "Kayıtlı link veya şarkı ara...",
        mySongsTitle: "Şarkılarım", mySongsDesc: "Kaydettiğin Spotify linkleri ve parçalar burada kalır.",
        heroPlayAllBtn: "▶ Seçileni Oynatıcıda Aç", quickAddPlaylistBtn: "+ Spotify Linki Kaydet",
        noSong: "Link seçilmedi", selectOrAdd: "Listeden bir Spotify linki seç", navAccountLabel: "Hesap",
        accountTitle: "Hesap", tabProfile: "Profil", tabPassword: "Passwort", tabEdit: "Düzenleme",
        lblName: "Kullanıcı Adı", lblBio: "Profil Notu", saveProfileBtn: "Profili Kaydet",
        profileSaved: "Profil kaydedildi.", lblCurrentPass: "Mevcut Passwort", lblNewPass: "Yeni Passwort",
        savePassBtn: "Passwort Güncelle", passUpdated: "Passwort güncellendi.", lblLang: "Dil Seçimi",
        lblAddAudio: "Hızlı Spotify Linki Kaydet", addCustomSongBtn: "Spotify Linkini Kaydet",
        resetDemoSongsBtn: "Varsayılan Linkleri Geri Yükle", spotifyModalTitle: "Spotify Linki Kaydet ve Çal",
        spotifyModalDesc: "Spotify playlist, albüm veya şarkı linkini yapıştır; sitede kalıcı olarak kaydedilsin ve oynatıcıda açılsın.",
        saveSpotifyLinkBtn: "Kaydet", closeSpotifyModalDoneBtn: "Tamam",
        invalidSpotify: "Geçerli bir open.spotify.com (playlist/track/album) linki gir.",
        savedSpotify: "Spotify linki kaydedildi ve oynatıcıya yüklendi."
    },
    de: {
        appSubtitle: "Persönlicher Musikbereich", navSongsLabel: "Meine Songs", sideAddPlaylistLabel: "Spotify-Link speichern",
        sidebarHint: "Spotify-Link einmal speichern und ohne ständiges Hinzufügen abspielen.",
        sidebarQuickAddBtn: "+ Spotify-Link speichern", searchPlaceholder: "Gespeicherte Links suchen...",
        mySongsTitle: "Meine Songs", mySongsDesc: "Deine gespeicherten Spotify-Links bleiben hier erhalten.",
        heroPlayAllBtn: "▶ Im Player öffnen", quickAddPlaylistBtn: "+ Spotify-Link speichern",
        noSong: "Kein Link ausgewählt", selectOrAdd: "Wähle einen Spotify-Link aus der Liste", navAccountLabel: "Konto",
        accountTitle: "Konto", tabProfile: "Profil", tabPassword: "Passwort", tabEdit: "Bearbeiten",
        lblName: "Benutzername", lblBio: "Profilnotiz", saveProfileBtn: "Profil speichern",
        profileSaved: "Profil gespeichert.", lblCurrentPass: "Aktuelles Passwort", lblNewPass: "Neues Passwort",
        savePassBtn: "Passwort aktualisieren", passUpdated: "Passwort wurde aktualisiert.", lblLang: "Sprachauswahl",
        lblAddAudio: "Spotify-Link schnell speichern", addCustomSongBtn: "Spotify-Link speichern",
        resetDemoSongsBtn: "Standardlinks wiederherstellen", spotifyModalTitle: "Spotify-Link speichern & abspielen",
        spotifyModalDesc: "Füge einen Spotify-Playlist-, Album- oder Track-Link ein, um ihn dauerhaft zu speichern.",
        saveSpotifyLinkBtn: "Speichern", closeSpotifyModalDoneBtn: "Fertig",
        invalidSpotify: "Bitte einen gültigen open.spotify.com Link eingeben.",
        savedSpotify: "Spotify-Link gespeichert und geladen."
    },
    en: {
        appSubtitle: "Personal Music Space", navSongsLabel: "My Songs", sideAddPlaylistLabel: "Save Spotify Link",
        sidebarHint: "Save a Spotify link once and play right on the site without adding tracks one by one.",
        sidebarQuickAddBtn: "+ Save Spotify Link", searchPlaceholder: "Search saved links...",
        mySongsTitle: "My Songs", mySongsDesc: "Your saved Spotify links stay here automatically.",
        heroPlayAllBtn: "▶ Open in Player", quickAddPlaylistBtn: "+ Save Spotify Link",
        noSong: "No link selected", selectOrAdd: "Pick a Spotify link from the list", navAccountLabel: "Account",
        accountTitle: "Account", tabProfile: "Profile", tabPassword: "Passwort", tabEdit: "Edit",
        lblName: "Username", lblBio: "Profile Bio", saveProfileBtn: "Save Profile",
        profileSaved: "Profile saved.", lblCurrentPass: "Current Passwort", lblNewPass: "New Passwort",
        savePassBtn: "Update Passwort", passUpdated: "Passwort updated.", lblLang: "Language",
        lblAddAudio: "Quick Save Spotify Link", addCustomSongBtn: "Save Spotify Link",
        resetDemoSongsBtn: "Restore Default Links", spotifyModalTitle: "Save & Play Spotify Link",
        spotifyModalDesc: "Paste a Spotify playlist, album, or track link to save it on the site and play it.",
        saveSpotifyLinkBtn: "Save", closeSpotifyModalDoneBtn: "Done",
        invalidSpotify: "Please enter a valid open.spotify.com playlist/track/album link.",
        savedSpotify: "Spotify link saved and loaded into the player."
    }
};

// Varsayılan Spotify örnek listesi (kendi linkini ekleyip kaydedebilirsin)
const defaultSpotifyItems = [
    {
        id: "sp_default_1",
        title: "Today's Top Hits (Spotify)",
        artist: "Playlist • Kayıtlı Spotify Bağlantısı",
        source: "SPOTIFY",
        url: "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M"
    },
    {
        id: "sp_default_2",
        title: "Chill Hits (Spotify)",
        artist: "Playlist • Kayıtlı Spotify Bağlantısı",
        source: "SPOTIFY",
        url: "https://open.spotify.com/playlist/37i9dQZF1DX4WYpdgoIcn6"
    }
];

const state = {
    lang: localStorage.getItem("vibe_lang") || "tr",
    mySongs: JSON.parse(localStorage.getItem("vibe_spotify_items")) || defaultSpotifyItems,
    profileName: localStorage.getItem("vibe_name") || "Kaan",
    profileBio: localStorage.getItem("vibe_bio") || "Müzik sever • Spotify Listesi",
    currentIndex: 0,
    isActiveVisual: false
};

const songListEl = document.getElementById("songList");
const searchInput = document.getElementById("searchInput");
const currentTitleEl = document.getElementById("currentTitle");
const currentArtistEl = document.getElementById("currentArtist");
const playBtn = document.getElementById("playBtn");
const miniCoverIcon = document.getElementById("miniCoverIcon");
const heroArtIcon = document.getElementById("heroArtIcon");
const brandLogo = document.getElementById("brandLogo");
const spotifyIframe = document.getElementById("spotifyIframe");
const embedStatusLabel = document.getElementById("embedStatusLabel");
const openExternalSpotifyLink = document.getElementById("openExternalSpotifyLink");

function saveState() {
    localStorage.setItem("vibe_lang", state.lang);
    localStorage.setItem("vibe_spotify_items", JSON.stringify(state.mySongs));
    localStorage.setItem("vibe_name", state.profileName);
    localStorage.setItem("vibe_bio", state.profileBio);
}

function updateVisualLogos(active) {
    state.isActiveVisual = active;
    miniCoverIcon.textContent = active ? "🟢" : "🎵";
    miniCoverIcon.classList.toggle("active", active);
    heroArtIcon.textContent = active ? "🎶" : "🎧";
    heroArtIcon.classList.toggle("playing", active);
    brandLogo.textContent = active ? "▶" : "♫";
    brandLogo.classList.toggle("active-pulse", active);
    playBtn.textContent = active ? "🔊" : "▶";
}

function loadSpotifyItem(index, highlightActive = true) {
    const t = i18n[state.lang];
    const item = state.mySongs[index];
    if (!item) {
        currentTitleEl.textContent = t.noSong;
        currentArtistEl.textContent = t.selectOrAdd;
        spotifyIframe.src = "";
        embedStatusLabel.textContent = t.noSong;
        openExternalSpotifyLink.href = "#";
        updateVisualLogos(false);
        renderSongs(searchInput.value);
        return;
    }

    state.currentIndex = index;
    const parsed = parseSpotifyUrl(item.url);

    currentTitleEl.textContent = item.title;
    currentArtistEl.textContent = item.artist;

    if (parsed) {
        spotifyIframe.src = parsed.embedUrl;
        openExternalSpotifyLink.href = parsed.externalUrl;
        embedStatusLabel.textContent = `${item.title} (${parsed.type.toUpperCase()})`;
    } else {
        spotifyIframe.src = "";
        openExternalSpotifyLink.href = item.url || "#";
        embedStatusLabel.textContent = item.title;
    }

    updateVisualLogos(highlightActive);
    renderSongs(searchInput.value);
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
                <span class="song-icon-badge">${isCurrent && state.isActiveVisual ? "🟢" : "🎧"}</span>
                <div>
                    <div><strong>${song.title}</strong></div>
                    <div class="song-artist">${song.artist}</div>
                </div>
            </div>
            <span class="badge-pill">${isCurrent ? "AKTİF" : song.source}</span>
        `;
        row.addEventListener("click", () => {
            loadSpotifyItem(realIdx, true);
        });
        songListEl.appendChild(row);
    });
}

function addSpotifyLinkToStorage(rawUrl, customTitle, customArtist) {
    const t = i18n[state.lang];
    const parsed = parseSpotifyUrl(rawUrl);
    if (!parsed) {
        return { ok: false, message: t.invalidSpotify };
    }

    const typeLabel = parsed.type === "playlist" ? "Playlist" : parsed.type === "album" ? "Albüm" : "Şarkı";
    const finalTitle = (customTitle || "").trim() || `Spotify ${typeLabel} (${parsed.id.slice(0, 6)}...)`;
    const finalArtist = (customArtist || "").trim() || `${typeLabel} • Kayıtlı Spotify Bağlantısı`;

    const newItem = {
        id: `sp_${Date.now()}`,
        title: finalTitle,
        artist: finalArtist,
        source: "SPOTIFY",
        url: parsed.externalUrl
    };

    state.mySongs.unshift(newItem);
    saveState();
    loadSpotifyItem(0, true);
    renderSavedLinksModalList();
    return { ok: true, message: t.savedSpotify };
}

playBtn.addEventListener("click", () => {
    if (!state.mySongs.length) return;
    loadSpotifyItem(state.currentIndex, true);
});

document.getElementById("prevBtn").addEventListener("click", () => {
    if (!state.mySongs.length) return;
    const prevIdx = (state.currentIndex - 1 + state.mySongs.length) % state.mySongs.length;
    loadSpotifyItem(prevIdx, true);
});

document.getElementById("nextBtn").addEventListener("click", () => {
    if (!state.mySongs.length) return;
    const nextIdx = (state.currentIndex + 1) % state.mySongs.length;
    loadSpotifyItem(nextIdx, true);
});

document.getElementById("heroPlayAllBtn").addEventListener("click", () => {
    if (!state.mySongs.length) return;
    loadSpotifyItem(state.currentIndex, true);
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
    const title = document.getElementById("newSongTitleInput").value;
    const artist = document.getElementById("newSongArtistInput").value;
    const url = document.getElementById("newSongUrlInput").value;
    const res = addSpotifyLinkToStorage(url, title, artist);
    if (!res.ok) {
        alert(res.message);
        return;
    }
    document.getElementById("newSongTitleInput").value = "";
    document.getElementById("newSongArtistInput").value = "";
    document.getElementById("newSongUrlInput").value = "";
    closeAccount();
});

document.getElementById("resetDemoSongsBtn").addEventListener("click", () => {
    state.mySongs = [...defaultSpotifyItems];
    saveState();
    loadSpotifyItem(0, true);
    renderSavedLinksModalList();
});

const spotifyModal = document.getElementById("spotifyModal");
const savedSpotifyLinksList = document.getElementById("savedSpotifyLinksList");
const selectedCountText = document.getElementById("selectedCountText");
const spotifyModalMsg = document.getElementById("spotifyModalMsg");

function renderSavedLinksModalList() {
    selectedCountText.textContent = `${state.mySongs.length} kayıt`;
    savedSpotifyLinksList.innerHTML = "";
    state.mySongs.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "pick-row";
        row.innerHTML = `
            <div>
                <div><strong>${item.title}</strong></div>
                <div class="song-artist">${item.url}</div>
            </div>
            <button class="btn-glass" data-idx="${idx}">Çal</button>
        `;
        row.querySelector("button").addEventListener("click", () => {
            loadSpotifyItem(idx, true);
            spotifyModal.classList.remove("open");
        });
        savedSpotifyLinksList.appendChild(row);
    });
}

const openSpotifyModal = () => {
    spotifyModalMsg.textContent = "";
    renderSavedLinksModalList();
    spotifyModal.classList.add("open");
};
const closeSpotifyModal = () => spotifyModal.classList.remove("open");

["sideSpotifyBtn", "sidebarQuickAddBtn", "quickAddPlaylistBtn", "mobileAddBtn"].forEach(id => {
    document.getElementById(id).addEventListener("click", openSpotifyModal);
});
document.getElementById("closeSpotifyModalBtn").addEventListener("click", closeSpotifyModal);
document.getElementById("closeSpotifyModalDoneBtn").addEventListener("click", closeSpotifyModal);
spotifyModal.addEventListener("click", (e) => { if (e.target === spotifyModal) closeSpotifyModal(); });

document.getElementById("saveSpotifyLinkBtn").addEventListener("click", () => {
    const nameVal = document.getElementById("spotifyCustomNameInput").value;
    const linkVal = document.getElementById("spotifyLinkInput").value;
    const res = addSpotifyLinkToStorage(linkVal, nameVal, "");
    spotifyModalMsg.textContent = res.message;
    if (res.ok) {
        document.getElementById("spotifyCustomNameInput").value = "";
        document.getElementById("spotifyLinkInput").value = "";
    }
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
    loadSpotifyItem(state.currentIndex, state.isActiveVisual);
}

initSplashIntro();
applyLanguage();
    
