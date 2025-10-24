'use client';

import React, { useRef, useEffect, useState } from 'react';
import { DndContext, useDraggable, DragEndEvent } from '@dnd-kit/core';
import { ElementData, SelectedElement } from '@/types';
import { sanitizeHTML } from '@/lib/sanitizer';

interface StageProps {
  elements: ElementData[];
  selectedElement: SelectedElement | null;
  onElementSelect: (element: HTMLElement | null, data: ElementData | null) => void;
  onElementUpdate: (elementId: string, updates: Partial<ElementData>) => void;
  scale: number;
  offset: { x: number; y: number };
  onPan: (deltaX: number, deltaY: number) => void;
  onStartPan: () => void;
  onEndPan: () => void;
}

interface DraggableElementProps {
  data: ElementData;
  isSelected: boolean;
  onSelect: (element: HTMLElement, data: ElementData) => void;
  onUpdate: (elementId: string, updates: Partial<ElementData>) => void;
}

const DraggableElement: React.FC<{
  data: ElementData;
  isSelected: boolean;
  onSelect: (element: HTMLElement, data: ElementData) => void;
  onUpdate: (elementId: string, updates: Partial<ElementData>) => void;
}> = ({ data, isSelected, onSelect, onUpdate }) => {
  // make the ref explicitly mutable so `.current` can be assigned
  const elementRef = useRef<HTMLElement | null>(null) as React.MutableRefObject<HTMLElement | null>;
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: data.id,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(data.content || '');

  const style: React.CSSProperties = {
    ...data.style,
    border: isSelected ? '2px solid #3b82f6' : 'none',
    cursor: isEditing ? 'text' : 'move',
    position: 'absolute'
  };

  if (transform) {
    style.transform = `translate3d(${transform.x}px, ${transform.y}px, 0)`;
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (elementRef.current) {
      onSelect(elementRef.current, data);
    }
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    if (data.type === 'text' || data.tagName === 'p' || data.tagName.includes('h')) {
      e.preventDefault();
      setIsEditing(true);
      setEditValue(data.content || '');
    }
  };

  const handleEditSubmit = () => {
    onUpdate(data.id, { content: editValue });
    setIsEditing(false);
  };

  const handleEditCancel = () => {
    setEditValue(data.content || '');
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleEditSubmit();
    } else if (e.key === 'Escape') {
      handleEditCancel();
    }
  };

  const renderElement = () => {
    // callback ref forwards node to both local ref and dnd-kit setNodeRef
    const refCallback = (node: HTMLImageElement | HTMLHeadingElement | HTMLDivElement | null) => {
      elementRef.current = node as HTMLElement | null;
      setNodeRef(node as HTMLElement | null);
    };

    const baseProps = {
      style,
      onClick: handleClick,
      onDoubleClick: handleDoubleClick,
      ...attributes,
      ...listeners,
      className: `editable-element ${data.attributes.class || ''} ${isSelected ? 'ring-2 ring-blue-500' : ''}`.trim()
    };

    switch (data.tagName) {
      case 'img':
        const cropRatio = data.attributes['data-crop-ratio'];
        const cropWidth = data.attributes['data-crop-width'];
        const cropHeight = data.attributes['data-crop-height'];

        let cropStyle = {};
        if (cropRatio && cropRatio !== 'none') {
          if (cropRatio === 'custom' && cropWidth && cropHeight) {
            cropStyle = {
              aspectRatio: `${cropWidth}/${cropHeight}`,
              objectFit: data.style?.objectFit || 'cover',
              overflow: 'hidden'
            };
          } else if (cropRatio !== 'custom') {
            const [w, h] = cropRatio.split(':').map(Number);
            cropStyle = {
              aspectRatio: `${w}/${h}`,
              objectFit: data.style?.objectFit || 'cover',
              overflow: 'hidden'
            };
          }
        }

        return (
          <img
            ref={refCallback as React.Ref<HTMLImageElement>}
            {...baseProps}
            src={data.attributes.src}
            alt={data.attributes.alt}
            width={data.attributes.width}
            height={data.attributes.height}
            style={{
              ...baseProps.style,
              ...cropStyle
            }}
          />
        );

      case 'h1':
      case 'h2':
      case 'h3':
      case 'h4':
      case 'h5':
      case 'h6':
        if (isEditing) {
          return (
            <div
              ref={refCallback as React.Ref<HTMLDivElement>}
              style={style}
              className={`editable-element ${data.attributes.class || ''} ${isSelected ? 'ring-2 ring-blue-500' : ''}`.trim()}
            >
              <textarea
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={handleEditSubmit}
                className="w-full h-full p-1 border-none outline-none resize-none bg-transparent"
                autoFocus
                style={{
                  fontSize: data.style.fontSize || '16px',
                  fontWeight: data.style.fontWeight || 'normal',
                  color: data.style.color || '#000000',
                  minHeight: '20px'
                }}
              />
            </div>
          );
        }
        return React.createElement(data.tagName, {
          ref: refCallback as React.Ref<HTMLHeadingElement>,
          ...baseProps,
          children: data.content
        });

      default:
        if (isEditing) {
          return (
            <div
              ref={refCallback as React.Ref<HTMLDivElement>}
              style={style}
              className={`editable-element ${data.attributes.class || ''} ${isSelected ? 'ring-2 ring-blue-500' : ''}`.trim()}
            >
              <textarea
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={handleEditSubmit}
                className="w-full h-full p-1 border-none outline-none resize-none bg-transparent"
                autoFocus
                style={{
                  fontSize: data.style.fontSize || '16px',
                  fontWeight: data.style.fontWeight || 'normal',
                  color: data.style.color || '#000000',
                  minHeight: '20px'
                }}
              />
            </div>
          );
        }
        return (
          <div ref={refCallback as React.Ref<HTMLDivElement>} {...baseProps}>
            {data.content}
          </div>
        );
    }
  };

  return renderElement();
};

export default function Stage({ elements, selectedElement, onElementSelect, onElementUpdate, scale, offset, onPan, onStartPan, onEndPan }: StageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });

  const handleStageClick = (e: React.MouseEvent) => {
    // Deselect when clicking on empty stage area
    if (e.target === stageRef.current) {
      onElementSelect(null, null);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === stageRef.current) {
      setIsDragging(true);
      setLastMousePos({ x: e.clientX, y: e.clientY });
      onStartPan();
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const deltaX = e.clientX - lastMousePos.x;
      const deltaY = e.clientY - lastMousePos.y;
      onPan(deltaX, deltaY);
      setLastMousePos({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      onEndPan();
    }
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
        onEndPan();
      }
    };

    document.addEventListener('mouseup', handleGlobalMouseUp);
    return () => document.removeEventListener('mouseup', handleGlobalMouseUp);
  }, [isDragging, onEndPan]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event;
    const elementId = active.id as string;

    // Find the element and update its position
    const element = elements.find(el => el.id === elementId);
    if (element) {
      const currentTop = parseInt(element.style.top || '0', 10);
      const currentLeft = parseInt(element.style.left || '0', 10);

      const newTop = Math.max(0, currentTop + delta.y);
      const newLeft = Math.max(0, currentLeft + delta.x);

      onElementUpdate(elementId, {
        style: {
          ...element.style,
          top: `${newTop}px`,
          left: `${newLeft}px`
        }
      });
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={stageRef}
        className="bg-white border-2 border-gray-300 relative overflow-hidden stage-container"
        style={{
          width: 720,
          height: 720,
          cursor: isDragging ? 'grabbing' : 'grab',
          transform: `scale(${scale}) translate(${offset.x}px, ${offset.y}px)`
        }}
        onClick={handleStageClick}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        <DndContext onDragEnd={handleDragEnd}>
          {elements.map(element => (
            <DraggableElement
              key={element.id}
              data={element}
              isSelected={selectedElement?.id === element.id}
              onSelect={onElementSelect}
              onUpdate={onElementUpdate}
            />
          ))}
        </DndContext>

        {elements.length === 0 && (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <p className="text-lg mb-2">No elements</p>
              <p className="text-sm">Import HTML or add elements to get started</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
