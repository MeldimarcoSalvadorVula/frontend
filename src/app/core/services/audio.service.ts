
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

interface AudioState {
  playing: boolean;
  currentTime: number;
  duration: number;
  src: string | null;
}

@Injectable({ providedIn: 'root' })
export class AudioService {
  private audio: HTMLAudioElement;
  private state = new BehaviorSubject<AudioState>({
    playing: false,
    currentTime: 0,
    duration: 0,
    src: null
  });

  state$: Observable<AudioState> = this.state.asObservable();

  constructor() {
    this.audio = new Audio();
    this.setupAudioEvents();
  }

  private setupAudioEvents(): void {
    this.audio.onplay = () => this.updateState({ playing: true });
    this.audio.onpause = () => this.updateState({ playing: false });
    this.audio.ontimeupdate = () => this.updateState({ currentTime: this.audio.currentTime });
    this.audio.onloadedmetadata = () => this.updateState({ duration: this.audio.duration });
    this.audio.onended = () => this.updateState({ playing: false, currentTime: 0 });
  }

  private updateState(changes: Partial<AudioState>): void {
    this.state.next({ ...this.state.value, ...changes });
  }

  // Métodos de Controle
  loadAndPlay(source: string): void {
    if (this.audio.src !== source) {
        this.audio.src = source;
        this.audio.load();
        this.updateState({ src: source, currentTime: 0, duration: 0 });
    }
    this.audio.play();
  }

  togglePlay(source?: string): void {
    if (source && this.audio.src !== source) {
        this.loadAndPlay(source);
    } else if (this.state.value.playing) {
      this.audio.pause();
    } else if (this.audio.src) {
      this.audio.play();
    }
  }
}
