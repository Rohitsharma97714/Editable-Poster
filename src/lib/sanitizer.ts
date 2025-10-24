import DOMPurify from 'dompurify';

export const sanitizeHTML = (html: string): string => {
  if (typeof window === 'undefined') {
    return html;
  }
  
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['div', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'img', 'span', 'strong', 'em', 'br', 'style'],
    ALLOWED_ATTR: ['class', 'style', 'src', 'alt', 'width', 'height', 'id', 'contenteditable']
  });
};