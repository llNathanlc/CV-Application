import { useId, useState } from "react";
import inputWidth from "../utils/functions";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import { useDragEnd, reorder } from "../utils/dragDrop";
import { v4 as uuidv4 } from "uuid";
import "./bulletPoints.css";

export default function BulletPoints({
  bulletPoints = [],
  onChangeBulletPoints,
  visibility,
}) {
  const [hoveredElement, setHoveredElement] = useState(null);

  function handleDelete(id) {
    const newBulletPoint = bulletPoints.filter((bullet) => bullet.id !== id);

    onChangeBulletPoints(newBulletPoint);
  }
  function updateBulletPoint(id, e) {
    const updatedBulletPoints = bulletPoints.map((bulletPoint) => {
      if (bulletPoint.id === id) {
        return { ...bulletPoint, bulletPoint: e.target.value };
      }
      return bulletPoint;
    });

    onChangeBulletPoints(updatedBulletPoints);
  }
  function handleAdd() {
    const newBulletPoints = [
      ...bulletPoints,
      { id: uuidv4(), bulletPoint: "Bullet point" },
    ];

    onChangeBulletPoints(newBulletPoints);
  }

  // The same bullet points can be on the sheet and in the edit popup at the
  // same time, so every list needs ids of its own for the drag and drop
  const droppableId = `bullets-${useId()}`;
  useDragEnd(droppableId, (result) =>
    onChangeBulletPoints(reorder(bulletPoints, result)),
  );

  function onMouseEnter(id) {
    setHoveredElement(id);
  }
  function onMouseLeave() {
    setHoveredElement(null);
  }

  return (
    <>
      <Droppable droppableId={droppableId} type={droppableId}>
        {(provided) => (
          <ul className="bulletPointsContainer" ref={provided.innerRef}>
            {bulletPoints.map(({ id, bulletPoint }, index) => (
              <Draggable
                key={id}
                draggableId={`${droppableId}-${id}`}
                index={index}
              >
                {(provided) => (
                  <li
                    id={`bulletpoint ${id}`}
                    ref={provided.innerRef}
                    onMouseEnter={() => onMouseEnter(id)}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    onMouseLeave={onMouseLeave}
                    className="bulletPoint"
                  >
                    <label htmlFor={id}>
                      <input
                        type="text"
                        className="inputBulletPoint"
                        style={{ width: inputWidth(bulletPoint) }}
                        name={id}
                        value={bulletPoint}
                        onChange={(e) => {
                          updateBulletPoint(id, e);
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      className="printVisibility removeBulletPointButton"
                      style={{
                        visibility:
                          hoveredElement === id ? "visible" : "hidden",
                      }}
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
      <button
        type="button"
        className="printVisibility addBulletPointButton"
        onClick={handleAdd}
        style={{ visibility: `${visibility}` }}
      >
        Add bulletpoint
      </button>
    </>
  );
}
