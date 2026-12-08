<!--
 * Released under the BSD 2-Clause License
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
 *
-->

This demonstrates the usage of the `NumberFilterField` component.

Basic usage without sample data:

```jsx
import React, { useState } from "react";
import { NumberFilterField } from "geostyler";

function NumberFilterFieldExample() {
  const [value, setValue] = useState(100000);

  return (
    <>
      <NumberFilterField value={value} onValueChange={setValue} />
      <div>Current value: {value}</div>
    </>
  );
}

<NumberFilterFieldExample />;
```

With sample data, the component offers numeric values found in the features.
Repeated values appear only once:

```jsx
import React, { useState } from "react";
import { GeoStylerContext, NumberFilterField } from "geostyler";

function NumberFilterFieldExample() {
  const [value, setValue] = useState();

  const context = {
    data: {
      schema: {
        type: "object",
        properties: {
          population: { type: "number" },
        },
      },
      exampleFeatures: {
        type: "FeatureCollection",
        features: [12, 12, 24, 0].map((population, index) => ({
          type: "Feature",
          id: index,
          properties: { population },
          geometry: {
            type: "Point",
            coordinates: [index, 0],
          },
        })),
      },
    },
  };

  return (
    <GeoStylerContext.Provider value={context}>
      <NumberFilterField
        selectedAttribute="population"
        value={value}
        onValueChange={setValue}
      />
      <div>Current value: {value === undefined ? "-" : value}</div>
    </GeoStylerContext.Provider>
  );
}

<NumberFilterFieldExample />;
```

Try entering `12` to see the `12` suggestion only once, even though it occurs in
two features. Entering `0` also shows the zero-valued sample.
