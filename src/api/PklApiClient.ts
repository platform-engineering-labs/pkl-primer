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

const API_CONFIG = {
  BASE_URL: 'https://42en865376.execute-api.us-west-2.amazonaws.com/prod',
  ENDPOINTS: {
    EVAL: '/eval',
  },

  TIMEOUT: 30000,
  DEFAULT_FORMAT: 'json' as const,

  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
  },
};

export type PklFormat =
  | 'json'
  | 'jsonnet'
  | 'pcf'
  | 'properties'
  | 'plist'
  | 'textproto'
  | 'xml'
  | 'yaml';

export interface PklEvalRequest {
  code: string;
  format?: PklFormat;
}

export interface PklEvalResponse {
  output: string;
  format: string;
  timestamp: string;
  duration: number;
}

export interface PklErrorResponse {
  error: string;
  details?: string;
}

export class PklApiClient {
  private baseUrl: string;
  private timeout: number;
  private defaultHeaders: Record<string, string>;

  constructor(config = API_CONFIG) {
    this.baseUrl = config.BASE_URL;
    this.timeout = config.TIMEOUT;
    this.defaultHeaders = { ...config.DEFAULT_HEADERS };
  }

  /**
   * Evaluate Pkl code using the AWS Lambda backend
   */
  async evaluateCode(request: PklEvalRequest): Promise<PklEvalResponse> {
    const { code, format = API_CONFIG.DEFAULT_FORMAT } = request;

    if (!code?.trim()) {
      throw new Error('Code is required and cannot be empty');
    }

    const url = `${this.baseUrl}${API_CONFIG.ENDPOINTS.EVAL}`;
    const payload = { code, format };

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);

      const response = await fetch(url, {
        method: 'POST',
        headers: this.defaultHeaders,
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData: PklErrorResponse = await response.json();
        const errorMessage = errorData.error || `HTTP ${response.status}: ${response.statusText}`;
        const fullError = errorData.details
          ? `${errorMessage}\n\n${errorData.details}`
          : errorMessage;
        throw new Error(fullError);
      }

      const result: PklEvalResponse | PklErrorResponse = await response.json();

      if ('error' in result) {
        const fullError = result.details ? `${result.error}\n\n${result.details}` : result.error;
        throw new Error(fullError);
      }

      if (!result.output) {
        throw new Error('Invalid response format from API');
      }

      return result;
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error(`Request timeout after ${this.timeout / 1000} seconds`);
      }

      if (error instanceof Error) {
        throw error;
      }

      throw new Error(`Failed to evaluate Pkl code: ${error}`);
    }
  }
}

export const pklApiClient = new PklApiClient();
