import { ElementData, SelectedElement } from '@/types';

interface ElementTreeProps {
  elements: ElementData[];
  selectedElement: SelectedElement | null;
  onSelect: (element: HTMLElement | null, data: ElementData | null) => void;
}

export default function ElementTree({ elements, selectedElement, onSelect }: ElementTreeProps) {
  const renderElement = (element: ElementData, level: number = 0) => {
    const isSelected = selectedElement?.id === element.id;

    return (
      <div key={element.id} className="ml-4">
        <div
          className={`p-2 text-sm cursor-pointer hover:bg-gray-100 ${
            isSelected ? 'bg-blue-100 text-blue-600' : ''
          }`}
          style={{ paddingLeft: `${level * 12 + 8}px` }}
          onClick={() => onSelect(null, element)}
        >
          <span className="font-medium">{element.tagName}</span>
          {element.content && (
            <span className="text-gray-500 ml-2 truncate">- {element.content}</span>
          )}
        </div>
        {element.children?.map(child => renderElement(child, level + 1))}
      </div>
    );
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-4">Element Tree</h2>
      <div className="space-y-1">
        {elements.map(element => renderElement(element))}
      </div>
    </div>
  );
}
