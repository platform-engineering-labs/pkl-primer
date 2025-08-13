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

const { validatePklCode } = require('./validation');
const { runPklWithStdin } = require('./execution');

exports.handler = async (event, context) => {
  const startTime = Date.now();

  try {
    let body = {};
    if (event.body) {
      body = JSON.parse(event.body);
    }

    const { code, format = 'json' } = body;

    if (!code) {
      return {
        statusCode: 400,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        body: JSON.stringify({
          error: 'Missing required parameter: code',
        }),
      };
    }

    if (!format) {
      return {
        statusCode: 400,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        body: JSON.stringify({
          error: 'Missing required parameter: format',
        }),
      };
    }

    const validation = validatePklCode(code);
    if (!validation.valid) {
      return {
        statusCode: 400,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        body: JSON.stringify({
          error: 'Invalid code',
          details: validation.reason,
        }),
      };
    }

    // Minimal logging for cost optimization
    const { stdout } = await runPklWithStdin(code, format);

    const duration = Date.now() - startTime;
    console.log(`PKL_SUCCESS: ${duration}ms`);

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify({
        output: stdout.trim(),
        format: format,
        timestamp: new Date().toISOString(),
        duration: duration,
      }),
    };
  } catch (error) {
    const duration = Date.now() - startTime;
    console.error(`PKL_ERROR: ${duration}ms - ${error.message}`);

    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify({
        error: 'Pkl evaluation failed',
        details: error.message,
      }),
    };
  }
};
