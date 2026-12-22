/*
 * dc-lite: a very small template runtime for this site.
 *
 * A component is a text template plus a logic class with renderVals().
 * The template supports:
 *   {{ a.b }}                         value lookup, HTML-escaped
 *   <sc-if value="{{ x }}">…</sc-if>   rendered only when x is truthy
 *   <sc-for list="{{ xs }}" as="x">…   repeated once per item
 *   onClick="{{ handler }}"           click handler
 *   disabled="{{ flag }}"            boolean attribute, present only when flag is truthy
 *   ref="{{ fn }}"                    fn(element) after every render
 *
 * Every setState() re-renders to a string and patches the live DOM in place,
 * so elements persist between renders and CSS transitions keep working.
 */
(function () {
  'use strict';

  class DCLogic {
    constructor(props) {
      this.props = props || {};
    }
    setState(patch) {
      this.state = Object.assign({}, this.state, patch);
      if (this._render) this._render();
    }
  }

  function lookup(scope, path) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    let value = scope;
    for (const key of path.split('.')) {
      if (value == null) return undefined;
      value = value[key];
    }
    return value;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/"/g, '&quot;');
  }

  function findClose(source, from, tag) {
    const re = new RegExp('<' + tag + '\\b|</' + tag + '>', 'g');
    re.lastIndex = from;
    let depth = 1;
    let m;
    while ((m = re.exec(source))) {
      if (m[0][1] === '/') {
        depth -= 1;
        if (depth === 0) return m.index;
      } else {
        depth += 1;
      }
    }
    throw new Error('dc-lite: unclosed <' + tag + '>');
  }

  function fillHoles(source, scope, ctx) {
    source = source.replace(/\sonClick="\{\{\s*([\w.$]+)\s*\}\}"/g, function (_, path) {
      const fn = lookup(scope, path);
      if (typeof fn !== 'function') return '';
      ctx.handlers.push(fn);
      return ' data-on-click="' + (ctx.handlers.length - 1) + '"';
    });
    source = source.replace(/\sref="\{\{\s*([\w.$]+)\s*\}\}"/g, function (_, path) {
      const fn = lookup(scope, path);
      if (typeof fn !== 'function') return '';
      ctx.refs.push(fn);
      return ' data-ref="' + (ctx.refs.length - 1) + '"';
    });
    // Boolean attributes are present or absent; they never carry "false".
    source = source.replace(/\s(disabled|hidden)="\{\{\s*([\w.$]+)\s*\}\}"/g, function (_, name, path) {
      return lookup(scope, path) ? ' ' + name : '';
    });
    return source.replace(/\{\{\s*([\w.$]+)\s*\}\}/g, function (_, path) {
      const value = lookup(scope, path);
      return value == null || typeof value === 'function' ? '' : escapeHtml(value);
    });
  }

  function renderTemplate(source, scope, ctx) {
    const open = /<(sc-if|sc-for)\b([^>]*)>/g;
    let out = '';
    let at = 0;
    let m;
    while (((open.lastIndex = at), (m = open.exec(source)))) {
      out += fillHoles(source.slice(at, m.index), scope, ctx);
      const tag = m[1];
      const attrs = m[2];
      const start = m.index + m[0].length;
      const end = findClose(source, start, tag);
      const inner = source.slice(start, end);
      at = end + tag.length + 3;
      const attr = function (name) {
        const a = attrs.match(new RegExp('\\b' + name + '="([^"]*)"'));
        return a ? a[1].replace(/[{}]/g, '') : '';
      };
      if (tag === 'sc-if') {
        if (lookup(scope, attr('value'))) out += renderTemplate(inner, scope, ctx);
      } else {
        const list = lookup(scope, attr('list')) || [];
        const name = attr('as').trim();
        for (const item of list) {
          const child = Object.assign({}, scope);
          child[name] = item;
          out += renderTemplate(inner, child, ctx);
        }
      }
    }
    return out + fillHoles(source.slice(at), scope, ctx);
  }

  // Make `from` look like `to` while keeping existing nodes wherever possible.
  function patch(from, to) {
    for (const a of Array.from(from.attributes)) {
      // A <details> the visitor opened stays open across renders.
      if (a.name === 'open' && from.tagName === 'DETAILS') continue;
      if (!to.hasAttribute(a.name)) from.removeAttribute(a.name);
    }
    for (const a of Array.from(to.attributes)) {
      if (from.getAttribute(a.name) !== a.value) from.setAttribute(a.name, a.value);
    }
    patchChildren(from, to);
  }

  function patchChildren(from, to) {
    const oldNodes = Array.from(from.childNodes);
    const newNodes = Array.from(to.childNodes);
    for (let i = 0; i < newNodes.length; i += 1) {
      const a = oldNodes[i];
      const b = newNodes[i];
      if (!a) {
        from.appendChild(b);
      } else if (a.nodeType === 1 && b.nodeType === 1 && a.tagName === b.tagName) {
        patch(a, b);
      } else if (a.nodeType === 3 && b.nodeType === 3) {
        if (a.data !== b.data) a.data = b.data;
      } else {
        from.replaceChild(b, a);
      }
    }
    for (let i = oldNodes.length - 1; i >= newNodes.length; i -= 1) {
      from.removeChild(oldNodes[i]);
    }
  }

  function mount(root, template, Component, props, options) {
    const comp = new Component(props || {});
    const onRender = options && options.onRender;
    let handlers = [];
    let rendering = false;
    let dirty = false;

    function render() {
      if (rendering) {
        dirty = true;
        return;
      }
      rendering = true;
      const ctx = { handlers: [], refs: [] };
      const html = renderTemplate(template, comp.renderVals(), ctx);
      const holder = document.createElement('template');
      holder.innerHTML = html.trim();
      patchChildren(root, holder.content);
      handlers = ctx.handlers;
      root.querySelectorAll('[data-ref]').forEach(function (node) {
        const fn = ctx.refs[Number(node.getAttribute('data-ref'))];
        if (fn) fn(node);
      });
      rendering = false;
      if (dirty) {
        dirty = false;
        render();
        return;
      }
      if (onRender) onRender(comp);
    }

    comp._render = render;
    root.addEventListener('click', function (event) {
      const node = event.target.closest('[data-on-click]');
      if (!node || !root.contains(node)) return;
      const fn = handlers[Number(node.getAttribute('data-on-click'))];
      if (fn) fn(event);
    });
    render();
    if (comp.componentDidMount) comp.componentDidMount();
    return comp;
  }

  window.DCLogic = DCLogic;
  window.dcLite = { mount: mount };
})();
