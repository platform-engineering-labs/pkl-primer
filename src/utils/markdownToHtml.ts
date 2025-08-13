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

export function markdownToHtml(markdown: string): string {
  let html = markdown;

  // Headings
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');

  // Inline formatting
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  html = html.replace(/_(.*?)_/g, '<em>$1</em>');

  const blocks = html
    .split('\n\n')
    .map((block) => block.trim())
    .filter((block) => block);

  const processedBlocks = blocks.map((block) => {
    if (block.startsWith('<h')) {
      return block;
    }

    const lines = block.split('\n');

    // Handle bulleted list
    if (lines.some((line) => line.trim().startsWith('-'))) {
      const listItems = lines
        .filter((line) => line.trim().startsWith('-'))
        .map((line) => `<li>${line.trim().substring(1).trim()}</li>`);
      return `<ul>${listItems.join('')}</ul>`;
    }

    // Handle numbered list
    if (lines.some((line) => /^\s*\d+\./.test(line))) {
      const listItems = lines
        .filter((line) => /^\s*\d+\./.test(line))
        .map((line) => {
          const content = line.trim().replace(/^\d+\.\s*/, '');
          return `<li>${content}</li>`;
        });
      return `<ol>${listItems.join('')}</ol>`;
    }

    // Handle paragraph
    if (block && !block.startsWith('<')) {
      return `<p>${block}</p>`;
    }

    return block;
  });

  return processedBlocks.join('\n');
}
