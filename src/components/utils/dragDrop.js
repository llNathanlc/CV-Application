import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import { DragDropContext } from "@hello-pangea/dnd";

// The library wants a single DragDropContext for the whole application, but
// every list here (pages, sections, bullet points) knows how to reorder
// itself. So each list registers what to do when a drag that started in it
// ends, and the one context at the top passes the result to the right list.

const DragEndContext = createContext(null);

export function DragDropProvider({ children, onDragStart, onDragEnd }) {
  const handlers = useRef(new Map());

  const register = useCallback((droppableId, handler) => {
    handlers.current.set(droppableId, handler);
    return () => {
      if (handlers.current.get(droppableId) === handler) {
        handlers.current.delete(droppableId);
      }
    };
  }, []);

  function handleDragEnd(result) {
    if (onDragEnd) onDragEnd(result);
    if (!result.destination) return;
    const handler = handlers.current.get(result.source.droppableId);
    if (handler) handler(result);
  }

  return (
    <DragEndContext.Provider value={register}>
      <DragDropContext onDragStart={onDragStart} onDragEnd={handleDragEnd}>
        {children}
      </DragDropContext>
    </DragEndContext.Provider>
  );
}

// Call it in the component that renders <Droppable droppableId={...}>
export function useDragEnd(droppableId, onDragEnd) {
  const register = useContext(DragEndContext);
  const latest = useRef(onDragEnd);

  useEffect(() => {
    latest.current = onDragEnd;
  });

  useEffect(
    () => register(droppableId, (result) => latest.current(result)),
    [register, droppableId],
  );
}

// Moves one element of a list, the usual answer to a finished drag
export function reorder(list, result) {
  const items = Array.from(list);
  const [reorderedItem] = items.splice(result.source.index, 1);
  items.splice(result.destination.index, 0, reorderedItem);
  return items;
}
