/* Released under the BSD 2-Clause License
 *
 * Copyright © 2018-present, terrestris GmbH & Co. KG and GeoStyler contributors
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * * Redistributions of source code must retain the above copyright notice,
 *   this list of conditions and the following disclaimer.
 *
 * * Redistributions in binary form must reproduce the above copyright notice,
 *   this list of conditions and the following disclaimer in the documentation
 *   and/or other materials provided with the distribution.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
 * POSSIBILITY OF SUCH DAMAGE.
 */

import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import { Filter } from 'geostyler-style';
import { vi } from 'vitest';
import { FilterTree } from './FilterTree';

describe('FilterTree', () => {

  it('is defined', () => {
    expect(FilterTree).toBeDefined();
  });

  it('renders correctly', () => {
    const field = render(<FilterTree />);
    expect(field.container).toBeInTheDocument();
  });

  it('keeps all filters if one is dropped on the root', () => {
    const filter: Filter = ['&&', ['==', 'name', 'a'], ['==', 'name', 'b']];
    const onFilterChange = vi.fn();
    const field = render(<FilterTree filter={filter} onFilterChange={onFilterChange} />);
    const root = field.container.querySelector('.and-filter .ant-tree-node-content-wrapper');
    const first = field.container.querySelector('.comparison-filter .ant-tree-node-content-wrapper');

    fireEvent.dragStart(first);
    fireEvent.dragEnter(root);
    fireEvent.dragOver(root);
    fireEvent.drop(root);

    expect(onFilterChange).toHaveBeenCalledWith(['&&', ['==', 'name', 'b'], ['==', 'name', 'a']]);
  });
});
