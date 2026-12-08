import BackdropLayout from "../layouts/backdropLayout";
import Card from "./card";
import EditSkillForm from "../inputs/editSkillForm";
import AutoSizeInput from "./autoSizeInput";
import "./addSkill.css";

export default function AddSkill({ skill, skillText, onChange }) {
  function changeSkill(newSkillChange) {
    onChange({ skill: newSkillChange });
  }
  function changeSkillText(newSkillTextChange) {
    onChange({ skillText: newSkillTextChange });
  }

  return (
    <div className="skillRow">
      <AutoSizeInput
        className="input-Skill input-Black"
        label="Title"
        value={skill}
        onChange={changeSkill}
      />
      <AutoSizeInput
        multiline
        className="input-Skill"
        label="Skills"
        value={skillText}
        onChange={changeSkillText}
      />
      <BackdropLayout
        type="edit"
        title="Edit skills"
        buttonClassName="entryControl"
      >
        <Card>
          <EditSkillForm
            skill={skill}
            changeSkill={(e) => changeSkill(e)}
            skillText={skillText}
            changeSkillText={(e) => changeSkillText(e)}
          />
        </Card>
      </BackdropLayout>
    </div>
  );
}
