class TrackNode {
    title: string;
    artist: string;
    nextTrack: TrackNode | null;
    prevTrack: TrackNode | null;

    constructor(title: string, artist: string) {
        this.title = title;
        this.artist = artist;
        this.nextTrack = null;
        this.prevTrack = null;
    }
}

class MusicPlayerList {
    firstTrack: TrackNode | null;
    lastTrack: TrackNode | null;
    nowPlaying: TrackNode | null;
    totalTracks: number;

    constructor() {
        this.firstTrack = null;
        this.lastTrack = null;
        this.nowPlaying = null;
        this.totalTracks = 0;
    }

    insertAtBeginning(title: string, artist: string): void {

    }

    insertAtEnd(title: string, artist: string): void {

    }

    insertAt(title: string, artist: string, index: number): void {

    }

    removeTrack(index: number): void {

    }

    playNext(): void {

    }

    playPrevious(): void {

    }

    playTrackAt(index: number): void {

    }
}

const player = new MusicPlayerList();

document.addEventListener("DOMContentLoaded", () => {
    const inputTrack = document.getElementById('inputTrack') as HTMLInputElement;
    const inputArtistName = document.getElementById('inputArtistName') as HTMLInputElement;
    const insertMode = document.getElementById('insertMode') as HTMLSelectElement;
    const inputPosition = document.getElementById('inputPosition') as HTMLInputElement;
    const btnAddTrack = document.getElementById('btnAddTrack') as HTMLButtonElement;
    const trackListContainer = document.getElementById('trackListContainer') as HTMLUListElement;
    const currentTrackDisplay = document.getElementById('currentTrackDisplay') as HTMLHeadingElement;
    
    document.getElementById('btnPrev')?.addEventListener('click', () => {
        player.playPrevious();
        refreshInterface();
    });

    document.getElementById('btnNext')?.addEventListener('click', () => {
        player.playNext();
        refreshInterface();
    });

    insertMode.addEventListener('change', () => {
        inputPosition.style.display = insertMode.value === 'custom' ? 'block' : 'none';
    });

    btnAddTrack.addEventListener('click', () => {
        const title = inputTrack.value.trim();
        const artist = inputArtistName.value.trim();
        
        if (!title || !artist) return;

        const mode = insertMode.value;

        if (mode === 'top') {
            player.insertAtBeginning(title, artist);
        } else if (mode === 'bottom') {
            player.insertAtEnd(title, artist);
        } else if (mode === 'custom') {
            const pos = parseInt(inputPosition.value, 10);
            if (isNaN(pos) || pos < 0) return;
            player.insertAt(title, artist, pos);
        }

        inputTrack.value = '';
        inputArtistName.value = '';
        refreshInterface();
    });

    function refreshInterface() {
        if (player.nowPlaying) {
            currentTrackDisplay.textContent = `${player.nowPlaying.title} - ${player.nowPlaying.artist}`;
        } else {
            currentTrackDisplay.textContent = "Ninguna pista seleccionada";
        }

        trackListContainer.innerHTML = '';
        let temp = player.firstTrack;
        let index = 0;

        while (temp) {
            const li = document.createElement('li');
            li.className = (temp === player.nowPlaying) ? 'playing' : '';
            
            const spanData = document.createElement('span');
            spanData.textContent = `[${index}] ${temp.title} - ${temp.artist}`;
            
            const wrapper = document.createElement('div');

            const btnPlay = document.createElement('button');
            btnPlay.textContent = "Play";
            btnPlay.onclick = ((idx) => () => {
                player.playTrackAt(idx);
                refreshInterface();
            })(index);

            const btnDel = document.createElement('button');
            btnDel.textContent = "Borrar";
            btnDel.className = "btn-delete";
            btnDel.onclick = ((idx) => () => {
                player.removeTrack(idx);
                refreshInterface();
            })(index);

            wrapper.appendChild(btnPlay);
            wrapper.appendChild(btnDel);

            li.appendChild(spanData);
            li.appendChild(wrapper);
            trackListContainer.appendChild(li);

            temp = temp.nextTrack;
            index++;
        }
    }
});