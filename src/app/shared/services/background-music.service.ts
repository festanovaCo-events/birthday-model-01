import { Injectable } from '@angular/core';
import { WEDDING_INFO } from '../constants/identity/wedding.constant';

@Injectable({ providedIn: 'root' })
export class BackgroundMusicService {
  private audio: HTMLAudioElement | null = null;
  private playing = false;

  get isPlaying(): boolean {
    return this.playing;
  }

  get loop(): boolean {
    return this.audio?.loop ?? WEDDING_INFO.music.loop;
  }

  get progress(): number {
    const audio = this.audio;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration === 0) {
      return 0;
    }

    return audio.currentTime / audio.duration;
  }

  play(): void {
    this.ensureAudio();
    const audio = this.audio;
    if (!audio) {
      return;
    }

    this.playing = true;
    void audio.play().catch(() => {
      this.playing = false;
    });
  }

  pause(): void {
    this.audio?.pause();
    this.playing = false;
  }

  toggle(): boolean {
    if (this.playing) {
      this.pause();
      return false;
    }

    this.play();
    return true;
  }

  restart(): void {
    this.ensureAudio();
    if (!this.audio) {
      return;
    }

    this.audio.currentTime = 0;
  }

  seek(ratio: number): void {
    this.ensureAudio();
    const audio = this.audio;
    if (!audio) {
      return;
    }

    const applySeek = (): void => {
      if (!Number.isFinite(audio.duration) || audio.duration === 0) {
        return;
      }

      const boundedRatio = Math.min(1, Math.max(0, ratio));
      audio.currentTime = boundedRatio * audio.duration;
    };

    if (audio.readyState >= HTMLMediaElement.HAVE_METADATA) {
      applySeek();
      return;
    }

    audio.addEventListener('loadedmetadata', applySeek, { once: true });
  }

  toggleLoop(): boolean {
    this.ensureAudio();
    if (!this.audio) {
      return WEDDING_INFO.music.loop;
    }

    this.audio.loop = !this.audio.loop;
    return this.audio.loop;
  }

  private ensureAudio(): void {
    if (this.audio || !WEDDING_INFO.music.url) {
      return;
    }

    this.audio = new Audio(WEDDING_INFO.music.url);
    this.audio.loop = WEDDING_INFO.music.loop;
    this.audio.volume = WEDDING_INFO.music.volume;
  }
}
