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

import FilterUtil from './FilterUtil';
import { Filter, Rule } from 'geostyler-style';
import TestUtil from './TestUtil';

describe('FilterUtil', () => {

  let filter: Filter;

  beforeEach(() => {
    filter = TestUtil.getDummyGsFilter();
  });

  describe('handleSimpleFilter', () => {
    const dummyData = TestUtil.getComplexGsDummyData();
    const feature = dummyData.exampleFeatures.features[0];

    describe('equality operator (==)', () => {
      it('returns true when values are equal', () => {
        feature.properties.name = 'Berlin';
        const simpleFilter: Filter = ['==', 'name', 'Berlin'];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(true);
      });

      it('returns false when values are not equal', () => {
        feature.properties.name = 'Berlin';
        const simpleFilter: Filter = ['==', 'name', 'Munich'];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(false);
      });

      it('works with numeric values', () => {
        feature.properties.population = 100000;
        const simpleFilter: Filter = ['==', 'population', 100000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(true);
      });
    });

    describe('inequality operator (!=)', () => {
      it('returns true when values are not equal', () => {
        feature.properties.name = 'Berlin';
        const simpleFilter: Filter = ['!=', 'name', 'Munich'];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(true);
      });

      it('returns false when values are equal', () => {
        feature.properties.name = 'Berlin';
        const simpleFilter: Filter = ['!=', 'name', 'Berlin'];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(false);
      });
    });

    describe('contains operator (*=)', () => {
      it('returns true when value contains substring', () => {
        feature.properties.name = 'Berlin City';
        const simpleFilter: Filter = ['*=', 'name', 'Berlin'];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(true);
      });

      it('returns false when value does not contain substring', () => {
        feature.properties.name = 'Munich';
        const simpleFilter: Filter = ['*=', 'name', 'Berlin'];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(false);
      });

      it('returns false when substring is longer than value', () => {
        feature.properties.name = 'Ber';
        const simpleFilter: Filter = ['*=', 'name', 'Berlin'];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(false);
      });

      it('returns false when value is undefined', () => {
        feature.properties.name = undefined;
        const simpleFilter: Filter = ['*=', 'name', 'Berlin'];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(false);
      });
    });

    describe('less than operator (<)', () => {
      it('returns true when value is less than filter value', () => {
        feature.properties.population = 50000;
        const simpleFilter: Filter = ['<', 'population', 100000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(true);
      });

      it('returns false when value is equal to filter value', () => {
        feature.properties.population = 100000;
        const simpleFilter: Filter = ['<', 'population', 100000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(false);
      });

      it('returns false when value is greater than filter value', () => {
        feature.properties.population = 150000;
        const simpleFilter: Filter = ['<', 'population', 100000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(false);
      });
    });

    describe('less than or equal operator (<=)', () => {
      it('returns true when value is less than filter value', () => {
        feature.properties.population = 50000;
        const simpleFilter: Filter = ['<=', 'population', 100000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(true);
      });

      it('returns true when value equals filter value', () => {
        feature.properties.population = 100000;
        const simpleFilter: Filter = ['<=', 'population', 100000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(true);
      });

      it('returns false when value is greater than filter value', () => {
        feature.properties.population = 150000;
        const simpleFilter: Filter = ['<=', 'population', 100000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(false);
      });
    });

    describe('greater than operator (>)', () => {
      it('returns true when value is greater than filter value', () => {
        feature.properties.population = 150000;
        const simpleFilter: Filter = ['>', 'population', 100000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(true);
      });

      it('returns false when value is equal to filter value', () => {
        feature.properties.population = 100000;
        const simpleFilter: Filter = ['>', 'population', 100000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(false);
      });

      it('returns false when value is less than filter value', () => {
        feature.properties.population = 50000;
        const simpleFilter: Filter = ['>', 'population', 100000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(false);
      });
    });

    describe('greater than or equal operator (>=)', () => {
      it('returns true when value is greater than filter value', () => {
        feature.properties.population = 150000;
        const simpleFilter: Filter = ['>=', 'population', 100000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(true);
      });

      it('returns true when value equals filter value', () => {
        feature.properties.population = 100000;
        const simpleFilter: Filter = ['>=', 'population', 100000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(true);
      });

      it('returns false when value is less than filter value', () => {
        feature.properties.population = 50000;
        const simpleFilter: Filter = ['>=', 'population', 100000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(false);
      });
    });

    describe('between operator (<=x<=)', () => {
      it('returns true when value is within range', () => {
        feature.properties.population = 150000;
        const simpleFilter: Filter = ['<=x<=', 'population', 100000, 200000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(true);
      });

      it('returns true when value equals lower boundary', () => {
        feature.properties.population = 100000;
        const simpleFilter: Filter = ['<=x<=', 'population', 100000, 200000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(true);
      });

      it('returns true when value equals upper boundary', () => {
        feature.properties.population = 200000;
        const simpleFilter: Filter = ['<=x<=', 'population', 100000, 200000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(true);
      });

      it('returns false when value is below lower boundary', () => {
        feature.properties.population = 50000;
        const simpleFilter: Filter = ['<=x<=', 'population', 100000, 200000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(false);
      });

      it('returns false when value is above upper boundary', () => {
        feature.properties.population = 300000;
        const simpleFilter: Filter = ['<=x<=', 'population', 100000, 200000];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(false);
      });

      it('works with decimal values', () => {
        feature.properties.temperature = 23.5;
        const simpleFilter: Filter = ['<=x<=', 'temperature', 20.0, 25.0];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(true);
      });

      it('works with negative values', () => {
        feature.properties.altitude = -5;
        const simpleFilter: Filter = ['<=x<=', 'altitude', -10, 0];
        const result = FilterUtil.handleSimpleFilter(simpleFilter, feature);
        expect(result).toBe(true);
      });
    });

    describe('unknown operator', () => {
      it('throws an error for unknown comparison operator', () => {
        feature.properties.name = 'Berlin';
        const simpleFilter: any = ['~=', 'name', 'Berlin'];
        expect(() => {
          FilterUtil.handleSimpleFilter(simpleFilter, feature);
        }).toThrow('Cannot parse Filter. Unknown comparison operator.');
      });
    });
  });

  describe('featureMatchesFilter', () => {
    it('returns true if a feature matches the filter', () => {
      const dummyData = TestUtil.getComplexGsDummyData();
      const matchingFeature = dummyData.exampleFeatures.features[0];
      matchingFeature.properties.state = 'germany';
      matchingFeature.properties.population = 150000;
      matchingFeature.properties.name = 'NotSchalke';
      const matches = FilterUtil.featureMatchesFilter(filter, matchingFeature);
      expect(matches).toBe(true);
    });

    it('returns false if a feature does not match the filter', () => {
      const dummyData = TestUtil.getComplexGsDummyData();
      const matchingFeature = dummyData.exampleFeatures.features[0];
      matchingFeature.properties.state = 'belgium';
      matchingFeature.properties.population = 150000;
      matchingFeature.properties.name = 'NotSchalke';
      const matches = FilterUtil.featureMatchesFilter(filter, matchingFeature);
      expect(matches).toBe(false);
    });
  });

  describe('getMatches', () => {
    it('returns an array of all matched features', () => {
      const dummyData = TestUtil.getComplexGsDummyData();
      dummyData.exampleFeatures.features[0].properties.state = 'germany';
      dummyData.exampleFeatures.features[0].properties.population = 150000;
      dummyData.exampleFeatures.features[0].properties.name = 'NotSchalke';
      const matchingFeature = dummyData.exampleFeatures.features[0];
      const matches = FilterUtil.getMatches(filter, dummyData);
      expect(matches).toEqual([matchingFeature]);
    });

    it('returns an empty array if no matches found', () => {
      const dummyData = TestUtil.getComplexGsDummyData();
      const matches = FilterUtil.getMatches(filter, dummyData);
      expect(matches).toHaveLength(0);
    });
  });

  describe('calculateCountAndDuplicates', () => {
    it('returns the right number of duplicates, not considering scale constraints', () => {
      const dummyData = TestUtil.getComplexGsDummyData();
      const filter2 = TestUtil.getDummyGsFilter();

      dummyData.exampleFeatures.features[0].properties.state = 'germany';
      dummyData.exampleFeatures.features[0].properties.population = 150000;
      dummyData.exampleFeatures.features[0].properties.name = 'NotSchalke';

      const rules: Rule[] = [{
        name: 'rule1',
        symbolizers: []
      }, {
        name: 'rule2',
        symbolizers: [],
        filter: filter2
      }];

      const result = FilterUtil.calculateCountAndDuplicates(rules, dummyData);

      expect(result.duplicates[0]).toBeCloseTo(1);
      expect(result.duplicates[1]).toBeCloseTo(1);
    });
    it('returns the right number of duplicates per scale', () => {
      const dummyData = TestUtil.getComplexGsDummyData();

      dummyData.exampleFeatures.features[0].properties.state = 'germany';
      dummyData.exampleFeatures.features[0].properties.population = 150000;
      dummyData.exampleFeatures.features[0].properties.name = 'NotSchalke';

      const rules: Rule[] = [
        {
          name: 'Mehr als 4',
          symbolizers: [
            {
              kind: 'Mark',
              wellKnownName: 'circle'
            }
          ],
          filter: [
            '>',
            'pop',
            4000000
          ],
          scaleDenominator: {
            max: 10000,
            min: 0
          }
        },
        {
          name: 'Mehr als 8',
          symbolizers: [
            {
              kind: 'Mark',
              wellKnownName: 'circle',
              color: '#0E1058'
            }
          ],
          filter: [
            '>',
            'pop',
            8000000
          ],
          scaleDenominator: {
            max: 10000,
            min: 0
          }
        },
        {
          name: 'Mehr als 4',
          symbolizers: [
            {
              kind: 'Mark',
              wellKnownName: 'circle',
              color: '#0E1058'
            }
          ],
          filter: [
            '>',
            'pop',
            4000000
          ],
          scaleDenominator: {
            min: 10000,
            max: 0
          }
        },
        {
          name: 'Mehr als 8',
          symbolizers: [
            {
              kind: 'Mark',
              wellKnownName: 'circle',
              color: '#0E1058'
            }
          ],
          filter: [
            '>',
            'pop',
            8000000
          ],
          scaleDenominator: {
            min: 10000,
            max: null
          }
        }
      ];

      const result = FilterUtil.calculateCountAndDuplicates(rules, dummyData);

      expect(result.duplicates[0]).toBe(13);
      expect(result.duplicates[1]).toBe(9);
      expect(result.duplicates[2]).toBe(13);
      expect(result.duplicates[3]).toBe(9);
    });
    it('calculates the right amounts and duplicates for else rules', () => {
      const dummyData = TestUtil.getComplexGsDummyData();

      const rules: Rule[] = [
        {
          name: 'More than 4',
          symbolizers: [
            {
              kind: 'Mark',
              wellKnownName: 'circle'
            }
          ],
          filter: [
            '>',
            'pop',
            4000000
          ]
        },
        {
          name: 'Everything else',
          symbolizers: [
            {
              kind: 'Mark',
              wellKnownName: 'circle',
              color: '#0E1058'
            }
          ],
          elseRule: true
        }
      ];

      const result = FilterUtil.calculateCountAndDuplicates(rules, dummyData);

      expect(result.counts[0]).toBe(7);
      expect(result.counts[1]).toBe(9);
      expect(result.duplicates[0]).toBe(0);
      expect(result.duplicates[1]).toBe(0);
    });
  });

  describe('positionArrayAsString', () => {
    it('transforms positionArrays to strings as expected', () => {
      const array1 = [1, 3, 6, 2];
      const array2 = [3, 3, 5];
      const array3 = [4, 7];
      const string1 = '[1][3][6][2]';
      const string2 = '[3][3][5]';
      const string3 = '[4][7]';
      expect(FilterUtil.positionArrayAsString(array1)).toEqual(string1);
      expect(FilterUtil.positionArrayAsString(array2)).toEqual(string2);
      expect(FilterUtil.positionArrayAsString(array3)).toEqual(string3);
    });
  });

  describe('positionStringAsArray', () => {
    it('transforms positionStrings to arrays as expected', () => {
      const array1 = [1, 3, 6, 2];
      const array2 = [3, 3, 5];
      const array3 = [4, 7];
      const string1 = '[1][3][6][2]';
      const string2 = '[3][3][5]';
      const string3 = '[4][7]';
      expect(FilterUtil.positionStringAsArray(string1)).toEqual(array1);
      expect(FilterUtil.positionStringAsArray(string2)).toEqual(array2);
      expect(FilterUtil.positionStringAsArray(string3)).toEqual(array3);
    });
  });

  describe('getFilterAtPosition', () => {
    it('returns the expected filter', () => {
      expect(FilterUtil.getFilterAtPosition(filter, '')).toEqual(filter);
      expect(FilterUtil.getFilterAtPosition(filter, '[1]')).toEqual(filter[1]);
      expect(FilterUtil.getFilterAtPosition(filter, '[1][1]')).toEqual(filter[1][1]);
      expect(FilterUtil.getFilterAtPosition(filter, '[1][2]')).toEqual(filter[1][2]);
      expect(FilterUtil.getFilterAtPosition(filter, '[2][1]')).toEqual(filter[2][1]);
    });
  });

  describe('removeFilter', () => {
    it('removes a filter at a given position', () => {
      const got1: Filter = [
        '&&',
        [
          '||',
          ['>=', 'population', 100000],
          ['<', 'population', 200000]
        ],
        [
          '!',
          ['==', 'name', 'Schalke']
        ]
      ];
      const newFilter1 = FilterUtil.removeFilter(filter, '[1]');
      expect(newFilter1).toEqual(got1);
    });

    it('removes a filter at a position with more than one digit', () => {
      const comparisons: Filter[] = Array.from({ length: 12 }, (_, i) => ['==', 'name', `city${i + 1}`]);
      const longFilter = ['||', ...comparisons] as Filter;
      const got = ['||', ...comparisons.filter((_, i) => i !== 9)] as Filter;

      expect(FilterUtil.removeFilter(longFilter, '[10]')).toEqual(got);
      expect(FilterUtil.removeFilter(['&&', ['==', 'state', 'germany'], longFilter], '[2][10]'))
        .toEqual(['&&', ['==', 'state', 'germany'], got]);
    });
  });

  describe('changeFilter', () => {
    it('changes a Filter at a given position', () => {
      const got1: Filter = [
        '||',
        ['==', 'state', 'germany'],
        [
          '||',
          ['>=', 'population', 100000],
          ['<', 'population', 200000]
        ],
        [
          '!',
          ['==', 'name', 'Schalke']
        ]
      ];
      const newFilter1 = FilterUtil.changeFilter(filter, '', 'or');
      expect(newFilter1).toEqual(got1);

      const got2: Filter = [
        '&&',
        ['==', 'state', 'germany'],
        ['!', ['==', '', '']],
        ['!', ['==', 'name', 'Schalke']]
      ];
      const newFilter2 = FilterUtil.changeFilter(filter, '[2]', 'not');
      expect(newFilter2).toEqual(got2);

      const got3: Filter = [
        '&&',
        ['==', 'state', 'germany'],
        ['==', '', ''],
        [
          '!',
          ['==', 'name', 'Schalke']
        ]
      ];
      const newFilter3 = FilterUtil.changeFilter(filter, '[2]', 'comparison');
      expect(newFilter3).toEqual(got3);
    });
  });

  describe('addFilter', () => {
    it('adds a filter of a given type at the given position.', () => {
      const got1: Filter = [
        '&&',
        ['==', 'state', 'germany'],
        [
          '||',
          ['>=', 'population', 100000],
          ['<', 'population', 200000]
        ],
        [
          '!',
          ['==', 'name', 'Schalke']
        ],
        ['&&', ['==', '', ''], ['==', '', '']]
      ];
      const newFilter1 = FilterUtil.addFilter(filter, '', 'and');
      expect(newFilter1).toEqual(got1);

      const got2: Filter = [
        '&&',
        ['==', 'state', 'germany'],
        [
          '||',
          ['>=', 'population', 100000],
          ['<', 'population', 200000],
          ['==', '', '']
        ],
        [
          '!',
          ['==', 'name', 'Schalke']
        ]
      ];
      const newFilter2 = FilterUtil.addFilter(filter, '[2]', 'comparison');
      expect(newFilter2).toEqual(got2);
    });
  });

  describe('removeAtPosition', () => {
    it('removes a filter at the expected position', () => {
      const got = [
        '&&',
        ['==', 'state', 'germany'],
        [
          '!',
          ['==', 'name', 'Schalke']
        ]
      ];
      const newFilter = FilterUtil.removeAtPosition(filter, '[2]');
      expect(newFilter).toEqual(got);

      const got2 = [
        '&&',
        [
          '!',
          ['==', 'name', 'Schalke']
        ]
      ];
      const newFilter2 = FilterUtil.removeAtPosition(newFilter, '[1]');
      expect(newFilter2).toEqual(got2);
    });
  });

  describe('insertAtPosition', () => {
    it('insterts a filter at the expected position', () => {
      const baseFilter: Filter = [
        '&&',
        ['==', 'state', 'germany']
      ];
      const got = [
        '&&',
        ['==', 'state', 'germany'],
        [
          '||',
          ['>=', 'population', 100000],
          ['<', 'population', 200000]
        ]
      ];
      const newFilter = FilterUtil.insertAtPosition(
        baseFilter,
        [
          '||',
          ['>=', 'population', 100000],
          ['<', 'population', 200000]
        ],
        '[1]'
      );
      expect(newFilter).toEqual(got);

      const newFilter2 = FilterUtil.insertAtPosition(
        newFilter,
        [
          '!',
          ['==', 'name', 'Schalke']
        ],
        '[1]'
      );
      expect(newFilter2).toEqual(filter);
    });
  });

  describe('moveFilter', () => {
    const a: Filter = ['==', 'name', 'a'];
    const b: Filter = ['==', 'name', 'b'];
    const c: Filter = ['==', 'name', 'c'];
    const d: Filter = ['==', 'name', 'd'];

    it.each<[string, Filter, string, string, Filter]>([
      ['in front of a sibling', ['&&', a, b, c], '[3]', '[1]', ['&&', c, a, b]],
      ['behind the last sibling', ['&&', a, b, c], '[1]', '[3]', ['&&', b, c, a]],
      ['to the root', ['&&', a, b, c], '[1]', '', ['&&', b, c, a]],
      ['from a group to the root', ['&&', a, ['||', b, c]], '[2][1]', '', ['&&', a, ['||', c], b]],
      ['from a group in front of it', ['&&', a, ['||', b, c], d], '[2][1]', '[2]', ['&&', a, b, ['||', c], d]],
      ['into a group behind it', ['&&', a, ['||', b, c], d], '[1]', '[2][1]', ['&&', ['||', a, b, c], d]],
      ['a group within its parent', ['&&', a, ['||', b, c], d], '[2]', '[1]', ['&&', a, d, ['||', b, c]]],
      ['the last filter of a group', ['&&', a, ['!', b], c], '[2][1]', '[1]', ['&&', b, a, c]],
      ['not into a negation', ['&&', a, ['!', b], c], '[1]', '[2][1]', ['&&', a, ['!', b], c]]
    ])('moves a filter: %s', (_, rootFilter, dragPosition, dropPosition, got) => {
      const before = structuredClone(rootFilter);
      expect(FilterUtil.moveFilter(rootFilter, dragPosition, dropPosition)).toEqual(got);
      expect(rootFilter).toEqual(before);
    });

    it('moves filters at positions with more than one digit', () => {
      const comparisons: Filter[] = Array.from({ length: 12 }, (_, i) => ['==', 'name', `city${i + 1}`]);
      const [first, ...others] = comparisons;
      const got = ['||', ...others.slice(0, 9), first, ...others.slice(9)];
      expect(FilterUtil.moveFilter(['||', ...comparisons] as Filter, '[1]', '[11]')).toEqual(got);
    });
  });

  describe('filterToTree', () => {
    it('creates a tree from a comparison filter', () => {
      const baseFilter: Filter = ['==', 'foo', 'bar'];
      const got = [{
        title: 'foo == bar',
      }];
      const tree = FilterUtil.filterToTree(baseFilter);
      expect(tree[0].title).toEqual(got[0].title);
    });

    it('creates a tree from a combination filter', () => {
      const baseFilter: Filter = ['&&', ['==', 'foo', 'bar'], ['==', 'foo', 'bar']];
      const got = [{
        title: '&&',
        children: [{
          title: 'foo == bar',
        }, {
          title: 'foo == bar',
        }]
      }];
      const tree = FilterUtil.filterToTree(baseFilter);
      expect(tree[0].title).toEqual(got[0].title);
      expect(tree[0].children.length).toEqual(got[0].children.length);
      expect(tree[0].children[0].title).toEqual(got[0].children[0].title);
      expect(tree[0].children[1].title).toEqual(got[0].children[1].title);
    });

    it('creates a tree from a negation filter', () => {
      const baseFilter: Filter = ['!', ['==', 'foo', 'bar']];
      const got = [{
        title: '!',
        children: [{
          title: 'foo == bar',
        }]
      }];
      const tree = FilterUtil.filterToTree(baseFilter);
      expect(tree[0].title).toEqual(got[0].title);
      expect(tree[0].children.length).toEqual(got[0].children.length);
      expect(tree[0].children[0].title).toEqual(got[0].children[0].title);
    });

  });

});
