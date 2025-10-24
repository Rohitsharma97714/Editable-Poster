import { SelectedElement } from '@/types';

interface PropertiesPanelProps {
  selectedElement: SelectedElement | null;
  onUpdate: (elementId: string, updates: Partial<any>) => void;
  onDelete: (elementId: string) => void;
}

export default function PropertiesPanel({ selectedElement, onUpdate, onDelete }: PropertiesPanelProps) {
  if (!selectedElement) return null;
  const { data } = selectedElement;

  const handleTextChange = (property: string, value: string) => {
    onUpdate(data.id, { [property]: value });
  };

  const handleStyleChange = (property: string, value: string) => {
    onUpdate(data.id, {
      style: {
        ...data.style,
        [property]: value
      }
    });
  };

  const handleImageChange = (property: string, value: string) => {
    onUpdate(data.id, {
      attributes: {
        ...data.attributes,
        [property]: value
      }
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handleImageChange('src', e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-80 panel border-l border-gray-200 p-6 overflow-y-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h2 className="text-lg font-semibold text-gray-800">Properties</h2>
      </div>

      <div className="space-y-6">
        <div className="bg-gray-50 rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Element Type</label>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              {data.tagName?.toUpperCase() || 'UNKNOWN'}
            </span>
          </div>
        </div>

        {data.type === 'text' && (
          <>
            <div className="bg-gray-50 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
              <textarea
                value={data.content || ''}
                onChange={(e) => handleTextChange('content', e.target.value)}
                className="input-field resize-none"
                rows={3}
                placeholder="Double-click element on stage to edit inline"
              />
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-3">Typography</label>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Font Size</label>
                  <input
                    type="text"
                    value={data.style?.fontSize || ''}
                    onChange={(e) => handleStyleChange('fontSize', e.target.value)}
                    className="input-field text-sm"
                    placeholder="16px"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-500 mb-1">Color</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={data.style?.color || '#000000'}
                      onChange={(e) => handleStyleChange('color', e.target.value)}
                      className="w-12 h-8 border border-gray-300 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={data.style?.color || '#000000'}
                      onChange={(e) => handleStyleChange('color', e.target.value)}
                      className="input-field text-sm flex-1"
                    />
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {data.type === 'image' && (
          <>
            <div className="bg-gray-50 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-3">Image Properties</label>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Upload Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Image URL</label>
                  <input
                    type="text"
                    value={data.attributes.src || ''}
                    onChange={(e) => handleImageChange('src', e.target.value)}
                    className="input-field text-sm"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Alt Text</label>
                  <input
                    type="text"
                    value={data.attributes.alt || ''}
                    onChange={(e) => handleImageChange('alt', e.target.value)}
                    className="input-field text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-3">Dimensions</label>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Width</label>
                  <input
                    type="text"
                    value={data.style?.width || ''}
                    onChange={(e) => handleStyleChange('width', e.target.value)}
                    className="input-field text-sm"
                    placeholder="200px"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Height</label>
                  <input
                    type="text"
                    value={data.style?.height || ''}
                    onChange={(e) => handleStyleChange('height', e.target.value)}
                    className="input-field text-sm"
                    placeholder="200px"
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-3">Crop & Transform</label>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Crop Ratio</label>
                  <select
                    value={data.attributes['data-crop-ratio'] || 'none'}
                    onChange={(e) => handleImageChange('data-crop-ratio', e.target.value)}
                    className="input-field text-sm"
                  >
                    <option value="none">None</option>
                    <option value="1:1">Square (1:1)</option>
                    <option value="4:3">Standard (4:3)</option>
                    <option value="16:9">Widescreen (16:9)</option>
                    <option value="3:2">Photo (3:2)</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>
                {data.attributes['data-crop-ratio'] === 'custom' && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Crop Width</label>
                      <input
                        type="number"
                        value={data.attributes['data-crop-width'] || ''}
                        onChange={(e) => handleImageChange('data-crop-width', e.target.value)}
                        className="input-field text-sm"
                        placeholder="200"
                        min="1"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Crop Height</label>
                      <input
                        type="number"
                        value={data.attributes['data-crop-height'] || ''}
                        onChange={(e) => handleImageChange('data-crop-height', e.target.value)}
                        className="input-field text-sm"
                        placeholder="200"
                        min="1"
                      />
                    </div>
                  </div>
                )}
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Object Fit</label>
                  <select
                    value={data.style?.objectFit || 'fill'}
                    onChange={(e) => handleStyleChange('objectFit', e.target.value)}
                    className="input-field text-sm"
                  >
                    <option value="fill">Fill</option>
                    <option value="contain">Contain</option>
                    <option value="cover">Cover</option>
                    <option value="none">None</option>
                    <option value="scale-down">Scale Down</option>
                  </select>
                </div>
              </div>
            </div>
          </>
        )}

        <div className="bg-gray-50 rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-700 mb-3">Position</label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Top</label>
              <input
                type="text"
                value={data.style?.top || ''}
                onChange={(e) => handleStyleChange('top', e.target.value)}
                className="input-field text-sm"
                placeholder="50px"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Left</label>
              <input
                type="text"
                value={data.style?.left || ''}
                onChange={(e) => handleStyleChange('left', e.target.value)}
                className="input-field text-sm"
                placeholder="50px"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <button
            onClick={() => onDelete(data.id)}
            className="btn-danger w-full flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete Element
          </button>
        </div>
      </div>
    </div>
  );
}
