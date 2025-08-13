/*
 * Copyright 2025 Platform Engineering Labs Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { Step } from '../types/Step.js';

export class StepList {
  private visitedSteps: Set<string> = new Set();

  constructor(
    private container: HTMLElement,
    private overlay: HTMLElement,
    private onStepSelect: (stepId: string) => void
  ) {}

  populate(steps: Step[]): void {
    this.container.innerHTML = '';

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];

      const button = document.createElement('button');
      button.className = 'step-list-item';
      button.dataset.step = step.id;
      button.textContent = step.title;

      button.addEventListener('click', () => {
        this.onStepSelect(step.id);
        this.hide();
      });

      this.container.appendChild(button);
    }
  }

  updateActiveStep(currentStepId: string): void {
    this.visitedSteps.add(currentStepId);

    this.container.querySelectorAll('.step-list-item').forEach((item) => {
      const element = item as HTMLElement;
      const stepId = element.dataset.step!;

      item.classList.toggle('active', stepId === currentStepId);
    });
  }

  toggle(): void {
    const isVisible = this.container.classList.contains('show');
    if (isVisible) {
      this.hide();
    } else {
      this.show();
    }
  }

  show(): void {
    this.container.classList.add('show');
    this.overlay.classList.add('show');
  }

  hide(): void {
    this.container.classList.remove('show');
    this.overlay.classList.remove('show');
  }
}
