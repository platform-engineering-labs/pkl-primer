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

MAX_CODE_LENGTH = 10000;

function validatePklCode(code) {
  if (!code || typeof code !== 'string') {
    return { valid: false, reason: 'Code must be a non-empty string' };
  }

  if (code.length > MAX_CODE_LENGTH) {
    return { valid: false, reason: `Code too long (max ${MAX_CODE_LENGTH} characters)` };
  }

  const dangerousPatterns = [
    // File + network access
    { pattern: /import\s+["']file:/, reason: 'File system access not allowed' },
    { pattern: /import\s+["']https?:/, reason: 'HTTP imports not allowed' },
    { pattern: /import\s+["']package:/, reason: 'Package imports not allowed' },
    { pattern: /import\s+["']projectpackage:/, reason: 'Project package imports not allowed' },

    //read variants
    { pattern: /\bread\s*\(/, reason: 'Read operations not allowed' },
    { pattern: /\bread\*\s*\(/, reason: 'Glob read operations not allowed' },
    { pattern: /\bread\?\s*\(/, reason: 'Optional read operations not allowed' },
    
    // Resource access patterns
    { pattern: /\benv\s*:/, reason: 'Environment variable access not allowed' },
    { pattern: /\bprop\s*:/, reason: 'System property access not allowed' },
    { pattern: /\bfile\s*:/, reason: 'File access not allowed' },
    { pattern: /\bhttp\s*:/, reason: 'HTTP access not allowed' },
    { pattern: /\bhttps\s*:/, reason: 'HTTPS access not allowed' },
    { pattern: /\bpackage\s*:/, reason: 'Package access not allowed' },
  ];

  for (const { pattern, reason } of dangerousPatterns) {
    if (pattern.test(code)) {
      return { valid: false, reason };
    }
  }

  return { valid: true };
}

module.exports = { validatePklCode };