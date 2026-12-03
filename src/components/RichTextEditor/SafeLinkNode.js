import _ from 'lodash';
import { AutoLinkNode, LinkNode } from '@lexical/link';
import { isHTMLAnchorElement } from 'lexical';
import { hasUrlScheme, isSameOriginRelativeUrl, isValidLinkUrl } from './sanitizeUrl';

const ALLOWED_TARGETS = ['_blank', '_self'];
const SAFE_REL_TOKENS = ['noopener', 'noreferrer'];

const applySafeTargetAndRel = (node, anchor) => {
  if (!isHTMLAnchorElement(anchor)) {
    return;
  }
  const target = _.toLower(node.__target);
  if (_.includes(ALLOWED_TARGETS, target)) {
    anchor.setAttribute('target', target);
    const relTokens = _.without(_.compact(_.split(_.toLower(node.__rel), /\s+/)), 'opener');
    anchor.setAttribute('rel', _.join(_.union(relTokens, SAFE_REL_TOKENS), ' '));
  } else {
    anchor.removeAttribute('target');
  }
};

const toSafeUrl = (sanitized) => {
  const isSafe = hasUrlScheme(sanitized) ? isValidLinkUrl(sanitized) : isSameOriginRelativeUrl(sanitized);
  return isSafe ? sanitized : 'about:blank';
};

class SafeLinkNode extends LinkNode {
  $config() {
    return this.config('safe-link', { extends: LinkNode });
  }

  updateLinkDOM(prevNode, anchor, config) {
    super.updateLinkDOM(prevNode, anchor, config);
    applySafeTargetAndRel(this, anchor);
  }

  sanitizeUrl(url) {
    return toSafeUrl(super.sanitizeUrl(url));
  }
}

class SafeAutoLinkNode extends AutoLinkNode {
  $config() {
    return this.config('safe-autolink', { extends: AutoLinkNode });
  }

  updateLinkDOM(prevNode, anchor, config) {
    super.updateLinkDOM(prevNode, anchor, config);
    applySafeTargetAndRel(this, anchor);
  }

  sanitizeUrl(url) {
    return toSafeUrl(super.sanitizeUrl(url));
  }
}

// SafeLinkNode and SafeAutoLinkNode must also be in the same nodes list, or the replacement cannot resolve.
const linkNodeReplacement = {
  replace: LinkNode,
  with: (node) =>
    new SafeLinkNode(node.getURL(), { rel: node.getRel(), target: node.getTarget(), title: node.getTitle() }),
  withKlass: SafeLinkNode,
};

const autoLinkNodeReplacement = {
  replace: AutoLinkNode,
  with: (node) =>
    new SafeAutoLinkNode(node.getURL(), {
      rel: node.getRel(),
      target: node.getTarget(),
      title: node.getTitle(),
      isUnlinked: node.getIsUnlinked(),
    }),
  withKlass: SafeAutoLinkNode,
};

export { SafeLinkNode, SafeAutoLinkNode, linkNodeReplacement, autoLinkNodeReplacement };
