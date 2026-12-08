import BackdropLayout from "./backdropLayout";
import Card from "../display/card";
import AutoSizeInput from "../display/autoSizeInput";
import InformationForm from "../inputs/informationForm";
import { useHeader } from "../state/stateManager";

// The contact details under the name, in the order they are written
const CONTACT_FIELDS = [
  { key: "tlfNumber", label: "Phone number" },
  { key: "email", label: "Email" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "github", label: "GitHub" },
];

function Information({ provided }) {
  const [header, changeHeader] = useHeader();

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
      ref={provided.innerRef}
      {...provided.draggableProps}
      {...provided.dragHandleProps}
      aria-label="Name and contact details, drag to move"
    >
      <AutoSizeInput
        className="informationName"
        label="Name"
        value={header.name}
        onChange={changeName}
      />
      <BackdropLayout
        type="edit"
        title="Edit name and contact details"
        buttonClassName="sectionControl"
      >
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
      {/* a field left empty is not printed, and neither is its separator */}
      <div className="informationDiv">
        {CONTACT_FIELDS.map(({ key, label }) => (
          <span
            key={key}
            className={`headerField${header[key] ? "" : " isEmpty"}`}
          >
            <AutoSizeInput
              className="input-Header"
              label={label}
              value={header[key]}
              onChange={(value) => changeHeader({ [key]: value })}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
export default Information;
