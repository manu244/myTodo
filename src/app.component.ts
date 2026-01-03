
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ScheduleViewerComponent, ScheduleData } from './components/schedule-viewer/schedule-viewer.component';
import { ChallengeViewerComponent } from './components/challenge-viewer/challenge-viewer.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    ScheduleViewerComponent,
    ChallengeViewerComponent,
    FooterComponent,
  ],
})
export class AppComponent {
  activeView = signal<'main' | 'wfh' | 'office' | 'challenge'>('main');

  setView(view: 'main' | 'wfh' | 'office' | 'challenge') {
    this.activeView.set(view);
  }

  mainSchedule: ScheduleData[] = [
    {
      title: '🌅 MORNING (5:30 AM – 8:30 AM)',
      items: [
        { time: '5:30 – 5:45', activity: 'Wake up + water + breathing (no phone)' },
        { time: '5:45 – 6:30', activity: 'Exercise (cardio + bodyweight)' },
        { time: '6:30 – 6:45', activity: 'Stretch / cool down' },
        { time: '6:45 – 7:00', activity: 'Freshen up' },
        { time: '7:00 – 8:15', activity: 'Deep Coding / Learning' },
        { time: '8:15 – 8:30', activity: 'Breakfast (light & healthy)' },
      ],
    },
    {
      title: '💼 WORK HOURS (8–9 Hours)',
      items: [
        { time: '9:30 – 6:30', activity: 'Job (focus mode)' },
        { time: '—', activity: 'Water + movement every 1 hour' },
      ],
    },
    {
      title: '🌇 EVENING (7:00 PM – 10:30 PM)',
      items: [
        { time: '7:00 – 8:00', activity: 'Video Editing / Creative Skill' },
        { time: '8:00 – 8:30', activity: 'Dinner + family time' },
        { time: '8:30 – 9:30', activity: 'Light learning / reading' },
        { time: '9:30 – 9:45', activity: 'Daily review + gratitude' },
        { time: '10:00 – 10:30', activity: 'Wind down + sleep' },
      ],
    },
  ];

  wfhSchedule: ScheduleData[] = [
    this.mainSchedule[0],
    {
        title: '💼 WORK-FROM-HOME BLOCK',
        items: [
            { time: '9:00 – 11:00', activity: 'Work – Deep focus' },
            { time: '11:00 – 11:10', activity: 'Walk + stretch' },
            { time: '11:10 – 1:00', activity: 'Work' },
            { time: '1:00 – 2:00', activity: 'Lunch + short rest' },
            { time: '2:00 – 5:00', activity: 'Work' },
            { time: '5:00 – 5:30', activity: 'Break / walk' },
        ],
        notes: ['Use Pomodoro (50+10)', 'Change room once a day for freshness']
    },
    this.mainSchedule[2],
  ];

  officeSchedule: ScheduleData[] = [
    {
      title: '🌅 MORNING (Wake 30 mins earlier)',
      items: this.mainSchedule[0].items
    },
    {
        title: '🏢 OFFICE DAY TIPS',
        items: [],
        notes: [
          'Carry healthy snacks',
          'Walk after lunch 5–10 mins',
          'Avoid junk tea breaks',
        ]
    },
    {
      title: '🌇 EVENING (Strict)',
      items: this.mainSchedule[2].items,
      notes: [
          '7:00–8:00 = Skill only',
          'No lying down until 9:30 PM'
      ]
    },
  ];

  weeklyChecklist = {
    title: '📌 WEEKLY CHECKLIST',
    items: [
      { time: '', activity: 'Exercised 5 days' },
      { time: '', activity: 'Learned coding 7 days' },
      { time: '', activity: 'Edited 5+ videos' },
      { time: '', activity: 'Slept on time' },
      { time: '', activity: 'Improved discipline' },
    ]
  }
}
