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
import {
  RuleGenerator,
  RuleGeneratorProps
} from './RuleGenerator';
import { fireEvent, render, screen } from '@testing-library/react';
import { VectorData } from 'geostyler-data';
import { FillSymbolizer, Rule } from 'geostyler-style';
import { vi } from 'vitest';
import { GeoStylerContext } from '../../context/GeoStylerContext/GeoStylerContext';

describe('RuleGenerator', () => {

  const props: RuleGeneratorProps = {};

  it('is defined', () => {
    expect(RuleGenerator).toBeDefined();
  });


  it('renders correctly', () => {
    const ruleGenerator = render(<RuleGenerator {...props} />);
    expect(ruleGenerator.container).toBeInTheDocument();
  });

  describe('generates the rules with the selected settings', () => {
    const data = {
      schema: { type: 'object', properties: { value: { type: 'number' } } },
      exampleFeatures: {
        type: 'FeatureCollection',
        features: [1, 2, 3, 10, 11, 12, 50, 51, 52, 100, 101, 500].map(value => ({
          type: 'Feature', geometry: { type: 'Polygon', coordinates: [] }, properties: { value }
        }))
      }
    } as unknown as VectorData;

    const select = (container: HTMLElement, selector: string, option: string) => {
      fireEvent.mouseDown(container.querySelector(`${selector} .ant-select-selector`));
      fireEvent.click(screen.getByText(option, { selector: '.ant-select-item-option-content' }));
    };

    const setup = (classification: string) => {
      const onRulesChange = vi.fn<(rules: Rule[]) => void>();
      const { container } = render(
        <GeoStylerContext.Provider value={{ data }}>
          <RuleGenerator colorRamps={{ RedBlue: ['#ff0000', '#0000ff'] }} onRulesChange={onRulesChange} />
        </GeoStylerContext.Provider>
      );
      select(container, '.gs-color-ramp-select', 'RedBlue');
      select(container, '.gs-attribute-combo', 'value (number)');
      select(container, '.classification-combo', classification);
      const numberInput = container.querySelector<HTMLInputElement>('.ant-input-number-input');
      const button = container.querySelector<HTMLButtonElement>('.gs-rule-generator-submit-button');
      return { container, onRulesChange, numberInput, button };
    };

    it('uses the color space', () => {
      const { container, onRulesChange, numberInput, button } = setup('Equal Interval');
      fireEvent.change(numberInput, { target: { value: '3' } });
      select(container, '.color-space-select', 'RGB');
      fireEvent.click(button);

      const colors = onRulesChange.mock.calls[0][0].map(rule => (rule.symbolizers[0] as FillSymbolizer).color);
      expect(colors).toEqual(['#ff0000', '#800080', '#0000ff']);
    });

    it('keeps the number of rules for kmeans', () => {
      const { container, onRulesChange, numberInput, button } = setup('k-Means');
      fireEvent.change(numberInput, { target: { value: '3' } });
      fireEvent.click(button);
      expect(onRulesChange.mock.calls[0][0]).toHaveLength(3);
      expect(numberInput).toHaveValue('3');

      fireEvent.click(container.querySelector('.ant-switch'));
      fireEvent.click(button);
      expect(onRulesChange.mock.calls[1][0]).toHaveLength(4);
      expect(numberInput).toHaveValue('3');
    });
  });

});
