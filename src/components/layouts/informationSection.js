import BackdropLayout from "./backdropLayout";
import Card from "../display/card";
import AddInformation from "../display/addInformation";
import AutoSizeInput from "../display/autoSizeInput";
import AddForm from "../inputs/addForm";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import { useSection } from "../state/stateManager";
import { useDragEnd, reorder } from "../utils/dragDrop";

// A section made of entries with name, date, information, place and bullet
// points. Education, Experience, Projects and the sections added by the
// user are all this same list, each one with its own data.
export default function InformationSection({
  sectionId,
  provided,
  children,
  htmlId,
  className = "",
}) {
  const { title, items, setTitle, setItems, addItem, deleteItem, changeItem } =
    useSection(sectionId);

  const droppableId = `list-${sectionId}`;
  useDragEnd(droppableId, (result) => setItems(reorder(items, result)));

  return (
    <div
      id={htmlId}
      className={`cvSection ${className}`.trim()}
      ref={provided.innerRef}
      {...provided.draggableProps}
    >
      <div>
        <div className="sectionTitle">
          <div
            className="grabber printVisibility"
            {...provided.dragHandleProps}
            aria-label={`Move the section ${title}`}
            title="Drag to move the section"
          >
            ::
          </div>
          <AutoSizeInput
            className="titleInput"
            label="Section title"
            value={title}
            onChange={setTitle}
          />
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
                        className="section entryHost"
                      >
                        <button
                          type="button"
                          onClick={() => deleteItem(id)}
                          className="printVisibility entryControl deleteInformationButton"
                          aria-label={`Delete ${name || "this entry"}`}
                          title="Delete this entry"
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
                          className="entryGrabber printVisibility"
                          {...provided.dragHandleProps}
                          aria-label={`Move ${name || "this entry"}`}
                          title="Drag to reorder"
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
      <BackdropLayout
        type="add"
        title={`Add an entry to ${title || "this section"}`}
        buttonClassName="sectionControl"
      >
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
