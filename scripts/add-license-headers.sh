#!/bin/bash

# pasted from: https://www.apache.org/licenses/LICENSE-2.0#apply
HEADER='/*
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

'

has_license_header() {
    file="$1"
    head -5 "$file" | grep -q "Licensed under the Apache License, Version 2.0"
}

add_header_to_file() {
    file="$1"
    header="$2"
    
    if has_license_header "$file"; then
        echo "Skipping $file - already has license header"
        return
    fi
    
    temp_file=$(mktemp)
    echo -n "$header" > "$temp_file"
    cat "$file" >> "$temp_file"
    mv "$temp_file" "$file"
    echo "Added license header to $file"
}

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"

echo "Adding license headers to JS, TS files..."

find "$ROOT_DIR" \( -name "*.js" -o -name "*.ts" \) \
    -not -path "*/node_modules/*" \
    -not -path "*/dist/*" \
    -not -path "*/build/*" \
    -not -path "*/.git/*" \
    -type f | while read -r file; do
    add_header_to_file "$file" "$HEADER"
done