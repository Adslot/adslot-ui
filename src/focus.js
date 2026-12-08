// Copyright 2020-2021 Adobe. All rights reserved.
// Adapted from https://github.com/adobe/react-spectrum, licensed under the Apache License, Version 2.0

import _ from 'lodash';

const focusableElements = [
  'input:not(:disabled):not([type=hidden])',
  'select:not(:disabled)',
  'textarea:not(:disabled)',
  'button:not(:disabled)',
  'a[href]',
  'area[href]',
  'summary',
  'iframe',
  'object',
  'embed',
  'audio[controls]',
  'video[controls]',
  '[contenteditable]:not([contenteditable="false"])',
];

const FOCUSABLE_ELEMENT_SELECTOR = `${focusableElements.join(':not([hidden]),')},[tabindex]:not(:disabled):not([hidden])`;

const TABBABLE_ELEMENT_SELECTOR = _.concat(focusableElements, '[tabindex]:not([tabindex="-1"]):not(:disabled)').join(
  ':not([hidden]):not([tabindex="-1"]),'
);

const isStyleVisible = (element) => {
  if (!(element instanceof HTMLElement) && !(element instanceof SVGElement)) {
    return false;
  }
  const { display, visibility } = element.style;

  let isVisible = display !== 'none' && visibility !== 'hidden' && visibility !== 'collapse';

  if (isVisible) {
    const { getComputedStyle } = element.ownerDocument.defaultView;
    const { display: computedDisplay, visibility: computedVisibility } = getComputedStyle(element);

    isVisible = computedDisplay !== 'none' && computedVisibility !== 'hidden' && computedVisibility !== 'collapse';
  }

  return isVisible;
};

const isAttributeVisible = (element, childElement) =>
  !element.hasAttribute('hidden') &&
  (element.nodeName !== 'DETAILS' ||
    !childElement ||
    childElement.nodeName === 'SUMMARY' ||
    element.hasAttribute('open'));

export const isElementVisible = (element, childElement) =>
  Boolean(element) &&
  element.nodeName !== '#comment' &&
  isStyleVisible(element) &&
  isAttributeVisible(element, childElement) &&
  (!element.parentElement || isElementVisible(element.parentElement, element));

const getFocusableTreeWalker = (root, { tabbable, from, accept } = {}) => {
  const selector = tabbable ? TABBABLE_ELEMENT_SELECTOR : FOCUSABLE_ELEMENT_SELECTOR;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (node) => {
      if (from?.contains(node)) return NodeFilter.FILTER_REJECT;
      if (node.matches(selector) && !node.closest('[inert]') && isElementVisible(node) && (!accept || accept(node))) {
        return NodeFilter.FILTER_ACCEPT;
      }
      return NodeFilter.FILTER_SKIP;
    },
  });

  if (from) walker.currentNode = from;

  return walker;
};

/**
 * Get the focusable (or tabbable) elements inside `root`, in DOM order.
 * Disabled, hidden and inert elements are left out.
 * @param {Node} root root node
 * @param {object} [options]
 * @param {boolean} [options.tabbable] only return elements reachable with the Tab key
 * @param {Node} [options.from] start after this node, skipping its descendants
 * @param {function} [options.accept] extra filter, receives each candidate element
 * @returns {HTMLElement[]}
 */
export const getFocusableNodes = (root, options) => {
  const nodes = [];
  const walker = getFocusableTreeWalker(root, options);
  while (walker.nextNode()) nodes.push(walker.currentNode);
  return nodes;
};
