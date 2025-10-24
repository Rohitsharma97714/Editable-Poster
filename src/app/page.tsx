'use client';

import { useState } from 'react';
import Toolbar from '../components/Toolbar';
import Stage from '../components/Stage';
import PropertiesPanel from '@/components/PropertiesPanel';
import ElementTree from '../components/ElementTree';
import { useStage } from '@/hooks/useStage';

export default function Home() {
  const stage = useStage();
  const [showElementTree, setShowElementTree] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Toolbar
        onImport={stage.importHTML}
        onAddElement={stage.addElement}
        onExport={stage.exportHTML}
        onToggleElementTree={() => setShowElementTree(!showElementTree)}
        onZoomIn={stage.zoomIn}
        onZoomOut={stage.zoomOut}
        onResetZoom={stage.resetZoom}
        scale={stage.state.scale}
      />
      
      <div className="flex flex-1 overflow-hidden">
        {showElementTree && (
          <div className="w-64 bg-white border-r border-gray-200 overflow-y-auto">
            <ElementTree
              elements={stage.state.elements}
              selectedElement={stage.state.selectedElement}
              onSelect={stage.selectElement}
            />
          </div>
        )}
        
        <div className="flex-1 flex">
          <div className="flex-1 p-4 overflow-auto flex items-center justify-center">
            <Stage
              elements={stage.state.elements}
              selectedElement={stage.state.selectedElement}
              onElementSelect={stage.selectElement}
              onElementUpdate={stage.updateElement}
              scale={stage.state.scale}
              offset={stage.state.offset}
              onPan={stage.pan}
              onStartPan={stage.startPan}
              onEndPan={stage.endPan}
            />
          </div>
          
          {stage.state.selectedElement && (
            <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
              <PropertiesPanel
                selectedElement={stage.state.selectedElement}
                onUpdate={stage.updateElement}
                onDelete={stage.deleteElement}
              />
            </div>
          )}
        </div>
      </div>
      
      <div className="h-8 bg-gray-800 text-white text-sm px-4 flex items-center justify-between">
        <div>
          {stage.state.selectedElement && `Selected: ${stage.state.selectedElement.data.tagName}`}
        </div>
        <div>
          Scale: {Math.round(stage.state.scale * 100)}%
        </div>
      </div>
    </div>
  );
}