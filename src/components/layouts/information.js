import { useState } from "react";
import BackdropLayout from "./backdropLayout";
import Card from "../display/card";
import InformationForm from "../inputs/informationForm";
import inputWidth from "../utils/functions";
import { useHeader } from "../state/stateManager";

function Information({ provided }) {
  const [header, changeHeader] = useHeader();

  const [visibility, setVisibility] = useState("hidden");

  function onMouseEnter() {
    setVisibility("visible");
  }
  function onMouseLeave() {
    setVisibility("hidden");
  }

  function changeName(newName) {
    changeHeader({ name: newName });
  }
  function changeTlfNumber(newNumber) {
    changeHeader({ tlfNumber: newNumber });
  }
  function changeEmail(newEmail) {
    changeHeader({ email: newEmail });
  }
  function changeLinkedin(newLinkedin) {
    changeHeader({ linkedin: newLinkedin });
  }
  function changeGithub(newGithub) {
    changeHeader({ github: newGithub });
  }

  return (
    <div
      id="Information"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      ref={provided.innerRef}
      {...provided.draggableProps}
      {...provided.dragHandleProps}
    >
      <label htmlFor="name">
        <input
          name="name"
          className="informationName"
          type="text"
          value={header.name}
          style={{ width: inputWidth(header.name) }}
          onChange={(e) => {
            changeName(e.target.value);
          }}
        />
        <BackdropLayout type="edit" buttonVisibility={visibility}>
          <Card>
            <InformationForm
              changeName={(e) => changeName(e)}
              name={header.name}
              changeTlfNumber={(e) => changeTlfNumber(e)}
              tlfNumber={header.tlfNumber}
              changeEmail={(e) => changeEmail(e)}
              email={header.email}
              changeLinkedin={(e) => changeLinkedin(e)}
              linkedin={header.linkedin}
              changeGithub={(e) => changeGithub(e)}
              github={header.github}
            />
          </Card>
        </BackdropLayout>
      </label>
      <div className="informationDiv">
        <label htmlFor="tlfNumber">
          <input
            name="tlfNumber"
            className="input-Header"
            type="text"
            value={header.tlfNumber}
            style={{ width: inputWidth(header.tlfNumber) }}
            onChange={(e) => {
              changeTlfNumber(e.target.value);
            }}
          />
        </label>
        <div>|</div>
        <label htmlFor="email">
          <input
            name="email"
            className="input-Header"
            type="text"
            value={header.email}
            style={{ width: inputWidth(header.email) }}
            onChange={(e) => {
              changeEmail(e.target.value);
            }}
          />
        </label>
        <div>|</div>
        <label htmlFor="linkedin">
          <input
            name="linkedin"
            className="input-Header"
            type="text"
            value={header.linkedin}
            style={{ width: inputWidth(header.linkedin) }}
            onChange={(e) => {
              changeLinkedin(e.target.value);
            }}
          />
        </label>
        <div>|</div>
        <label htmlFor="github">
          <input
            name="github"
            className="input-Header"
            type="text"
            value={header.github}
            style={{ width: inputWidth(header.github) }}
            onChange={(e) => {
              changeGithub(e.target.value);
            }}
          />
        </label>
      </div>
    </div>
  );
}
export default Information;
