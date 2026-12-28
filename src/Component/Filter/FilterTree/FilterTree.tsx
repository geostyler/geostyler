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
  Tree,
  Dropdown,
  Button,
  TreeProps,
  MenuProps
} from 'antd';

import {
  EllipsisOutlined,
  FilterOutlined,
  MinusOutlined,
  PlusOutlined
} from '@ant-design/icons';

import { set as _set, isEqual as _isEqual, isBoolean as _isBoolean } from '../../../Util/NativeUtil';

import './FilterTree.css';

import { ComparisonFilter } from '../ComparisonFilter/ComparisonFilter';

import {
  CombinationOperator,
  Filter,
  isCombinationFilter,
  isComparisonFilter,
  isGeoStylerBooleanFunction,
  isGeoStylerFunction,
  isNegationFilter
} from 'geostyler-style';

import FilterUtil from '../../../Util/FilterUtil';

import { DataNode } from 'rc-tree/lib/interface';
import { useGeoStylerLocale } from '../../../context/GeoStylerContext/GeoStylerContext';

export interface FilterTreeProps {
  /** The filter to edit */
  filter?: Filter;
  /** Callback function for onFilterChange */
  onFilterChange?: ((compFilter: Filter) => void);
}

/**
 * UI for a ComparisonFilter consisting of
 *
 *   - A combo to select the attribute
 *   - A combo to select the operator
 *   - An input field for the value
 */
export const FilterTree: React.FC<FilterTreeProps & Partial<TreeProps>> = ({
  filter: rootFilter = ['==', '', null],
  onFilterChange,
  ...passThroughProps
}) => {

  const locale = useGeoStylerLocale('FilterTree');

  /**
   * Changehandler for ComparsionFilters.
   *
   */
  const onComparisonFilterChange = (filter: Filter, position: string) => {
    if (_isEqual(filter, rootFilter)) {
      onFilterChange(filter);
    }

    let newFilter = structuredClone(rootFilter);
    if (position === '' || isGeoStylerBooleanFunction(newFilter) || _isBoolean(newFilter)) {
      newFilter = filter;
    } else {
      _set(newFilter, position, filter);
    }

    if (onFilterChange) {
      onFilterChange(newFilter);
    }
  };

  /**
   * Handler for the add button.
   * Adds a filter of a given type at the given position.
   *
   */
  const onAddFilterClicked = (position: string, type: string) => {
    const newFilter = FilterUtil.addFilter(rootFilter, position, type);
    onFilterChange(newFilter);
  };

  /**
   * Changes a filter at a position to a given typ.
   *
   */
  const onChangeFilterClicked = (position: string, type: string) => {
    const newFilter = FilterUtil.changeFilter(rootFilter, position, type);
    onFilterChange(newFilter);
  };

  /**
   * Removes a filter at a given position.
   *
   */
  const removeFilter = (position: string) => {
    const newFilter = FilterUtil.removeFilter(rootFilter, position);
    onFilterChange(newFilter);
  };

  /**
   * Creates a DataNode for a given filter at the given position.
   */
  const getNodeByFilter = (filter: Filter | CombinationOperator, position = ''): DataNode => {
    const onMenuClick = (e: any) => {
      const keyPath: string[] = e.keyPath;
      const reversedKeyPath = keyPath.reverse();
      switch (reversedKeyPath[0]) {
        case 'add':
          onAddFilterClicked(position, reversedKeyPath[1].toString());
          break;
        case 'change':
          onChangeFilterClicked(position, reversedKeyPath[1].toString());
          break;
        case 'remove':
          removeFilter(position);
          break;
        default:
          break;
      }
    };

    const items: MenuProps['items'] = [];
    if (isCombinationFilter(filter)) {
      items.push({
        label: locale.addFilterLabel,
        key: 'add',
        icon: <PlusOutlined />,
        children: [{
          label: locale.andDrpdwnLabel,
          key: 'and'
        }, {
          label: locale.orDrpdwnLabel,
          key: 'or'
        }, {
          label: locale.notDrpdwnLabel,
          key: 'not'
        }, {
          label: locale.comparisonDrpdwnLabel,
          key: 'comparison'
        }],
      });
    }
    items.push({
      label: locale.changeFilterLabel,
      key: 'change',
      icon: <FilterOutlined />,
      children: [{
        label: locale.andDrpdwnLabel,
        key: 'and'
      }, {
        label: locale.orDrpdwnLabel,
        key: 'or'
      }, {
        label: locale.notDrpdwnLabel,
        key: 'not'
      }, {
        label: locale.comparisonDrpdwnLabel,
        key: 'comparison'
      }],
    });
    items.push({
      key: 'remove',
      icon: <MinusOutlined />
    });

    const menu = (
      <Dropdown
        trigger={['click']}
        menu={{
          items: items,
          onClick: onMenuClick
        }}
      >
        <Button
          className="filter-menu-button"
          size="small"
          icon={<EllipsisOutlined />}
        />
      </Dropdown>
    );

    let extraClassName: string;
    let title;
    const isLeaf = !(isCombinationFilter(filter) || isNegationFilter(filter));
    let children: DataNode[] = [];

    if (isCombinationFilter(filter)) {
      const text = filter[0] === '&&' ? locale.andFilterText : locale.orFilterText;
      extraClassName = `${filter[0] === '&&' ? 'and' : 'or'}-filter`;
      title = (
        <span className="node-title">
          <span className="filter-text">{text}</span>
          {menu}
        </span>
      );
      children = filter.slice(1).map((subFilter: Filter | CombinationOperator, index: number) => {
        const pos = `${position}[${index + 1}]`;
        return getNodeByFilter(subFilter, pos);
      });
    } else if (isNegationFilter(filter)) {
      extraClassName = 'not-filter';
      title = (
        <span className="node-title">
          <span className="filter-text">{locale.notFilterText}</span>
          {menu}
        </span>
      );
      children = [getNodeByFilter(filter[1], `${position}[1]`)];
    } else if (isComparisonFilter(filter)) {
      extraClassName = 'comparison-filter';
      title = (
        <span className="node-title">
          <ComparisonFilter
            microUI={true}
            filter={filter}
            onFilterChange={f => onComparisonFilterChange(f, position)}
          />
          {menu}
        </span>
      );
    } else if (isGeoStylerFunction(filter)) {
      extraClassName = 'function-filter';
      title = (
        <span className="node-title">
          GeoStyler function not supported yet.
          {menu}
        </span>
      );
    } else {
      extraClassName = 'unknown-filter';
      title = (
        <span className="node-title">
          Unknown filter supplied.
          {menu}
        </span>
      );
    }

    return {
      className: `style-filter-node ${extraClassName}`,
      key: position,
      isLeaf: isLeaf,
      title: title,
      children: children
    };
  };

  /**
   * Drop handler which is passed to the Tree.
   * Removes filter from the dragged position and adds it to the dropped position.
   */
  const onDrop = (dropObject: any) => {
    const {
      dragNode,
      node
    } = dropObject;

    const dragPosition = dragNode.props.eventKey;
    const dropPosition = node.props.eventKey === '0-0' ? '' : node.props.eventKey;
    const newFilter = FilterUtil.moveFilter(rootFilter, dragPosition, dropPosition);

    onFilterChange(newFilter);
  };

  return (
    <Tree
      className="gs-filter-tree"
      draggable={true}
      defaultExpandAll={true}
      {...passThroughProps}
      onDrop={onDrop}
      treeData={[getNodeByFilter(rootFilter)]}
    />
  );
};
