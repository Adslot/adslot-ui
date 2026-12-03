import _ from 'lodash';
import { LinkNode } from '@lexical/link';
import { isHTMLAnchorElement } from 'lexical';
import { hasUrlScheme, isSameOriginRelativeUrl, isValidLinkUrl } from './sanitizeUrl';

const ALLOWED_TARGETS = ['_blank', '_self'];
const SAFE_REL_TOKENS = ['noopener', 'noreferrer'];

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
      const relTokens = _.without(_.compact(_.split(_.toLower(this.__rel), /\s+/)), 'opener');
      anchor.setAttribute('rel', _.join(_.union(relTokens, SAFE_REL_TOKENS), ' '));
    } else {
      anchor.removeAttribute('target');
    }
  }

  sanitizeUrl(url) {
    const sanitized = super.sanitizeUrl(url);
    const isSafe = hasUrlScheme(sanitized) ? isValidLinkUrl(sanitized) : isSameOriginRelativeUrl(sanitized);
    return isSafe ? sanitized : 'about:blank';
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
