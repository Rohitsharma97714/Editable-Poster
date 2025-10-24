import { useState, useCallback } from 'react';
import { StageState, ElementData, SelectedElement } from '@/types';
import { sanitizeHTML } from '@/lib/sanitizer';
import { parseHTML } from '@/lib/htmlParser';

export const useStage = () => {
  const [state, setState] = useState<StageState>({
    elements: [],
    selectedElement: null,
    scale: 1,
    offset: { x: 0, y: 0 },
    isPanning: false
  });

  const importHTML = useCallback((html: string) => {
    try {
      const sanitizedHTML = sanitizeHTML(html);
      const parsedElements = parseHTML(sanitizedHTML);
      setState(prev => ({
        ...prev,
        elements: parsedElements,
        selectedElement: null
      }));
    } catch (error) {
      console.error('Error importing HTML:', error);
      alert('Failed to import HTML. Please check the format and try again.');
    }
  }, []);

  const selectElement = useCallback((element: HTMLElement | null, data: ElementData | null) => {
    if (!data) {
      setState(prev => ({
        ...prev,
        selectedElement: null
      }));
    } else {
      setState(prev => ({
        ...prev,
        selectedElement: { id: data.id, data }
      }));
    }
  }, []);

  const updateElement = useCallback((elementId: string, updates: Partial<ElementData>) => {
    setState(prev => ({
      ...prev,
      elements: prev.elements.map(el => 
        el.id === elementId ? { ...el, ...updates } : el
      )
    }));
  }, []);

  const deleteElement = useCallback((elementId: string) => {
    if (window.confirm('Are you sure you want to delete this element?')) {
      setState(prev => ({
        ...prev,
        elements: prev.elements.filter(el => el.id !== elementId),
        selectedElement: prev.selectedElement?.id === elementId ? null : prev.selectedElement
      }));
    }
  }, []);

  const addElement = useCallback((type: 'text' | 'image') => {
    const newElement: ElementData = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      tagName: type === 'text' ? 'p' : 'img',
      attributes: {},
      style: {
        position: 'absolute',
        top: '50px',
        left: '50px',
        ...(type === 'text' ? { fontSize: '16px', color: '#000000' } : {}),
      },
      content: type === 'text' ? 'New Text Element' : ''
    };

    if (type === 'image') {
      newElement.attributes = {
        src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==',
        alt: 'Placeholder image'
      };
    }

    setState(prev => ({
      ...prev,
      elements: [...prev.elements, newElement]
    }));
  }, []);

  const exportHTML = useCallback(() => {
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta data-generated-by="editable-html-poster" />
  <title>Edited Poster</title>
  <style>
    body { margin: 0; padding: 0; }
    .poster-stage {
      width: 720px;
      height: 720px;
      position: relative;
      overflow: hidden;
    }
  </style>
</head>
<body>
  <div class="poster-stage">
    ${state.elements.map(element => renderElementToHTML(element)).join('\n')}
  </div>
</body>
</html>
    `;
    
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'poster.html';
    a.click();
    URL.revokeObjectURL(url);
  }, [state.elements]);

  const renderElementToHTML = (element: ElementData): string => {
    const style = Object.entries(element.style || {})
      .filter(([key, value]) => value !== undefined && value !== '')
      .map(([key, value]) => `${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${value};`)
      .join(' ');

    const attributes = Object.entries(element.attributes || {})
      .filter(([key, value]) => value !== undefined && value !== '')
      .map(([key, value]) => `${key}="${value.replace(/"/g, '"')}"`)
      .join(' ');

    const styleAttr = style ? ` style="${style}"` : '';
    const attrs = attributes ? ` ${attributes}` : '';

    if (element.tagName === 'img') {
      return `<img${attrs}${styleAttr} />`;
    }

    const content = element.content || '';
    return `<${element.tagName}${attrs}${styleAttr}>${content.replace(/</g, '<').replace(/>/g, '>')}</${element.tagName}>`;
  };

  const zoomIn = useCallback(() => {
    setState(prev => ({
      ...prev,
      scale: Math.min(prev.scale * 1.2, 3)
    }));
  }, []);

  const zoomOut = useCallback(() => {
    setState(prev => ({
      ...prev,
      scale: Math.max(prev.scale / 1.2, 0.1)
    }));
  }, []);

  const resetZoom = useCallback(() => {
    setState(prev => ({
      ...prev,
      scale: 1,
      offset: { x: 0, y: 0 }
    }));
  }, []);

  const startPan = useCallback(() => {
    setState(prev => ({
      ...prev,
      isPanning: true
    }));
  }, []);

  const endPan = useCallback(() => {
    setState(prev => ({
      ...prev,
      isPanning: false
    }));
  }, []);

  const pan = useCallback((deltaX: number, deltaY: number) => {
    setState(prev => ({
      ...prev,
      offset: {
        x: prev.offset.x + deltaX,
        y: prev.offset.y + deltaY
      }
    }));
  }, []);

  return {
    state,
    importHTML,
    selectElement,
    updateElement,
    deleteElement,
    addElement,
    exportHTML,
    zoomIn,
    zoomOut,
    resetZoom,
    startPan,
    endPan,
    pan
  };
};