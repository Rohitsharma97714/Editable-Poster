export interface ElementData {
  id: string;
  type: string;
  tagName: string;
  attributes: Record<string, string>;
  style: Record<string, string>;
  content?: string;
  children?: ElementData[];
}

export interface SelectedElement {
  id: string;
  data: ElementData;
}

export interface StageState {
  elements: ElementData[];
  selectedElement: SelectedElement | null;
  scale: number;
  offset: { x: number; y: number };
  isPanning: boolean;
}
