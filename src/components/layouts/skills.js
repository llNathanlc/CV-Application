import BackdropLayout from "./backdropLayout";
import AddSkill from "../display/addSkill";
import AutoSizeInput from "../display/autoSizeInput";
import Card from "../display/card";
import AddSkillForm from "../inputs/addSkillForm";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import { v4 as uuidv4 } from "uuid";
import { useSection } from "../state/stateManager";
import { useDragEnd, reorder } from "../utils/dragDrop";

export default function Skills({ sectionId, provided, children }) {
  const { title, items, setTitle, setItems, addItem, deleteItem, changeItem } =
    useSection(sectionId);

  function addNewSkill(skill, skillText) {
    addItem({ id: uuidv4(), skill: skill, skillText: skillText });
  }

  const droppableId = `list-${sectionId}`;
  useDragEnd(droppableId, (result) => setItems(reorder(items, result)));

  return (
    <div
      id="skills"
      className="cvSection"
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
              className="skillsContainer"
              ref={provided.innerRef}
              {...provided.droppableProps}
            >
              {items.map(({ id, skill, skillText }, index) => (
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
                        aria-label={`Delete ${skill || "this line"}`}
                        title="Delete this line"
                      >
                        -
                      </button>
                      <AddSkill
                        skill={skill}
                        skillText={skillText}
                        onChange={(changes) => changeItem(id, changes)}
                      ></AddSkill>
                      <div
                        className="entryGrabber printVisibility"
                        {...provided.dragHandleProps}
                        aria-label={`Move ${skill || "this line"}`}
                        title="Drag to reorder"
                      >
                        ::
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>
      <BackdropLayout
        type="add"
        title={`Add a line to ${title || "this section"}`}
        buttonClassName="sectionControl"
      >
        <Card>
          <AddSkillForm
            addNewSkill={(skill, skillText) => addNewSkill(skill, skillText)}
          />
        </Card>
      </BackdropLayout>
    </div>
  );
}
