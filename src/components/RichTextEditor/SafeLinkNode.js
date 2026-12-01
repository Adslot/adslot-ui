import _ from 'lodash';
import { LinkNode } from '@lexical/link';
import { isHTMLAnchorElement } from 'lexical';
import { isValidLinkUrl } from './sanitizeUrl';

// _top/_parent/named frames would let linked content hijack the top-level page.
const ALLOWED_TARGETS = ['_blank', '_self'];

/**
 * A LinkNode that hardens rendered markup: only _blank/_self targets survive,
 * a kept target forces rel="noopener noreferrer" so rel="opener" cannot
 * re-enable window.opener, and the href is held to the editor's own
 * http/https/mailto allowlist (isValidLinkUrl).
 */
class SafeLinkNode extends LinkNode {
  $config() {
    return this.config('safe-link', { extends: LinkNode });
  }

  updateLinkDOM(prevNode, anchor, config) {
    super.updateLinkDOM(prevNode, anchor, config);
    if (!isHTMLAnchorElement(anchor)) {
      return;
    }
    const target = _.toLower(this.__target);
    if (_.includes(ALLOWED_TARGETS, target)) {
      anchor.setAttribute('target', target);
      anchor.setAttribute('rel', 'noopener noreferrer');
    } else {
      anchor.removeAttribute('target');
    }
  }

  sanitizeUrl(url) {
    const sanitized = super.sanitizeUrl(url);
    // Protocol-relative URLs carry no scheme for the allowlist to check.
    if (_.isEqual(sanitized, 'about:blank') || _.startsWith(sanitized, '//')) {
      return 'about:blank';
    }
    // Scheme-less URLs are relative paths or fragments and stay as they are.
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(sanitized)) {
      return sanitized;
    }
    return isValidLinkUrl(sanitized) ? sanitized : 'about:blank';
  }
}

/**
 * Swaps every LinkNode the editor creates ($createLinkNode, TOGGLE_LINK_COMMAND,
 * HTML import, JSON import) for a SafeLinkNode. SafeLinkNode must be registered
 * in the same nodes list for the replacement to resolve.
 */
const linkNodeReplacement = {
  replace: LinkNode,
  with: (node) =>
    new SafeLinkNode(node.getURL(), { rel: node.getRel(), target: node.getTarget(), title: node.getTitle() }),
  withKlass: SafeLinkNode,
};

export { SafeLinkNode, linkNodeReplacement };
