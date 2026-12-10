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

import { render } from '@testing-library/react';
import { InputScaleDenominator } from './InputScaleDenominator';

describe('InputScaleDenominator', () => {
  it('updates the displayed values when the scale denominator prop changes', () => {
    const component = render(
      <InputScaleDenominator scaleDenominator={{ min: 12, max: 24 }} />
    );
    const inputs = component.container.querySelectorAll<HTMLInputElement>('.gs-scaledenominator input');

    expect(inputs[0].value).toBe('12');
    expect(inputs[1].value).toBe('24');

    component.rerender(
      <InputScaleDenominator scaleDenominator={{ min: 34, max: 56 }} />
    );

    expect(inputs[0].value).toBe('34');
    expect(inputs[1].value).toBe('56');

    component.rerender(
      <InputScaleDenominator scaleDenominator={{ min: 0, max: 0 }} />
    );

    expect(inputs[0].value).toBe('0');
    expect(inputs[1].value).toBe('0');
  });
});
