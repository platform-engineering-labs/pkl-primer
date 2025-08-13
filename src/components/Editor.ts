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

import { EditorView, basicSetup } from 'codemirror';
import { pkl } from 'codemirror-lang-pkl';
import { oneDark } from '@codemirror/theme-one-dark';

export class Editor {
  private view: EditorView | null = null;

  constructor(private container: HTMLElement) {}

  setup(): EditorView {
    this.view = new EditorView({
      doc: '',
      extensions: [basicSetup, pkl(), oneDark],
      parent: this.container,
    });
    return this.view;
  }

  getContent(): string {
    return this.view?.state.doc.toString() || '';
  }

  setContent(content: string): void {
    if (!this.view) return;

    this.view.dispatch({
      changes: {
        from: 0,
        to: this.view.state.doc.length,
        insert: content,
      },
    });
  }

  getView(): EditorView | null {
    return this.view;
  }
}
