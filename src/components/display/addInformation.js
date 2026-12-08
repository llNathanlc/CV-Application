import BackdropLayout from "../layouts/backdropLayout";
import Card from "./card";
import EditForm from "../inputs/editForm";
import BulletPoints from "./bulletPoints";
import AutoSizeInput from "./autoSizeInput";
import "./addInformation.css";

export default function AddInformation({
  name,
  date,
  information,
  place,
  bulletPoints,
  onChange,
}) {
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
  return (
    <div className="gridContainer">
      <div className="add-InformationGrid">
        <AutoSizeInput
          className="input-Information nameSection"
          label="Name"
          value={name}
          onChange={changeName}
        />
        <AutoSizeInput
          className="input-Information cursiveText-Information rightSideInput-Information"
          label="Date"
          value={date}
          onChange={changeDate}
        />
        <AutoSizeInput
          className="input-Information cursiveText-Information"
          label="Information"
          value={information}
          onChange={changeInformation}
        />
        <AutoSizeInput
          className="input-Information rightSideInput-Information"
          label="Place"
          value={place}
          onChange={changePlace}
        />
      </div>
      <BulletPoints
        bulletPoints={bulletPoints}
        onChangeBulletPoints={(e) => onChangeBulletPoints(e)}
      >
        <BackdropLayout
          type="edit"
          title="Edit entry"
          buttonClassName="entryControl"
        >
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
      </BulletPoints>
    </div>
  );
}
