import { ElementData } from '@/types';

export const parseHTML = (html: string): ElementData[] => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  // Extract styles from <style> tags and apply them
  const styleMap = extractStyles(doc);

  const parseElement = (element: Element): ElementData => {
    const id = element.id || Math.random().toString(36).substr(2, 9);

    const data: ElementData = {
      id,
      type: element.tagName.toLowerCase(),
      tagName: element.tagName.toLowerCase(),
      attributes: {},
      style: {},
      children: []
    };

    // Copy attributes
    Array.from(element.attributes).forEach(attr => {
      data.attributes[attr.name] = attr.value;
    });

    // Apply CSS styles from <style> tags first (lower priority)
    const cssStyles = getComputedStylesForElement(element, styleMap);
    data.style = { ...data.style, ...cssStyles };

    // Parse inline styles (higher priority, overrides CSS)
    if (element.getAttribute('style')) {
      const inlineStyles = parseInlineStyles(element.getAttribute('style')!);
      data.style = { ...data.style, ...inlineStyles };
    }

    // Handle content
    if (element.children.length === 0) {
      data.content = element.textContent || '';
    } else {
      data.children = Array.from(element.children).map(parseElement);
    }

    return data;
  };

  // Find the poster container or use body
  const posterElement = doc.querySelector('.poster') || doc.body;
  return Array.from(posterElement.children).map(parseElement);
};

const extractStyles = (doc: Document): Map<string, Record<string, string>> => {
  const styleMap = new Map<string, Record<string, string>>();
  const styleElements = doc.querySelectorAll('style');

  styleElements.forEach(styleEl => {
    const cssText = styleEl.textContent || '';
    const rules = cssText.split('}').filter(rule => rule.trim());

    rules.forEach(rule => {
      const [selector, declarations] = rule.split('{');
      if (selector && declarations) {
        const cleanSelector = selector.trim();
        const styles = parseInlineStyles(declarations.trim());
        styleMap.set(cleanSelector, styles);
      }
    });
  });

  return styleMap;
};

const parseInlineStyles = (styleString: string): Record<string, string> => {
  const styles: Record<string, string> = {};
  const declarations = styleString.split(';').filter(decl => decl.trim());

  declarations.forEach(decl => {
    const [property, value] = decl.split(':').map(s => s.trim());
    if (property && value) {
      // Convert CSS property names to camelCase for React
      const camelProperty = property.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
      styles[camelProperty] = value;
    }
  });

  return styles;
};

const getComputedStylesForElement = (element: Element, styleMap: Map<string, Record<string, string>>): Record<string, string> => {
  const styles: Record<string, string> = {};

  // Simple selector matching (can be enhanced for complex selectors)
  styleMap.forEach((styleRules, selector) => {
    if (matchesSelector(element, selector)) {
      Object.assign(styles, styleRules);
    }
  });

  return styles;
};

const matchesSelector = (element: Element, selector: string): boolean => {
  // Simple class selector matching
  if (selector.startsWith('.')) {
    const className = selector.slice(1);
    return element.classList.contains(className);
  }

  // Tag name matching
  if (selector === element.tagName.toLowerCase()) {
    return true;
  }

  // ID matching
  if (selector.startsWith('#')) {
    const id = selector.slice(1);
    return element.id === id;
  }

  return false;
};
