
import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="mt-12 py-8 text-center text-slate-500 dark:text-slate-400">
      <div class="max-w-md mx-auto p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md border border-slate-200 dark:border-gray-700">
        <p class="text-lg italic">“You don’t need motivation.</p>
        <p class="text-lg mt-2">You need a <span class="font-bold text-indigo-500">printed schedule + daily ticks</span>.”</p>
      </div>
    </footer>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {}
