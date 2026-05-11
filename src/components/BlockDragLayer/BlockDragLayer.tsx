import type { EditorView } from 'prosemirror-view';
import { type DragEvent, type FC, type MouseEvent, type ReactNode, useCallback, useRef, useState } from 'react';

import { useStore } from '../../stores/useStore';
import BlockDragHandle from '../BlockDragHandle/BlockDragHandle';
import styles from './BlockDragLayer.module.scss';

type Props = {
  children: ReactNode;
};

type BlockDragHandleState = {
  blockPos: number;
  left: number;
  top: number;
};

type DropIndicatorState = {
  left: number;
  top: number;
  width: number;
};

type DragPreviewState = {
  html: string;
  left: number;
  top: number;
};

type BlockElementInfo = {
  element: HTMLElement;
  pos: number;
  rect: DOMRect;
};

const BLOCK_SELECTOR = 'p,h1,h2,h3,h4,h5,h6';
const HANDLE_ZONE_WIDTH = 48;
const HANDLE_OFFSET = 34;
const transparentDragImage = new Image();
transparentDragImage.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';

function getBlockElements(view: EditorView): BlockElementInfo[] {
  const blockElements: BlockElementInfo[] = [];

  // Берем блоки из документа, а не просто из DOM. Так позиция блока остается
  // связанной с данными редактора, и ее можно использовать при переносе.
  view.state.doc.forEach((_node, offset) => {
    const element = view.nodeDOM(offset);

    if (!(element instanceof HTMLElement) || !element.matches(BLOCK_SELECTOR)) return;

    blockElements.push({
      element,
      pos: offset,
      rect: element.getBoundingClientRect(),
    });
  });

  return blockElements;
}

function findBlockAtPoint(view: EditorView, clientX: number, clientY: number): BlockElementInfo | null {
  for (const blockElement of getBlockElements(view)) {
    const { rect } = blockElement;
    const isInsideVerticalRange = clientY >= rect.top && clientY <= rect.bottom;
    // Ручка должна появляться не только над текстом, но и немного левее блока.
    const isInsideHorizontalRange = clientX >= rect.left - HANDLE_ZONE_WIDTH && clientX <= rect.right;

    if (!isInsideVerticalRange || !isInsideHorizontalRange) continue;

    return blockElement;
  }

  return null;
}

function moveBlock(view: EditorView, fromPos: number, targetInfo: BlockElementInfo, insertAfter: boolean) {
  const { state } = view;
  const fromNode = state.doc.nodeAt(fromPos);
  const targetNode = state.doc.nodeAt(targetInfo.pos);

  if (!fromNode || !targetNode) return;

  let insertPos = insertAfter ? targetInfo.pos + targetNode.nodeSize : targetInfo.pos;

  // Если блок двигается вниз, после удаления все блоки ниже сдвинутся вверх.
  // Поэтому заранее поправляем место вставки на размер переносимого блока.
  if (insertPos > fromPos) {
    insertPos -= fromNode.nodeSize;
  }

  if (insertPos === fromPos) return;

  const transaction = state.tr
    .delete(fromPos, fromPos + fromNode.nodeSize)
    .insert(insertPos, fromNode)
    .scrollIntoView();

  view.dispatch(transaction);
  view.focus();
}

function getDropIndicatorState(editorShell: HTMLDivElement, targetInfo: BlockElementInfo, insertAfter: boolean): DropIndicatorState {
  const editorShellRect = editorShell.getBoundingClientRect();

  // Линия рисуется в координатах обертки редактора, поэтому вычитаем ее отступ
  // от края окна.
  return {
    left: targetInfo.rect.left - editorShellRect.left,
    top: (insertAfter ? targetInfo.rect.bottom : targetInfo.rect.top) - editorShellRect.top,
    width: targetInfo.rect.width,
  };
}

const BlockDragLayer: FC<Props> = ({ children }) => {
  const { documentStore } = useStore();
  const editorShellRef = useRef<HTMLDivElement>(null);
  const draggedBlockPosRef = useRef<number | null>(null);
  const [dragHandle, setDragHandle] = useState<BlockDragHandleState | null>(null);
  const [dropIndicator, setDropIndicator] = useState<DropIndicatorState | null>(null);
  const [dragPreview, setDragPreview] = useState<DragPreviewState | null>(null);

  // Очищаем все временные элементы, которые видны только во время наведения
  // или перетаскивания.
  const clearDragUi = useCallback(() => {
    setDragHandle(null);
    setDropIndicator(null);
    setDragPreview(null);
  }, []);

  const updateDragHandle = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const view = documentStore.view;
    const editorShell = editorShellRef.current;

    if (!view || !editorShell) return;

    const blockInfo = findBlockAtPoint(view, event.clientX, event.clientY);

    if (!blockInfo) {
      setDragHandle(null);
      return;
    }

    const editorShellRect = editorShell.getBoundingClientRect();
    const nextDragHandle = {
      blockPos: blockInfo.pos,
      // Ручка стоит слева от блока и на уровне его верхнего края.
      left: blockInfo.rect.left - editorShellRect.left - HANDLE_OFFSET,
      top: blockInfo.rect.top - editorShellRect.top,
    };

    setDragHandle((currentDragHandle) => {
      if (
        currentDragHandle?.blockPos === nextDragHandle.blockPos
        && currentDragHandle.left === nextDragHandle.left
        && currentDragHandle.top === nextDragHandle.top
      ) {
        return currentDragHandle;
      }

      return nextDragHandle;
    });
  }, [documentStore]);

  const handleMouseLeave = useCallback(() => {
    if (draggedBlockPosRef.current === null) {
      clearDragUi();
    }
  }, [clearDragUi]);

  const handleDragStart = useCallback((event: DragEvent<HTMLButtonElement>) => {
    const view = documentStore.view;

    if (!view || !dragHandle) return;

    const draggedBlockInfo = getBlockElements(view).find(({ pos }) => pos === dragHandle.blockPos);

    if (!draggedBlockInfo) return;

    draggedBlockPosRef.current = dragHandle.blockPos;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('application/x-tinye-block-pos', String(dragHandle.blockPos));
    event.dataTransfer.setData('text/plain', '');
    // Браузер сам рисует копию перетаскиваемого элемента. Прячем ее, чтобы
    // показать свой клон рядом с курсором.
    event.dataTransfer.setDragImage(transparentDragImage, 0, 0);

    setDragPreview({
      html: draggedBlockInfo.element.outerHTML,
      left: event.clientX,
      top: event.clientY,
    });
  }, [documentStore, dragHandle]);

  const handleDragEnd = useCallback(() => {
    draggedBlockPosRef.current = null;
    clearDragUi();
  }, [clearDragUi]);

  const handleDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
    const view = documentStore.view;
    const editorShell = editorShellRef.current;

    if (!view || !editorShell || draggedBlockPosRef.current === null) return;

    // Без preventDefault браузер не разрешит бросить элемент в эту область.
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    setDragPreview((currentDragPreview) => {
      if (!currentDragPreview) return currentDragPreview;

      return {
        ...currentDragPreview,
        left: event.clientX,
        top: event.clientY,
      };
    });

    const targetInfo = findBlockAtPoint(view, event.clientX, event.clientY);

    if (!targetInfo) {
      setDropIndicator(null);
      return;
    }

    // Верхняя половина блока означает вставку перед ним, нижняя - после него.
    const insertAfter = event.clientY > targetInfo.rect.top + targetInfo.rect.height / 2;
    const nextDropIndicator = getDropIndicatorState(editorShell, targetInfo, insertAfter);

    setDropIndicator((currentDropIndicator) => {
      if (
        currentDropIndicator?.left === nextDropIndicator.left
        && currentDropIndicator.top === nextDropIndicator.top
        && currentDropIndicator.width === nextDropIndicator.width
      ) {
        return currentDropIndicator;
      }

      return nextDropIndicator;
    });
  }, [documentStore]);

  const handleDrop = useCallback((event: DragEvent<HTMLDivElement>) => {
    const view = documentStore.view;
    const draggedBlockPos = draggedBlockPosRef.current;

    if (!view || draggedBlockPos === null) return;

    const targetInfo = findBlockAtPoint(view, event.clientX, event.clientY);

    if (!targetInfo) return;

    event.preventDefault();

    // Используем то же правило, что и для линии: верхняя половина - перед
    // блоком, нижняя - после блока.
    const insertAfter = event.clientY > targetInfo.rect.top + targetInfo.rect.height / 2;
    moveBlock(view, draggedBlockPos, targetInfo, insertAfter);
    draggedBlockPosRef.current = null;
    clearDragUi();
  }, [clearDragUi, documentStore]);

  return (
    <div
      ref={editorShellRef}
      className={styles.editorShell}
      onMouseMove={updateDragHandle}
      onMouseLeave={handleMouseLeave}
      onDragOverCapture={handleDragOver}
      onDropCapture={handleDrop}
    >
      {children}
      {dragHandle && (
        <BlockDragHandle
          left={dragHandle.left}
          top={dragHandle.top}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        />
      )}
      {dropIndicator && (
        <div
          className={styles.dropIndicator}
          style={{
            left: dropIndicator.left,
            top: dropIndicator.top,
            width: dropIndicator.width,
          }}
        />
      )}
      {dragPreview && (
        <div
          className={styles.dragPreview}
          style={{
            left: dragPreview.left,
            top: dragPreview.top,
          }}
          dangerouslySetInnerHTML={{ __html: dragPreview.html }}
        />
      )}
    </div>
  );
};

export default BlockDragLayer;
