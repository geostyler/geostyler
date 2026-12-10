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

import React, { useEffect, useState } from 'react';
import { InputNumber, Form, AutoComplete } from 'antd';
import { useGeoStylerData, useGeoStylerLocale } from '../../../context/GeoStylerContext/GeoStylerContext';
import { Feature } from 'geojson';
import { get as _get } from '../../../Util/NativeUtil';

import './NumberFilterField.css';

export interface NumberFilterFieldProps {
  /** Initial value set to the field */
  value?: number | undefined;
  /** Validation status */
  validateStatus?: 'success' | 'warning' | 'error' | 'validating';
  /** Callback for onChange */
  onValueChange?: ((newValue: number) => void);
  size?: 'large' | 'middle' | 'small';
  /** The selected attribute name */
  selectedAttribute?: string;
  /** The decimal seperator */
  decimalSeparator?: string;
  /** Help text shown on validation errors, defaults to the locale text */
  help?: string;
}

/**
 * Input field for a numeric filter value.
 */
export const NumberFilterField: React.FC<NumberFilterFieldProps> = ({
  decimalSeparator = '.',
  help,
  onValueChange,
  selectedAttribute,
  size,
  validateStatus = 'success',
  value
}) => {
  const data = useGeoStylerData();

  const locale = useGeoStylerLocale('NumberFilterField');

  const helpTxt = validateStatus !== 'success' ? (help || locale.help) : null;

  const format = (v?: number) => (v == null || isNaN(v) ? '' : String(v).replace('.', decimalSeparator));

  const parse = (t: string) => Number(t.replace(decimalSeparator, '.'));

  // Keep the raw text so partial input like "0," is not overwritten by the parsed number.
  const [text, setText] = useState(format(value));

  useEffect(() => {
    if (!Object.is(value, parse(text))) {
      setText(format(value));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const onAutoCompleteChange = (newText: string) => {
    setText(newText);
    if (onValueChange) {
      onValueChange(parse(newText));
    }
  };

  const sampleValues: string[] = [];
  if (data && 'exampleFeatures' in data) {
    const features = data?.exampleFeatures?.features;
    features.forEach((feature: Feature) => {
      const sampleValue = _get(feature, `properties[${selectedAttribute}]`);
      if (sampleValue !== undefined && sampleValue !== null) {
        const sampleValueString = String(sampleValue);
        if (!sampleValues.includes(sampleValueString)) {
          sampleValues.push(sampleValueString);
        }
      }
    });
  }

  return (
    <div
      className="gs-number-filter-field"
      draggable={true}
      onDragStart={(e) => e.preventDefault()}
    >
      <Form.Item
        label={locale.label}
        colon={false}
        validateStatus={validateStatus}
        help={helpTxt}
        hasFeedback={true}
      >
        {
          sampleValues.length > 0 ?
            <AutoComplete
              onChange={onAutoCompleteChange}
              options={sampleValues.map((val) => ({ value: format(Number(val)) || val }))}
              placeholder={locale.placeholder}
              size={size}
              value={text}
            />
            :
            <InputNumber
              decimalSeparator={decimalSeparator}
              defaultValue={value}
              onChange={onValueChange}
              placeholder={locale.placeholder}
              size={size}
              value={value}
            />
        }
      </Form.Item>
    </div>
  );
};
