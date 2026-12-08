import { useState } from "react";
import BackdropLayout from "./backdropLayout";
import Card from "../display/card";
import AddInformation from "../display/addInformation";
import AddForm from "../inputs/addForm";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import { useSection } from "../state/stateManager";
import { useDragEnd, reorder } from "../utils/dragDrop";
import inputWidth from "../utils/functions";

// A section made of entries with name, date, information, place and bullet
// points. Education, Experience, Projects and the sections added by the
// user are all this same list, each one with its own data.
export default function InformationSection({
  sectionId,
  provided,
  children,
  htmlId,
  className,
}) {
  const { title, items, setTitle, setItems, addItem, deleteItem, changeItem } =
    useSection(sectionId);

  const [visibilityAddButton, setVisibilityAddButton] = useState("hidden");

  const [hoveredElement, setHoveredElement] = useState(null);

  function onMouseEnterList() {
    setVisibilityAddButton("visible");
  }

  function onMouseLeaveList() {
    setVisibilityAddButton("hidden");
  }

  function onMouseEnterSection(id) {
    setHoveredElement(id);
  }
  function onMouseLeaveSection() {
    setHoveredElement(null);
  }

  const droppableId = `list-${sectionId}`;
  useDragEnd(droppableId, (result) => setItems(reorder(items, result)));

  return (
    <div
      id={htmlId}
      className={className}
      onMouseEnter={onMouseEnterList}
      onMouseLeave={onMouseLeaveList}
      ref={provided.innerRef}
      {...provided.draggableProps}
    >
      <div>
        <div className="sectionTitle">
          <div
            className="grabber printVisibility"
            {...provided.dragHandleProps}
          >
            ::
          </div>
          <input
            type="text"
            value={title}
            style={{ width: inputWidth(title) }}
            onChange={(e) => setTitle(e.target.value)}
            className="titleInput"
          ></input>
          {children}
        </div>
        <div className="borderBottomBlack"></div>
        <Droppable droppableId={droppableId} type={droppableId}>
          {(provided) => (
            <div
              className="informationContainer"
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              {items.map(
                (
                  { id, name, date, information, place, bulletPoints },
                  index,
                ) => (
                  <Draggable key={id} draggableId={String(id)} index={index}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        id={id}
                        className="section"
                        onMouseEnter={() => onMouseEnterSection(id)}
                        onMouseLeave={onMouseLeaveSection}
                      >
                        <button
                          type="button"
                          style={{
                            visibility:
                              hoveredElement === id ? "visible" : "hidden",
                          }}
                          onClick={() => deleteItem(id)}
                          className="printVisibility deleteInformationButton"
                        >
                          -
                        </button>
                        <AddInformation
                          name={name}
                          date={date}
                          information={information}
                          place={place}
                          bulletPoints={bulletPoints}
                          onChange={(changes) => changeItem(id, changes)}
                        />
                        <div
                          className="printVisibility"
                          style={{
                            cursor: "grab",
                          }}
                          {...provided.dragHandleProps}
                        >
                          ::
                        </div>
                      </div>
                    )}
                  </Draggable>
                ),
              )}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>
      <BackdropLayout type="add" buttonVisibility={visibilityAddButton}>
        <Card>
          <AddForm
            addNewInformation={(
              id,
              name,
              date,
              information,
              place,
              bulletPoints,
            ) => addItem({ id, name, date, information, place, bulletPoints })}
          />
        </Card>
      </BackdropLayout>
    </div>
  );
}
