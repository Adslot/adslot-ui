import _ from 'lodash';
import { LinkNode } from '@lexical/link';
import { isHTMLAnchorElement } from 'lexical';
import { hasUrlScheme, isValidLinkUrl } from './sanitizeUrl';

const ALLOWED_TARGETS = ['_blank', '_self'];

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
    if (_.startsWith(sanitized, '//')) {
      return 'about:blank';
    }
    if (!hasUrlScheme(sanitized)) {
      return sanitized;
    }
    return isValidLinkUrl(sanitized) ? sanitized : 'about:blank';
  }
}

// SafeLinkNode must also be in the same nodes list, or the replacement cannot resolve.
const linkNodeReplacement = {
  replace: LinkNode,
  with: (node) =>
    new SafeLinkNode(node.getURL(), { rel: node.getRel(), target: node.getTarget(), title: node.getTitle() }),
  withKlass: SafeLinkNode,
};

export { SafeLinkNode, linkNodeReplacement };
