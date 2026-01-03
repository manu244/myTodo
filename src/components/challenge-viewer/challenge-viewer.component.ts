
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-challenge-viewer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './challenge-viewer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChallengeViewerComponent {}
