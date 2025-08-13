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

export async function loadSteps(): Promise<Step[]> {
  const steps: Step[] = [];

  // Load Step 0 (Welcome) content
  try {
    const [contentResponse, codeResponse] = await Promise.all([
      fetch('/content/steps/00-welcome/content.md'),
      fetch('/content/steps/00-welcome/main.pkl'),
    ]);

    const content = contentResponse.ok
      ? await contentResponse.text()
      : `# Welcome to Pkl

Pkl (pronounced "Pickle") is a configuration-as-code language for producing configuration files from Pkl programs.

Click "Next" to begin!`;
    const code = codeResponse.ok
      ? await codeResponse.text()
      : `// Welcome to Pkl!
message = "Hello, Pkl!"
language = "Pkl"`;

    steps.push({
      id: '0',
      title: 'Step 0: Welcome',
      content,
      code,
    });
  } catch (error) {
    steps.push({
      id: '0',
      title: 'Step 0: Welcome',
      content: `# Welcome to Pkl

Pkl (pronounced "Pickle") is a configuration-as-code language for producing configuration files from Pkl programs.

Click "Next" to begin!`,
      code: `// Welcome to Pkl!
message = "Hello, Pkl!"
language = "Pkl"`,
    });
  }

  // Load tutorial steps
  const stepTitles = [
    'Basic values and eval',
    'Objects and properties',
    'Collections, elements, and entries',
    'Module headers and imports',
    'Amends and extends (preview)',
    'Strings: interpolation and custom delimiters',
    'Control: if and let (with when)',
    'For-generators and late binding',
    'Types and nullability',
    'Constraints and refined types',
    'Custom validation and readable errors',
    'Functions and computed members',
    'Classes and type aliases',
    'Templates: Writing and Using',
    'Style essentials',
    'Standard library and packages (next steps)',
  ];

  // Map to actual folder names
  const folderNames = [
    'basic-values',
    'objects-properties',
    'elements-entries',
    'module-headers-imports',
    'amends-vs-extends',
    'strings',
    'control-if-let',
    'generators-late-binding',
    'types-nullability',
    'constraints',
    'custom-errors',
    'functions',
    'classes-type-aliases',
    'writing-templates',
    'style-essentials',
    'stdlib-next-steps',
  ];

  for (let i = 1; i <= 16; i++) {
    const stepId = String(i);
    const paddedId = i < 10 ? `0${i}` : String(i);
    const folderName = `${paddedId}-${folderNames[i - 1]}`;

    try {
      const contentUrl = `/content/steps/${folderName}/content.md`;
      const codeUrl = `/content/steps/${folderName}/main.pkl`;

      const [contentResponse, codeResponse] = await Promise.all([
        fetch(contentUrl),
        fetch(codeUrl),
      ]);

      const content = contentResponse.ok
        ? await contentResponse.text()
        : `# Step ${i} - ${stepTitles[i - 1]}\n\nContent not found. Please check if the file exists at: ${contentUrl}`;
      const code = codeResponse.ok
        ? await codeResponse.text()
        : `// Code not found. Please check if the file exists at: ${codeUrl}\n\nserviceName = "example"\nport = 8080\nreplicas = 2`;

      steps.push({
        id: stepId,
        title: `Step ${i}: ${stepTitles[i - 1]}`,
        content,
        code,
      });
    } catch (error) {
      steps.push({
        id: stepId,
        title: `Step ${i}: ${stepTitles[i - 1]}`,
        content: `# Step ${i} - ${stepTitles[i - 1]}\n\nError loading content: ${error}`,
        code: `// Error loading code: ${error}\n\nserviceName = "example"\nport = 8080\nreplicas = 2`,
      });
    }
  }

  return steps;
}
