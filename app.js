function initSplashIntro() {
    const splash = document.getElementById("splashScreen");
    if (!splash) return;

    let done = false;
    const hideSplash = () => {
        if (done) return;
        done = true;
        splash.classList.add("hide");
        splash.style.opacity = "0";
        splash.style.pointerEvents = "none";
        setTimeout(() => {
            splash.classList.add("gone");
            splash.style.display = "none";
        }, 450);
    };

    splash.addEventListener("click", hideSplash);
    splash.addEventListener("touchstart", hideSplash, { passive: true });
    window.addEventListener("load", () => setTimeout(hideSplash, 1400));
    setTimeout(hideSplash, 2000);
}

// Ortası (+) işaretli yakınlaştırma simgesi
function getZoomPlusIconSvg() {
    return `
        <svg class="zoom-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            <line x1="11" y1="8" x2="11" y2="14"></line>
            <line x1="8" y1="11" x2="14" y2="11"></line>
        </svg>
    `;
}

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

function hexToAccentDim(hex) {
    const clean = hex.replace("#", "");
    if (clean.length !== 6) return "rgba(30, 215, 96, 0.16)";
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, 0.16)`;
}

const i18n = {
    tr: {
        appSubtitle: "Özel Müzik Alanı", navSongsLabel: "Şarkılarım", sideAddPlaylistLabel: "Spotify Linki Kaydet",
        sideSettingsLabel: "Ayarlar", sidebarHint: "Spotify linkini bir kez kaydet, tekrar tekrar şarkı eklemeden sitede çal.",
        sidebarQuickAddBtn: "+ Spotify Linki Kaydet", searchPlaceholder: "Kayıtlı link veya şarkı ara...",
        mySongsTitle: "Şarkılarım", mySongsDesc: "Kaydettiğin Spotify linkleri ve parçalar burada kalır.",
        heroPlayAllBtn: "▶ Seçileni Oynatıcıda Aç", quickAddPlaylistBtn: "+ Spotify Linki Kaydet",
        embedReady: "Spotify Oynatıcı Hazır", openOnSpotify: "Spotify'da Aç ↗",
        noSong: "Link seçilmedi", selectOrAdd: "Listeden bir Spotify linki seç", navAccountLabel: "Hesap",
        mNavSongsLabel: "Şarkılarım", mNavSettingsLabel: "Ayarlar", mNavAccountLabel: "Hesap",
        zoomDetailText: "Yakınlaştır", activeBadge: "AKTİF", playRowBtn: "Çal",
        detailPrevLabel: "Geri Git", detailRewindLabel: "-10 sn", detailToggleLabel: "Aktif",
        detailForwardLabel: "+10 sn", detailNextLabel: "Geç", detailCloseDoneBtn: "Kapat",
        detailContinueLabel: "Devam et",
        accountTitle: "⚙️ Ayarlar", tabSettings: "⚙️ Ayarlar", tabProfile: "Profil", tabPassword: "Passwort",
        lblName: "Kullanıcı Adı", lblBio: "Profil Notu", saveProfileBtn: "Profili Kaydet",
        profileSaved: "Profil kaydedildi.", lblCurrentPass: "Mevcut Passwort", lblNewPass: "Yeni Passwort",
        savePassBtn: "Passwort Güncelle", passUpdated: "Passwort güncellendi.", lblThemeColor: "🎨 Renkler",
        lblLang: "🌐 Diller", lblAddAudio: "Hızlı Spotify Linki Kaydet", addCustomSongBtn: "Spotify Linkini Kaydet",
        resetDemoSongsBtn: "Varsayılan Linkleri Geri Yükle", spotifyModalTitle: "Spotify Linki Kaydet ve Çal",
        spotifyModalDesc: "Spotify playlist, albüm veya şarkı linkini yapıştır; sitede kalıcı olarak kaydedilsin ve oynatıcıda açılsın.",
        saveSpotifyLinkBtn: "Kaydet", closeSpotifyModalDoneBtn: "Tamam",
        invalidSpotify: "Geçerli bir open.spotify.com (playlist/track/album) linki gir.",
        savedSpotify: "Spotify linki kaydedildi ve oynatıcıya yüklendi.",
        recordsCount: "kayıt"
    },
    de: {
        appSubtitle: "Persönlicher Musikbereich", navSongsLabel: "Meine Songs", sideAddPlaylistLabel: "Spotify-Link speichern",
        sideSettingsLabel: "Einstellungen", sidebarHint: "Spotify-Link einmal speichern und ohne ständiges Hinzufügen abspielen.",
        sidebarQuickAddBtn: "+ Spotify-Link speichern", searchPlaceholder: "Gespeicherte Links suchen...",
        mySongsTitle: "Meine Songs", mySongsDesc: "Deine gespeicherten Spotify-Links bleiben hier erhalten.",
        heroPlayAllBtn: "▶ Im Player öffnen", quickAddPlaylistBtn: "+ Spotify-Link speichern",
        embedReady: "Spotify-Player bereit", openOnSpotify: "In Spotify öffnen ↗",
        noSong: "Kein Link ausgewählt", selectOrAdd: "Wähle einen Spotify-Link aus der Liste", navAccountLabel: "Konto",
        mNavSongsLabel: "Songs", mNavSettingsLabel: "Einstellungen", mNavAccountLabel: "Konto",
        zoomDetailText: "Zoom", activeBadge: "AKTIV", playRowBtn: "Abspielen",
        detailPrevLabel: "Zurück", detailRewindLabel: "-10 Sek.", detailToggleLabel: "Aktiv",
        detailForwardLabel: "+10 Sek.", detailNextLabel: "Weiter", detailCloseDoneBtn: "Schließen",
        detailContinueLabel: "Weiter",
        accountTitle: "⚙️ Einstellungen", tabSettings: "⚙️ Einstellungen", tabProfile: "Profil", tabPassword: "Passwort",
        lblName: "Benutzername", lblBio: "Profilnotiz", saveProfileBtn: "Profil speichern",
        profileSaved: "Profil gespeichert.", lblCurrentPass: "Aktuelles Passwort", lblNewPass: "Neues Passwort",
        savePassBtn: "Passwort aktualisieren", passUpdated: "Passwort wurde aktualisiert.", lblThemeColor: "🎨 Farben",
        lblLang: "🌐 Sprachen", lblAddAudio: "Spotify-Link schnell speichern", addCustomSongBtn: "Spotify-Link speichern",
        resetDemoSongsBtn: "Standardlinks wiederherstellen", spotifyModalTitle: "Spotify-Link speichern & abspielen",
        spotifyModalDesc: "Füge einen Spotify-Playlist-, Album- oder Track-Link ein, um ihn dauerhaft zu speichern.",
        saveSpotifyLinkBtn: "Speichern", closeSpotifyModalDoneBtn: "Fertig",
        invalidSpotify: "Bitte einen gültigen open.spotify.com Link eingeben.",
        savedSpotify: "Spotify-Link gespeichert und geladen.",
        recordsCount: "Einträge"
    },
    en: {
        appSubtitle: "Personal Music Space", navSongsLabel: "My Songs", sideAddPlaylistLabel: "Save Spotify Link",
        sideSettingsLabel: "Settings", sidebarHint: "Save a Spotify link once and play right on the site without adding tracks one by one.",
        sidebarQuickAddBtn: "+ Save Spotify Link", searchPlaceholder: "Search saved links...",
        mySongsTitle: "My Songs", mySongsDesc: "Your saved Spotify links stay here automatically.",
        heroPlayAllBtn: "▶ Open in Player", quickAddPlaylistBtn: "+ Save Spotify Link",
        embedReady: "Spotify Player Ready", openOnSpotify: "Open in Spotify ↗",
        noSong: "No link selected", selectOrAdd: "Pick a Spotify link from the list", navAccountLabel: "Account",
        mNavSongsLabel: "My Songs", mNavSettingsLabel: "Settings", mNavAccountLabel: "Account",
        zoomDetailText: "Zoom", activeBadge: "ACTIVE", playRowBtn: "Play",
        detailPrevLabel: "Previous", detailRewindLabel: "-10s", detailToggleLabel: "Active",
        detailForwardLabel: "+10s", detailNextLabel: "Next", detailCloseDoneBtn: "Close",
        detailContinueLabel: "Continue",
        accountTitle: "⚙️ Settings", tabSettings: "⚙️ Settings", tabProfile: "Profile", tabPassword: "Passwort",
        lblName: "Username", lblBio: "Profile Bio", saveProfileBtn: "Save Profile",
        profileSaved: "Profile saved.", lblCurrentPass: "Current Passwort", lblNewPass: "New Passwort",
        savePassBtn: "Update Passwort", passUpdated: "Passwort updated.", lblThemeColor: "🎨 Colors",
        lblLang: "🌐 Languages", lblAddAudio: "Quick Save Spotify Link", addCustomSongBtn: "Save Spotify Link",
        resetDemoSongsBtn: "Restore Default Links", spotifyModalTitle: "Save & Play Spotify Link",
        spotifyModalDesc: "Paste a Spotify playlist, album, or track link to save it on the site and play it.",
        saveSpotifyLinkBtn: "Save", closeSpotifyModalDoneBtn: "Done",
        invalidSpotify: "Please enter a valid open.spotify.com playlist/track/album link.",
        savedSpotify: "Spotify link saved and loaded into the player.",
        recordsCount: "items"
    }
};

const defaultSpotifyItems = [
    {
        id: "sp_default_1",
        title: "Today's Top Hits (Spotify)",
        artist: "Playlist • Kayıtlı Spotify Bağlantısı",
        source: "SPOTIFY",
        url: "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M",
        durationSec: 210
    },
    {
        id: "sp_default_2",
        title: "Chill Hits (Spotify)",
        artist: "Playlist • Kayıtlı Spotify Bağlantısı",
        source: "SPOTIFY",
        url: "https://open.spotify.com/playlist/37i9dQZF1DX4WYpdgoIcn6",
        durationSec: 195
    }
];

const state = {
    lang: localStorage.getItem("vibe_lang") || "tr",
    accentColor: localStorage.getItem("vibe_accent") || "#1ed760",
    mySongs: JSON.parse(localStorage.getItem("vibe_spotify_items")) || defaultSpotifyItems,
    profileName: localStorage.getItem("vibe_name") || "Kaan",
    profileBio: localStorage.getItem("vibe_bio") || "Müzik sever • Spotify Listesi",
    currentIndex: 0,
    detailIndex: 0,
    positionSec: 0,
    isActiveVisual: false
};

const songListEl = document.getElementById("songList");
const searchInput = document.getElementById("searchInput");
const currentTitleEl = document.getElementById("currentTitle");
const currentArtistEl = document.getElementById("currentArtist");
const playBtn = document.getElementById("playBtn");
const seekBar = document.getElementById("seekBar");
const timeCurrentEl = document.getElementById("timeCurrent");
const timeTotalEl = document.getElementById("timeTotal");
const miniCoverIcon = document.getElementById("miniCoverIcon");
const heroArtIcon = document.getElementById("heroArtIcon");
const brandLogo = document.getElementById("brandLogo");
const spotifyIframe = document.getElementById("spotifyIframe");
const embedStatusLabel = document.getElementById("embedStatusLabel");
const openExternalSpotifyLink = document.getElementById("openExternalSpotifyLink");

const detailModal = document.getElementById("detailModal");
const detailTitleEl = document.getElementById("detailTitle");
const detailArtistEl = document.getElementById("detailArtist");
const detailUrlTextEl = document.getElementById("detailUrlText");
const detailTypeBadgeEl = document.getElementById("detailTypeBadge");
const detailZoomArtEl = document.getElementById("detailZoomArt");
const detailElapsedEl = document.getElementById("detailElapsed");
const detailDurationEl = document.getElementById("detailDuration");
const detailSeekBar = document.getElementById("detailSeekBar");
const detailSpotifyExtLink = document.getElementById("detailSpotifyExtLink");

function formatTime(sec) {
    const total = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function saveState() {
    localStorage.setItem("vibe_lang", state.lang);
    localStorage.setItem("vibe_accent", state.accentColor);
    localStorage.setItem("vibe_spotify_items", JSON.stringify(state.mySongs));
    localStorage.setItem("vibe_name", state.profileName);
    localStorage.setItem("vibe_bio", state.profileBio);
}

function applyAccentColor(hex) {
    state.accentColor = hex;
    document.documentElement.style.setProperty("--accent", hex);
    document.documentElement.style.setProperty("--accent-dim", hexToAccentDim(hex));

    const picker = document.getElementById("customColorPicker");
    if (picker) picker.value = hex;

    document.querySelectorAll(".swatch-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.color.toLowerCase() === hex.toLowerCase());
    });
    saveState();
}

function syncScrubbers() {
    const item = state.mySongs[state.detailIndex] || state.mySongs[state.currentIndex];
    const duration = (item && item.durationSec) || 210;
    const clampedPos = Math.min(Math.max(0, state.positionSec), duration);
    state.positionSec = clampedPos;

    seekBar.max = duration;
    seekBar.value = clampedPos;
    timeCurrentEl.textContent = formatTime(clampedPos);
    timeTotalEl.textContent = formatTime(duration);

    detailSeekBar.max = duration;
    detailSeekBar.value = clampedPos;
    detailElapsedEl.textContent = formatTime(clampedPos);
    detailDurationEl.textContent = formatTime(duration);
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

function loadSpotifyItem(index, highlightActive = true, resetPos = true) {
    const t = i18n[state.lang];
    const item = state.mySongs[index];
    if (!item) {
        currentTitleEl.textContent = t.noSong;
        currentArtistEl.textContent = t.selectOrAdd;
        spotifyIframe.src = "";
        embedStatusLabel.textContent = t.embedReady;
        openExternalSpotifyLink.href = "#";
        updateVisualLogos(false);
        renderSongs(searchInput.value);
        return;
    }

    state.currentIndex = index;
    state.detailIndex = index;
    if (resetPos) state.positionSec = 0;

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
    syncScrubbers();
    renderSongs(searchInput.value);
}

function openTrackDetailModal(index) {
    const t = i18n[state.lang];
    const item = state.mySongs[index];
    if (!item) return;

    state.detailIndex = index;
    const parsed = parseSpotifyUrl(item.url);
    detailTypeBadgeEl.textContent = parsed ? parsed.type.toUpperCase() : item.source;
    detailTitleEl.textContent = item.title;
    detailArtistEl.textContent = item.artist;
    detailUrlTextEl.textContent = item.url || "";
    detailSpotifyExtLink.href = parsed ? parsed.externalUrl : (item.url || "#");
    detailSpotifyExtLink.textContent = t.openOnSpotify;
    detailZoomArtEl.textContent = state.isActiveVisual && state.currentIndex === index ? "🎶" : "💿";

    syncScrubbers();
    detailModal.classList.add("open");
}

function closeTrackDetailModal() {
    detailModal.classList.remove("open");
}

function renderSongs(filter = "") {
    const t = i18n[state.lang];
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
                <div style="min-width:0">
                    <div class="song-title-text"><strong>${song.title}</strong></div>
                    <div class="song-artist">${song.artist}</div>
                </div>
            </div>
            <div class="song-row-actions">
                <button type="button" class="zoom-detail-btn" title="${t.zoomDetailText}">${getZoomPlusIconSvg()}<span>${t.zoomDetailText}</span></button>
                <span class="badge-pill">${isCurrent ? t.activeBadge : song.source}</span>
            </div>
        `;

        row.addEventListener("click", () => {
            loadSpotifyItem(realIdx, true, true);
        });

        row.querySelector(".zoom-detail-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            openTrackDetailModal(realIdx);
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

    const typeLabel = parsed.type === "playlist" ? "Playlist" : parsed.type === "album" ? "Album" : "Track";
    const finalTitle = (customTitle || "").trim() || `Spotify ${typeLabel} (${parsed.id.slice(0, 6)}...)`;
    const finalArtist = (customArtist || "").trim() || `${typeLabel} • Spotify`;

    const newItem = {
        id: `sp_${Date.now()}`,
        title: finalTitle,
        artist: finalArtist,
        source: "SPOTIFY",
        url: parsed.externalUrl,
        durationSec: 210
    };

    state.mySongs.unshift(newItem);
    saveState();
    loadSpotifyItem(0, true, true);
    renderSavedLinksModalList();
    return { ok: true, message: t.savedSpotify };
}

playBtn.addEventListener("click", () => {
    if (!state.mySongs.length) return;
    loadSpotifyItem(state.currentIndex, true, false);
});

document.getElementById("prevBtn").addEventListener("click", () => {
    if (!state.mySongs.length) return;
    const prevIdx = (state.currentIndex - 1 + state.mySongs.length) % state.mySongs.length;
    loadSpotifyItem(prevIdx, true, true);
});

document.getElementById("nextBtn").addEventListener("click", () => {
    if (!state.mySongs.length) return;
    const nextIdx = (state.currentIndex + 1) % state.mySongs.length;
    loadSpotifyItem(nextIdx, true, true);
});

document.getElementById("heroPlayAllBtn").addEventListener("click", () => {
    if (!state.mySongs.length) return;
    loadSpotifyItem(state.currentIndex, true, false);
});

seekBar.addEventListener("input", (e) => {
    state.positionSec = Number(e.target.value);
    syncScrubbers();
});

document.getElementById("closeDetailModalBtn").addEventListener("click", closeTrackDetailModal);
document.getElementById("detailCloseDoneBtn").addEventListener("click", closeTrackDetailModal);
document.getElementById("detailContinueBtn").addEventListener("click", () => {
    if (!state.mySongs.length) return;
    loadSpotifyItem(state.detailIndex, true, false);
    closeTrackDetailModal();
});
detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) closeTrackDetailModal();
});

detailSeekBar.addEventListener("input", (e) => {
    state.positionSec = Number(e.target.value);
    syncScrubbers();
});

document.getElementById("detailRewindBtn").addEventListener("click", () => {
    state.positionSec = Math.max(0, state.positionSec - 10);
    syncScrubbers();
});

document.getElementById("detailForwardBtn").addEventListener("click", () => {
    const item = state.mySongs[state.detailIndex] || state.mySongs[state.currentIndex];
    const maxSec = (item && item.durationSec) || 210;
    state.positionSec = Math.min(maxSec, state.positionSec + 10);
    syncScrubbers();
});

document.getElementById("detailPrevBtn").addEventListener("click", () => {
    if (!state.mySongs.length) return;
    const prevIdx = (state.detailIndex - 1 + state.mySongs.length) % state.mySongs.length;
    openTrackDetailModal(prevIdx);
});

document.getElementById("detailNextBtn").addEventListener("click", () => {
    if (!state.mySongs.length) return;
    const nextIdx = (state.detailIndex + 1) % state.mySongs.length;
    openTrackDetailModal(nextIdx);
});

document.getElementById("detailToggleBtn").addEventListener("click", () => {
    loadSpotifyItem(state.detailIndex, true, false);
    detailZoomArtEl.textContent = "🎶";
});

searchInput.addEventListener("input", (e) => renderSongs(e.target.value));

const accountDrawer = document.getElementById("accountDrawer");
const accountBackdrop = document.getElementById("accountBackdrop");

function switchDrawerTab(tabName) {
    document.querySelectorAll(".seg-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tabName));
    document.querySelectorAll(".tab-view").forEach(v => v.classList.toggle("active", v.id === tabName));
}

const openDrawerWithTab = (tabName) => {
    switchDrawerTab(tabName);
    accountDrawer.classList.add("open");
    accountBackdrop.classList.add("open");
};

const closeAccount = () => {
    accountDrawer.classList.remove("open");
    accountBackdrop.classList.remove("open");
};

document.getElementById("openAccountBtn").addEventListener("click", () => openDrawerWithTab("profileTab"));
document.getElementById("mobileAccountBtn").addEventListener("click", () => openDrawerWithTab("profileTab"));
document.getElementById("sideSettingsBtn").addEventListener("click", () => openDrawerWithTab("settingsTab"));
document.getElementById("topbarSettingsBtn").addEventListener("click", () => openDrawerWithTab("settingsTab"));
document.getElementById("mobileSettingsBtn").addEventListener("click", () => openDrawerWithTab("settingsTab"));
document.getElementById("closeAccountBtn").addEventListener("click", closeAccount);
accountBackdrop.addEventListener("click", closeAccount);

document.querySelectorAll(".seg-btn").forEach(btn => {
    btn.addEventListener("click", () => switchDrawerTab(btn.dataset.tab));
});

document.querySelectorAll(".swatch-btn").forEach(btn => {
    btn.addEventListener("click", () => applyAccentColor(btn.dataset.color));
});

document.getElementById("customColorPicker").addEventListener("input", (e) => {
    applyAccentColor(e.target.value);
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
    loadSpotifyItem(0, true, true);
    renderSavedLinksModalList();
});

const spotifyModal = document.getElementById("spotifyModal");
const savedSpotifyLinksList = document.getElementById("savedSpotifyLinksList");
const selectedCountText = document.getElementById("selectedCountText");
const spotifyModalMsg = document.getElementById("spotifyModalMsg");

function renderSavedLinksModalList() {
    const t = i18n[state.lang];
    selectedCountText.textContent = `${state.mySongs.length} ${t.recordsCount}`;
    savedSpotifyLinksList.innerHTML = "";
    state.mySongs.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "pick-row";
        row.innerHTML = `
            <div style="min-width:0">
                <div class="song-title-text"><strong>${item.title}</strong></div>
                <div class="song-artist">${item.url}</div>
            </div>
            <button type="button" class="btn-glass" data-idx="${idx}">${t.playRowBtn}</button>
        `;
        row.querySelector("button").addEventListener("click", () => {
            loadSpotifyItem(idx, true, true);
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
    openExternalSpotifyLink.textContent = t.openOnSpotify;
    detailSpotifyExtLink.textContent = t.openOnSpotify;
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === state.lang));
    renderSavedLinksModalList();
    loadSpotifyItem(state.currentIndex, state.isActiveVisual, false);
}

initSplashIntro();
applyAccentColor(state.accentColor);
applyLanguage();
                                                                          
