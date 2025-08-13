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

import { Step } from './types/Step.js';
import { loadSteps } from './utils/stepLoader.js';
import { markdownToHtml } from './utils/markdownToHtml.js';
import { Editor } from './components/Editor.js';
import { StepList } from './components/StepList.js';
import { OutputPanel } from './components/OutputPanel.js';
import { pklApiClient, PklEvalRequest, PklFormat } from './api/PklApiClient.js';

export class PklTutorial {
  private currentStep: string = '0';
  private steps: Step[] = [];
  private editor: Editor;
  private stepList: StepList;
  private outputPanel: OutputPanel;

  // DOM elements
  private prevBtn: HTMLButtonElement;
  private nextBtn: HTMLButtonElement;
  private contentArea: HTMLElement;
  private renderBtn: HTMLButtonElement;
  private formatSelect: HTMLSelectElement;
  private stepProgress: HTMLElement;

  constructor() {
    // Get DOM elements
    this.prevBtn = document.getElementById('prevBtn') as HTMLButtonElement;
    this.nextBtn = document.getElementById('nextBtn') as HTMLButtonElement;
    this.contentArea = document.getElementById('contentArea')!;
    this.renderBtn = document.getElementById('renderBtn') as HTMLButtonElement;
    this.formatSelect = document.getElementById('formatSelect') as HTMLSelectElement;
    this.stepProgress = document.getElementById('stepProgress')!;

    // Initialize components
    const editorContainer = document.getElementById('editorContainer')!;
    this.editor = new Editor(editorContainer);

    const stepListElement = document.getElementById('stepList')!;
    const overlay = document.getElementById('overlay')!;
    this.stepList = new StepList(stepListElement, overlay, (stepId) => {
      this.currentStep = stepId;
      this.updateUI();
    });

    const outputContent = document.getElementById('outputContent')!;
    const outputHeader = document.getElementById('outputHeader')!;
    this.outputPanel = new OutputPanel(outputContent, outputHeader);

    this.init();
  }

  async init() {
    this.steps = await loadSteps();
    this.setupEventListeners();
    this.editor.setup();
    this.stepList.populate(this.steps);
    this.updateUI();
  }

  private setupEventListeners() {
    // Nav
    this.prevBtn.addEventListener('click', () => this.goToPreviousStep());
    this.nextBtn.addEventListener('click', () => this.goToNextStep());

    // Step list toggle
    const stepListToggle = document.getElementById('stepListToggle') as HTMLButtonElement;
    const overlay = document.getElementById('overlay')!;
    stepListToggle.addEventListener('click', () => this.stepList.toggle());
    overlay.addEventListener('click', () => this.stepList.hide());

    // Render button
    this.renderBtn.addEventListener('click', () => this.renderCode());

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      const editorView = this.editor.getView();
      const isEditorFocused = editorView && editorView.hasFocus;

      // Check if user is typing in any input/textarea
      const activeElement = document.activeElement as HTMLElement;
      const isTypingInInput =
        activeElement &&
        (activeElement.tagName === 'INPUT' ||
          activeElement.tagName === 'TEXTAREA' ||
          activeElement.contentEditable === 'true');

      // Ctrl/Cmd + Enter for render (works everywhere)
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.renderCode();
        }
      }

      // Escape to close menu (works everywhere)
      if (e.key === 'Escape') {
        this.stepList.hide();
      }

      // Handle navigation keys when NOT focused on editor
      if (!isEditorFocused && !isTypingInInput) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this.goToPreviousStep();
        }

        if (e.key === 'ArrowRight') {
          e.preventDefault();
          this.goToNextStep();
        }
      }
    });
  }

  private updateUI() {
    const step = this.getCurrentStep();
    if (!step) return;

    // Update step progress
    const stepNumber = this.currentStep === '0' ? 0 : parseInt(this.currentStep);
    this.stepProgress.textContent = `Step ${stepNumber} of 16`;

    // Update content
    if (step.content) {
      this.contentArea.innerHTML = markdownToHtml(step.content);
    } else {
      this.contentArea.innerHTML =
        '<div style="padding: 40px;"><h1>Loading...</h1><p>Content loading...</p></div>';
    }

    // Update code
    if (step.code) {
      this.editor.setContent(step.code);
    } else if (this.currentStep !== '0') {
      this.editor.setContent(
        '// Loading Pkl content...\n\nserviceName = "example"\nport = 8080\nreplicas = 2'
      );
    }

    const currentIndex = this.steps.findIndex((s) => s.id === this.currentStep);
    this.prevBtn.disabled = currentIndex <= 0;
    this.nextBtn.disabled = currentIndex >= this.steps.length - 1;

    this.stepList.updateActiveStep(this.currentStep);

    const codePanel = document.querySelector('.code-panel') as HTMLElement;
    if (step.code) {
      codePanel.style.display = 'flex';
    } else {
      codePanel.style.display = 'none';
    }

    this.outputPanel.reset();
  }

  private getCurrentStep(): Step | undefined {
    return this.steps.find((s) => s.id === this.currentStep);
  }

  private goToPreviousStep() {
    const currentIndex = this.steps.findIndex((s) => s.id === this.currentStep);
    if (currentIndex > 0) {
      this.currentStep = this.steps[currentIndex - 1].id;
      this.updateUI();
    }
  }

  private goToNextStep() {
    const currentIndex = this.steps.findIndex((s) => s.id === this.currentStep);
    if (currentIndex < this.steps.length - 1) {
      this.currentStep = this.steps[currentIndex + 1].id;
      this.updateUI();
    }
  }

  private async renderCode() {
    const code = this.editor.getContent();
    const format = this.formatSelect.value as PklFormat;

    this.renderBtn.disabled = true;
    this.renderBtn.textContent = 'Rendering...';

    try {
      const request: PklEvalRequest = { code, format };
      const result = await pklApiClient.evaluateCode(request);

      this.outputPanel.setOutput(result.output, format);
    } catch (error) {
      this.outputPanel.setError(error instanceof Error ? error.message : String(error));
    } finally {
      this.renderBtn.disabled = false;
      this.renderBtn.textContent = 'Render';
    }
  }
}
