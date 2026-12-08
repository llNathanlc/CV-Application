import { useState } from "react";
import BackdropLayout from "../layouts/backdropLayout";
import Card from "./card";
import EditForm from "../inputs/editForm";
import BulletPoints from "./bulletPoints";
import "./addInformation.css";
import inputWidth from "../utils/functions";

export default function AddInformation({
  name,
  date,
  information,
  place,
  bulletPoints,
  onChange,
}) {
  const [visibility, setVisibility] = useState("hidden");

  function changeName(newNameAdd) {
    onChange({ name: newNameAdd });
  }
  function changeDate(newDateAdd) {
    onChange({ date: newDateAdd });
  }
  function changeInformation(newInformationAdd) {
    onChange({ information: newInformationAdd });
  }
  function changePlace(newPlaceAdd) {
    onChange({ place: newPlaceAdd });
  }
  function onChangeBulletPoints(newBulletPointsAdd) {
    onChange({ bulletPoints: newBulletPointsAdd });
  }
  function onMouseEnter() {
    setVisibility("visible");
  }
  function onMouseLeave() {
    setVisibility("hidden");
  }
  return (
    <>
      <div
        className="gridContainer"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <div className="add-InformationGrid">
          <label htmlFor="name">
            <input
              className="input-Information nameSection"
              type="text"
              name="name"
              value={name}
              style={{ width: inputWidth(name) }}
              onChange={(e) => {
                changeName(e.target.value);
              }}
            />
          </label>
          <label htmlFor="date" style={{ justifySelf: "end" }}>
            <input
              className="input-Information cursiveText-Information rightSideInput-Information"
              type="text"
              name="date"
              style={{ width: inputWidth(date) }}
              value={date}
              onChange={(e) => {
                changeDate(e.target.value);
              }}
            />
          </label>
          <label htmlFor="information">
            <input
              className="input-Information cursiveText-Information"
              type="text"
              name="information"
              style={{ width: inputWidth(information) }}
              value={information}
              onChange={(e) => {
                changeInformation(e.target.value);
              }}
            />
          </label>
          <label htmlFor="place" style={{ justifySelf: "end" }}>
            <input
              className="input-Information rightSideInput-Information"
              type="text"
              name="place"
              style={{ width: inputWidth(place) }}
              value={place}
              onChange={(e) => {
                changePlace(e.target.value);
              }}
            />
          </label>
          <BackdropLayout type="edit" buttonVisibility={visibility}>
            {" "}
            <Card>
              <EditForm
                name={name}
                changeName={(e) => changeName(e)}
                date={date}
                changeDate={(e) => changeDate(e)}
                information={information}
                changeInformation={(e) => changeInformation(e)}
                place={place}
                changePlace={(e) => changePlace(e)}
                bulletPoints={bulletPoints}
                onChangeBulletPoints={(e) => onChangeBulletPoints(e)}
              />
            </Card>
          </BackdropLayout>
        </div>
        <BulletPoints
          bulletPoints={bulletPoints}
          onChangeBulletPoints={(e) => onChangeBulletPoints(e)}
          visibility={visibility}
        />
      </div>
    </>
  );
}
