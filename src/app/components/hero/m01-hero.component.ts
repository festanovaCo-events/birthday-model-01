import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { interval } from 'rxjs';
import { HERO_PLAYER_PROGRESS_MAX, HERO_PLAYER_TICK_MS } from '../../constants/timing/hero-player.constant';
import { M01_ICON_SIZE, M01_ICON_STROKE, M01_ICONS } from '../../constants/icons/m01-icons.constant';
import { MODEL_01_ASSETS } from '../../constants/assets/m01.constant';
import { MODEL_01_INFO } from '../../constants/copy/m01.constant';
import { MODEL_01_IDENTITY } from '../../constants/identity/m01.constant';
import { BackgroundMusicService } from '../../shared/services/background-music.service';

@Component({
  selector: 'app-m01-hero',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m01-hero.component.html',
})
export class M01HeroComponent {
  readonly hero = MODEL_01_INFO.hero;
  readonly identity = MODEL_01_IDENTITY.hero;
  readonly assets = MODEL_01_ASSETS.hero;
  readonly icons = M01_ICONS.player;
  readonly iconSize = M01_ICON_SIZE.player;
  readonly iconStroke = M01_ICON_STROKE;
  readonly progressMax = HERO_PLAYER_PROGRESS_MAX;

  shuffled = false;

  private readonly destroyRef = inject(DestroyRef);

  constructor(private readonly music: BackgroundMusicService) {
    interval(HERO_PLAYER_TICK_MS)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }

  get playing(): boolean {
    return this.music.isPlaying;
  }

  get looping(): boolean {
    return this.music.loop;
  }

  get playLabel(): string {
    return this.playing ? this.hero.pauseLabel : this.hero.playLabel;
  }

  get progress(): number {
    return Math.round(this.music.progress * HERO_PLAYER_PROGRESS_MAX);
  }

  get progressPercent(): string {
    return `${this.progress}%`;
  }

  toggleMusic(): void {
    this.music.toggle();
  }

  restartTrack(): void {
    this.music.restart();
  }

  toggleShuffle(): void {
    this.shuffled = !this.shuffled;
  }

  toggleRepeat(): void {
    this.music.toggleLoop();
  }

  seek(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.music.seek(Number(input.value) / HERO_PLAYER_PROGRESS_MAX);
  }
}
