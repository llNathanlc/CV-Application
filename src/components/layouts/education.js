import InformationSection from "./informationSection";

export default function Education({ sectionId, provided, children }) {
  return (
    <InformationSection
      sectionId={sectionId}
      provided={provided}
      htmlId="education"
    >
      {children}
    </InformationSection>
  );
}
