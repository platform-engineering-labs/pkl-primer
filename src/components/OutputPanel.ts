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

export class OutputPanel {
  constructor(
    private contentElement: HTMLElement,
    private headerElement: HTMLElement
  ) {}

  setOutput(content: string, format: string): void {
    this.headerElement.textContent = `Output (${format.toUpperCase()})`;
    this.contentElement.textContent = content;
    this.contentElement.className = 'output-content output-success';
    console.log('Output set with classes:', this.contentElement.className);
  }

  setError(error: string): void {
    this.headerElement.textContent = 'Error';
    this.contentElement.className = 'output-content output-error';
    console.log('Error set with classes:', this.contentElement.className);
    this.contentElement.textContent = error;
  }

  reset(): void {
    this.contentElement.textContent = 'Click "Render" to see the output here...';
    this.contentElement.className = 'output-content';
    this.headerElement.textContent = 'Output';
  }

  isEmpty(): boolean {
    return (
      !this.contentElement.textContent ||
      this.contentElement.textContent === 'Click "Render" to see the output here...'
    );
  }
}
