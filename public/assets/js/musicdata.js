/**
 * Music Library Data for QLOS
 * Provides playlist information, audio source paths, and metadata.
 */
const musicData = [
    {
        id: 1,
        title: "Ambient Sunset Horizons",
        artist: "SoundHelix Synth",
        album: "Neon Odyssey",
        duration: "6:12",
        file: "assets/musics/soundhelix-1.mp3",
        cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop",
        genre: "Chillwave / Synth"
    },
    {
        id: 2,
        title: "Cyber Electro Dreams",
        artist: "Digital Wave",
        album: "Silicon Beats",
        duration: "7:05",
        file: "assets/musics/soundhelix-2.mp3",
        cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=600&auto=format&fit=crop",
        genre: "Electronic / Synthwave"
    },
    {
        id: 3,
        title: "Lo-Fi Midnight Reverie",
        artist: "Aura Acoustic",
        album: "Quiet Hours",
        duration: "5:44",
        file: "assets/musics/soundhelix-3.mp3",
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop",
        genre: "Lo-Fi Ambient"
    }
];

// Attach to window for global access
if (typeof window !== 'undefined') {
    window.musicData = musicData;
}
