import { useState } from "react";
import BackdropLayout from "./backdropLayout";
import AddSkill from "../display/addSkill";
import Card from "../display/card";
import AddSkillForm from "../inputs/addSkillForm";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import { v4 as uuidv4 } from "uuid";
import { useSection } from "../state/stateManager";
import { useDragEnd, reorder } from "../utils/dragDrop";
import inputWidth from "../utils/functions";

export default function Skills({ sectionId, provided, children }) {
  const { title, items, setTitle, setItems, addItem, deleteItem, changeItem } =
    useSection(sectionId);

  const [visibilityAddButton, setVisibilityAddButton] = useState("hidden");

  const [hoveredElement, setHoveredElement] = useState(null);

  function addNewSkill(skill, skillText) {
    addItem({ id: uuidv4(), skill: skill, skillText: skillText });
  }

  function onMouseEnterSkills() {
    setVisibilityAddButton("visible");
  }

  function onMouseLeaveSkills() {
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
      id="skills"
      onMouseEnter={onMouseEnterSkills}
      onMouseLeave={onMouseLeaveSkills}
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
                      {...provided.dragHandleProps}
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
                      <AddSkill
                        skill={skill}
                        skillText={skillText}
                        onChange={(changes) => changeItem(id, changes)}
                        editButtonVisibility={
                          hoveredElement === id ? "visible" : "hidden"
                        }
                      ></AddSkill>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>
      <BackdropLayout type="add" buttonVisibility={visibilityAddButton}>
        <Card>
          <AddSkillForm
            addNewSkill={(skill, skillText) => addNewSkill(skill, skillText)}
          />
        </Card>
      </BackdropLayout>
    </div>
  );
}
