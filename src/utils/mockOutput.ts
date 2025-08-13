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

// This is a mock implementation
// In production, this would send the code to a backend that runs: pkl eval <temp-file> -f <format>
export function generateMockOutput(code: string, format: string): string {
  const lines = code.split('\n').filter((line) => line.trim() && !line.trim().startsWith('//'));

  if (format === 'json') {
    const obj: Record<string, string | number | boolean> = {};
    lines.forEach((line) => {
      const match = line.match(/^\s*(\w+)\s*=\s*(.+)$/);
      if (match) {
        const [, key, value] = match;
        if (value.startsWith('"') && value.endsWith('"')) {
          obj[key] = value.slice(1, -1);
        } else if (value === 'true' || value === 'false') {
          obj[key] = value === 'true';
        } else if (!isNaN(Number(value))) {
          obj[key] = Number(value);
        } else {
          obj[key] = value;
        }
      }
    });
    return JSON.stringify(obj, null, 2);
  }

  if (format === 'yaml') {
    let yaml = '';
    lines.forEach((line) => {
      const match = line.match(/^\s*(\w+)\s*=\s*(.+)$/);
      if (match) {
        const [, key, value] = match;
        yaml += `${key}: ${value}\n`;
      }
    });
    return yaml;
  }

  return `# Mock ${format.toUpperCase()} output\n# To enable real rendering, implement pkl eval backend integration\n\n${code}`;
}
