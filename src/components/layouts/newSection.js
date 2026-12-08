import InformationSection from "./informationSection";

// A section added by the user with the + button
export default function NewSection({ sectionId, provided, children }) {
  return (
    <InformationSection
      sectionId={sectionId}
      provided={provided}
      className="newSection"
    >
      {children}
    </InformationSection>
  );
}
