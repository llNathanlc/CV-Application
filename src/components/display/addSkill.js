import BackdropLayout from "../layouts/backdropLayout";
import Card from "./card";
import EditSkillForm from "../inputs/editSkillForm";
import inputWidth from "../utils/functions";
import "./addSkill.css";

export default function AddSkill({
  skill,
  skillText,
  onChange,
  editButtonVisibility,
}) {
  function changeSkill(newSkillChange) {
    onChange({ skill: newSkillChange });
  }
  function changeSkillText(newSkillTextChange) {
    onChange({ skillText: newSkillTextChange });
  }

  return (
    <div>
      <label htmlFor="skill">
        <input
          className="input-Skill input-Black"
          name="skill"
          type="text"
          style={{ width: inputWidth(skill) }}
          value={skill}
          onChange={(e) => {
            changeSkill(e.target.value);
          }}
        />
      </label>
      <label htmlFor="skillText">
        <input
          className="input-Skill"
          name="skillText"
          type="text"
          style={{ width: inputWidth(skillText) }}
          value={skillText}
          onChange={(e) => {
            changeSkillText(e.target.value);
          }}
        />
      </label>
      <BackdropLayout type="edit" buttonVisibility={editButtonVisibility}>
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
