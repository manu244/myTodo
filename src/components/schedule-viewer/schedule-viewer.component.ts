
import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ScheduleItem {
  time: string;
  activity: string;
}

export interface ScheduleData {
  title: string;
  items: ScheduleItem[];
  notes?: string[];
}

@Component({
  selector: 'app-schedule-viewer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './schedule-viewer.component.html',
  styleUrls: ['./schedule-viewer.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScheduleViewerComponent {
  scheduleData = input.required<ScheduleData[]>();
  
  checkedItems = signal<Set<string>>(new Set());

  isItemChecked(item: ScheduleItem): boolean {
    return this.checkedItems().has(item.activity);
  }

  toggleItem(item: ScheduleItem): void {
    this.checkedItems.update(currentSet => {
      const newSet = new Set(currentSet);
      if (newSet.has(item.activity)) {
        newSet.delete(item.activity);
      } else {
        newSet.add(item.activity);
      }
      return newSet;
    });
  }
}
