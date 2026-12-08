import InformationSection from "./informationSection";

export default function Experience({ sectionId, provided, children }) {
  return (
    <InformationSection
      sectionId={sectionId}
      provided={provided}
      htmlId="experience"
    >
      {children}
    </InformationSection>
  );
}
