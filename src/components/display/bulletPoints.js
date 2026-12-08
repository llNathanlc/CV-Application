import { useEffect, useId, useRef } from "react";
import AutoSizeInput from "./autoSizeInput";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import { useDragEnd, reorder } from "../utils/dragDrop";
import { v4 as uuidv4 } from "uuid";
import "./bulletPoints.css";

// The children go next to the "Add bullet point" button, in the row of
// buttons under the list.
export default function BulletPoints({
  bulletPoints = [],
  onChangeBulletPoints,
  children,
}) {
  const list = useRef(null);

  // The bullet point that gets the cursor once it is on the sheet
  const focusNext = useRef(null);
  useEffect(() => {
    if (!focusNext.current || !list.current) return;
    const field = list.current.querySelector(
      `[data-bullet="${focusNext.current}"] textarea`,
    );
    if (field) {
      field.focus();
      field.setSelectionRange(field.value.length, field.value.length);
      focusNext.current = null;
    }
  });

  function handleDelete(id) {
    const newBulletPoint = bulletPoints.filter((bullet) => bullet.id !== id);

    onChangeBulletPoints(newBulletPoint);
  }
  function updateBulletPoint(id, value) {
    const updatedBulletPoints = bulletPoints.map((bulletPoint) => {
      if (bulletPoint.id === id) {
        return { ...bulletPoint, bulletPoint: value };
      }
      return bulletPoint;
    });

    onChangeBulletPoints(updatedBulletPoints);
  }
  // A new, empty bullet point after the one at index (at the end without it)
  function handleAdd(index = bulletPoints.length - 1) {
    const newBulletPoint = { id: uuidv4(), bulletPoint: "" };
    const newBulletPoints = [...bulletPoints];
    newBulletPoints.splice(index + 1, 0, newBulletPoint);

    focusNext.current = newBulletPoint.id;
    onChangeBulletPoints(newBulletPoints);
  }
  // Writing a list with the keyboard only: Enter starts the next bullet
  // point, Backspace in an empty one removes it
  function onKeyDown(e, id, index) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd(index);
    } else if (e.key === "Backspace" && e.target.value === "") {
      e.preventDefault();
      const neighbour = bulletPoints[index - 1] || bulletPoints[index + 1];
      focusNext.current = neighbour ? neighbour.id : null;
      handleDelete(id);
    }
  }

  // The same bullet points can be on the sheet and in the edit popup at the
  // same time, so every list needs ids of its own for the drag and drop
  const droppableId = `bullets-${useId()}`;
  useDragEnd(droppableId, (result) =>
    onChangeBulletPoints(reorder(bulletPoints, result)),
  );

  return (
    <>
      <Droppable droppableId={droppableId} type={droppableId}>
        {(provided) => (
          <ul
            className="bulletPointsContainer"
            ref={(node) => {
              list.current = node;
              provided.innerRef(node);
            }}
            {...provided.droppableProps}
          >
            {bulletPoints.map(({ id, bulletPoint }, index) => (
              <Draggable
                key={id}
                draggableId={`${droppableId}-${id}`}
                index={index}
              >
                {(provided) => (
                  <li
                    data-bullet={id}
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className="bulletPoint bulletHost"
                  >
                    <AutoSizeInput
                      multiline
                      className="inputBulletPoint"
                      label="Bullet point"
                      value={bulletPoint}
                      onChange={(value) => updateBulletPoint(id, value)}
                      onKeyDown={(e) => onKeyDown(e, id, index)}
                    />
                    <button
                      type="button"
                      className="printVisibility bulletControl removeBulletPointButton"
                      aria-label="Remove bullet point"
                      title="Remove bullet point"
                      onClick={() => handleDelete(id)}
                    >
                      -
                    </button>
                  </li>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </ul>
        )}
      </Droppable>
      <div className="bulletActions">
        <button
          type="button"
          className="printVisibility entryControl addBulletPointButton"
          onClick={() => handleAdd()}
        >
          Add bullet point
        </button>
        {children}
      </div>
    </>
  );
}
