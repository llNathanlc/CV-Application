import React, { useState, useRef } from "react";
import Information from "./components/layouts/information";
import Education from "./components/layouts/education";
import Experience from "./components/layouts/experience";
import Projects from "./components/layouts/projects";
import Skills from "./components/layouts/skills";
import NewSection from "./components/layouts/newSection";
import AddSectionForm from "./components/inputs/addSectionForm";
import ResetForm from "./components/inputs/resetForm";
import BackdropLayout from "./components/layouts/backdropLayout";
import Card from "./components/display/card";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import "./components/layouts/parts.css";
import "./app.css";
import A4Sheet from "./components/display/A4Sheet";
import { jsPDF } from "jspdf";
import { toPng } from "html-to-image";
import {
  useCv,
  usePages,
  serializeCv,
  parseCv,
} from "./components/state/stateManager";
import { DragDropProvider } from "./components/utils/dragDrop";

const COMPONENT_MAP = {
  Information: Information,
  Education: Education,
  Experience: Experience,
  Projects: Projects,
  Skills: Skills,
  NewSection: NewSection,
};

function App() {
  const { cv, replaceCv, resetCv } = useCv();
  const { pages, setPages, addSection } = usePages();

  const [dragging, setDragging] = useState(false);
  const [message, setMessage] = useState("");

  const pagesContainer = useRef(null);
  const fileInput = useRef(null);

  function addNewSection(title) {
    addSection(title);
  }

  // A page is full: its last section goes to the top of the next page
  // (a new one when it was the last page)
  function addNewPage(pageIndex) {
    setPages((oldPages) => {
      const page = oldPages[pageIndex];
      // a single section longer than the sheet has nowhere to go
      if (!page || page.length < 2) return oldPages;

      const newPages = [...oldPages];
      newPages[pageIndex] = page.slice(0, -1);
      newPages[pageIndex + 1] = [
        page[page.length - 1],
        ...(oldPages[pageIndex + 1] || []),
      ];
      return newPages;
    });
  }
  function handleDelete(id, pageIndex) {
    setPages((oldPages) => {
      const newPages = [...oldPages];
      newPages[pageIndex] = newPages[pageIndex].filter(
        (item) => item.id !== id,
      );
      return newPages;
    });
  }

  // "Jake Ryan" -> "Jake-Ryan-CV.pdf"
  function fileName(extension) {
    const name = cv.header.name
      .trim()
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-|-$/g, "");
    return `${name ? `${name}-CV` : "CV"}.${extension}`;
  }

  function printButton() {
    window.print();
  }
  const generatePDF = async () => {
    const container = pagesContainer.current;

    // Hide the editing controls (grabbers, +/- and Edit buttons) while the
    // snapshots are taken, without changing the layout of the sheets
    container.classList.add("exporting");
    setMessage("");

    try {
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const sheets = Array.from(container.querySelectorAll(".page"));

      // One snapshot per sheet, each one on its own page of the PDF
      for (const [index, node] of sheets.entries()) {
        const dataUrl = await toPng(node, {
          pixelRatio: 2,
          backgroundColor: "#ffffff",
          // the sheet is centered on screen with a margin, which would
          // push it sideways out of the snapshot
          style: { margin: "0" },
        });
        const imgProps = pdf.getImageProperties(dataUrl);
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        if (index > 0) pdf.addPage();
        pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, pdfHeight);
      }
      pdf.save(fileName("pdf"));
    } catch (error) {
      console.error("Could not generate the PDF", error);
      setMessage("Could not generate the PDF.");
    } finally {
      container.classList.remove("exporting");
    }
  };

  // Save: the whole CV goes into a file that Load can open again, in this
  // browser or in any other
  function saveButton() {
    const file = new Blob([serializeCv(cv)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = fileName("json");
    link.click();
    URL.revokeObjectURL(link.href);
    setMessage("");
  }
  function loadButton() {
    fileInput.current.click();
  }
  function onFileChosen(e) {
    const file = e.target.files[0];
    // so choosing the same file again still counts as a change
    e.target.value = "";
    if (!file) return;

    file
      .text()
      .then((fileText) => {
        replaceCv(parseCv(fileText));
        setMessage("");
      })
      .catch((error) => setMessage(error.message));
  }
  function resetButton() {
    resetCv();
    setMessage("");
  }

  const handleOnDragEnd = (result) => {
    if (!result.destination) return;

    const startPageIndex = result.source.droppableId;
    const endPageIndex = result.destination.droppableId;

    const startPage = [...pages[startPageIndex]];
    const [reorderedItem] = startPage.splice(result.source.index, 1);

    if (startPageIndex === endPageIndex) {
      // Reordering within the same page
      startPage.splice(result.destination.index, 0, reorderedItem);
      setPages((oldPages) => {
        const newPages = [...oldPages];
        newPages[startPageIndex] = startPage;
        return newPages;
      });
    } else {
      // Moving to a different page
      const endPage = [...pages[endPageIndex]];
      endPage.splice(result.destination.index, 0, reorderedItem);
      setPages((oldPages) => {
        const newPages = [...oldPages];
        newPages[startPageIndex] = startPage;
        newPages[endPageIndex] = endPage;
        return newPages;
      });
    }
  };

  return (
    <div>
      <div className="toolbar printVisibility" role="toolbar" aria-label="CV">
        <div className="toolbarTitle">CV Application</div>
        <div className="toolbarGroup">
          <BackdropLayout
            type="text"
            label="+ Section"
            title="Add a new section to the CV"
            buttonClassName="toolbarButton addSectionButton"
          >
            <Card>
              <AddSectionForm addNewSection={(e) => addNewSection(e)} />
            </Card>
          </BackdropLayout>
        </div>
        <div className="toolbarGroup">
          <button
            type="button"
            className="toolbarButton saveButton"
            title="Download the CV as a file you can load again later"
            onClick={saveButton}
          >
            Save
          </button>
          <button
            type="button"
            className="toolbarButton"
            title="Open a CV file saved with the Save button"
            onClick={loadButton}
          >
            Load
          </button>
          <input
            ref={fileInput}
            type="file"
            accept=".json,application/json"
            onChange={onFileChosen}
            style={{ display: "none" }}
            tabIndex={-1}
            aria-hidden="true"
          />
          <BackdropLayout
            type="text"
            label="Reset"
            title="Reset the CV to the example"
            buttonClassName="toolbarButton resetButton"
          >
            <Card>
              <ResetForm resetCv={resetButton} />
            </Card>
          </BackdropLayout>
        </div>
        <div className="toolbarGroup">
          <button
            type="button"
            className="toolbarButton printButton"
            title="Print the CV"
            onClick={printButton}
          >
            Print
          </button>
          <button
            type="button"
            className="toolbarButton printButton"
            title="Download the CV as a PDF"
            onClick={generatePDF}
          >
            Download PDF
          </button>
        </div>
        {message && (
          <div className="toolbarMessage" role="alert">
            {message}
          </div>
        )}
      </div>
      <div className="pages" ref={pagesContainer}>
        <DragDropProvider
          onDragStart={() => setDragging(true)}
          onDragEnd={(result) => {
            setDragging(false);
            if (result.type === "SECTION") handleOnDragEnd(result);
          }}
        >
          {pages.map((page, pageIndex) => (
            <A4Sheet
              key={pageIndex}
              onOverflow={() => addNewPage(pageIndex)}
              paused={dragging}
            >
              <Droppable droppableId={String(pageIndex)} type="SECTION">
                {(provided) => (
                  <div
                    id={`page-${pageIndex}`}
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                  >
                    {page.map(({ id, componentName }, index) => (
                      <Draggable
                        key={id}
                        draggableId={String(id)}
                        index={index}
                      >
                        {(provided) => (
                          <div className="sectionHost">
                            {React.createElement(
                              COMPONENT_MAP[componentName],
                              { sectionId: id, provided },
                              <button
                                type="button"
                                onClick={() => handleDelete(id, pageIndex)}
                                className="printVisibility sectionControl deleteSectionButton"
                                aria-label="Delete this section"
                                title="Delete this section"
                              >
                                -
                              </button>,
                            )}
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </A4Sheet>
          ))}
        </DragDropProvider>
      </div>
    </div>
  );
}

export default App;
