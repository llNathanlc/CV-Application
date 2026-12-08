import InformationSection from "./informationSection";

export default function Projects({ sectionId, provided, children }) {
  return (
    <InformationSection
      sectionId={sectionId}
      provided={provided}
      htmlId="project"
    >
      {children}
    </InformationSection>
  );
}
