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

const { spawn } = require('child_process');

const PKL_EXECUTION_TIMEOUT = 30000;

async function runPklWithStdin(code, format) {
  return new Promise((resolve, reject) => {
    console.log('Spawning pkl process...');

    const pkl = spawn('/usr/local/bin/pkl', [
      'eval',
      '-',
      '--format', format,
      '--allowed-modules', '', // No external modules 
      '--allowed-resources', '', // No external resources 
      '--no-cache', // no cache (could leak info)
      '--no-project', // no project settings (prevents env var access)
    ], {
      stdio: ['pipe', 'pipe', 'pipe'],
      env: {
        PATH: '/usr/local/bin:/usr/bin:/bin',
        LANG: 'en_US.UTF-8',
      },
    });

    let stdout = '';
    let stderr = '';
    let resolved = false;

    const timeout = setTimeout(() => {
      if (!resolved) {
        resolved = true;
        console.log('Killing pkl process due to timeout');
        pkl.kill('SIGTERM');
        reject(new Error('Pkl evaluation timed out'));
      }
    }, PKL_EXECUTION_TIMEOUT);

    pkl.stdout.on('data', (data) => {
      stdout += data.toString();
    });

    pkl.stderr.on('data', (data) => {
      stderr += data.toString();
    });

    pkl.on('exit', (code, signal) => {
      if (!resolved) {
        resolved = true;
        clearTimeout(timeout);

        if (code === 0) {
          resolve({ stdout, stderr });
        } else {
          console.log(`Pkl process exited with code ${code}, signal ${signal}`);
          reject(new Error(`Pkl process failed:\n${stderr}`));
        }
      }
    });

    pkl.on('error', (err) => {
      if (!resolved) {
        resolved = true;
        clearTimeout(timeout);
        reject(err);
      }
    });

    console.log('Writing code to stdin...');
    pkl.stdin.write(code);
    console.log('Closing stdin...');
    pkl.stdin.end();
  });
}

module.exports = { runPklWithStdin };