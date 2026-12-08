import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { createExampleCv, exampleHeader, exampleSections } from "./exampleCv";

// The whole CV lives here, in one object:
//
//   {
//     header:   { name, tlfNumber, email, linkedin, github },
//     pages:    [ [ { id, componentName }, ... ], ... ],   one list per sheet
//     sections: { [id]: { title, items: [...] } },         one per section
//   }
//
// Components read and change their own part through the hooks below, the
// object is saved to localStorage on every change, and the same object is
// what the Save button downloads and the Load button reads back.

const STORAGE_KEY = "cv-application";
const FILE_APP = "cv-application";
const FILE_VERSION = 1;

const CvContext = createContext(null);

/* ---------- reading: validation, files and old versions ---------- */

const text = (value, fallback = "") =>
  typeof value === "string" ? value : fallback;

function normalizeBulletPoints(bulletPoints) {
  if (!Array.isArray(bulletPoints)) return [];
  return bulletPoints
    .filter((bullet) => bullet && typeof bullet === "object")
    .map((bullet) => ({
      id: text(bullet.id) || uuidv4(),
      bulletPoint: text(bullet.bulletPoint),
    }));
}

function normalizeItem(item, componentName) {
  if (componentName === "Skills") {
    return {
      id: text(item.id) || uuidv4(),
      skill: text(item.skill),
      skillText: text(item.skillText),
    };
  }
  return {
    id: text(item.id) || uuidv4(),
    name: text(item.name),
    date: text(item.date),
    information: text(item.information),
    place: text(item.place),
    bulletPoints: normalizeBulletPoints(item.bulletPoints),
  };
}

// Takes anything that claims to be a CV and returns a complete, safe one.
// Throws when it is not a CV at all.
export function normalizeCv(data) {
  if (!data || typeof data !== "object" || !Array.isArray(data.pages)) {
    throw new Error("This is not a CV saved with this application.");
  }

  const sections = {};
  const usedIds = new Set();

  const pages = data.pages
    .filter((page) => Array.isArray(page))
    .map((page) =>
      page
        .filter(
          (item) =>
            item &&
            typeof item.id === "string" &&
            (item.componentName === "Information" ||
              item.componentName in exampleSections) &&
            !usedIds.has(item.id),
        )
        .map(({ id, componentName }) => {
          usedIds.add(id);
          if (componentName !== "Information") {
            const saved = data.sections?.[id];
            const fallback = exampleSections[componentName]();
            sections[id] = {
              title: text(saved?.title, fallback.title),
              items: Array.isArray(saved?.items)
                ? saved.items
                    .filter((item) => item && typeof item === "object")
                    .map((item) => normalizeItem(item, componentName))
                : fallback.items,
            };
          }
          return { id, componentName };
        }),
    )
    .filter((page) => page.length !== 0);

  if (pages.length === 0) {
    throw new Error("This CV has no sections in it.");
  }

  const header = {};
  Object.keys(exampleHeader).forEach((key) => {
    header[key] = text(data.header?.[key], exampleHeader[key]);
  });

  return { header, pages, sections };
}

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

// Before the state manager existed every component kept its own
// localStorage key. This gathers those keys into one CV so nothing that was
// already written is lost.
function migrateOldStorage() {
  const oldPages = readStorage("pages");
  if (!Array.isArray(oldPages)) return null;

  const OLD_KEYS = {
    Education: ["educationList-education", "cvState-educationExample"],
    Experience: ["experienceList-experience", "cvState-experienceExample"],
    Projects: ["projectList-project", "cvState-projectExample"],
    Skills: ["skillsList-skills", "cvState-skillExample-"],
    NewSection: ["newSectionList-section", "cvState-experienceExample"],
  };

  const sections = {};
  oldPages.flat().forEach((section) => {
    const keys = OLD_KEYS[section?.componentName];
    if (!keys) return;
    const [listKey, itemPrefix] = keys;
    const list = readStorage(listKey);
    if (!Array.isArray(list)) return;

    // The list only had the first values; the edits were stored per item
    const items = list.map((item) => {
      const edited = readStorage(`${itemPrefix}${item.id}`) || {};
      return {
        // all the custom sections shared one list, so they need new ids
        id: section.componentName === "NewSection" ? uuidv4() : item.id,
        name: edited.newName ?? item.name,
        date: edited.newDate ?? item.date,
        information: edited.newInformation ?? item.information,
        place: edited.newPlace ?? item.place,
        bulletPoints: edited.newBulletPoints ?? item.bulletPoints,
        skill: edited.newSkill ?? item.skill,
        skillText: edited.newSkillText ?? item.skillText,
      };
    });
    sections[section.id] = { title: section.props?.title, items };
  });

  const oldHeader = readStorage("cvState-header") || {};
  const header = {
    name: oldHeader.newName,
    tlfNumber: oldHeader.newTlfNumber,
    email: oldHeader.newEmail,
    linkedin: oldHeader.newLinkedin,
    github: oldHeader.newGithub,
  };

  try {
    return normalizeCv({ header, pages: oldPages, sections });
  } catch {
    return null;
  }
}

function loadCv() {
  const saved = readStorage(STORAGE_KEY);
  if (saved) {
    try {
      return normalizeCv(saved);
    } catch {
      // fall through to a fresh CV
    }
  }
  return migrateOldStorage() || createExampleCv();
}

// The text of the file the Save button downloads
export function serializeCv(cv) {
  return JSON.stringify(
    { app: FILE_APP, version: FILE_VERSION, ...cv },
    null,
    2,
  );
}

// The opposite: from the text of a saved file to a CV. Throws an Error with
// a message for the user when the file is not valid.
export function parseCv(fileText) {
  let data;
  try {
    data = JSON.parse(fileText);
  } catch {
    throw new Error("This file is not a CV saved with this application.");
  }
  if (data?.app !== FILE_APP) {
    throw new Error("This file is not a CV saved with this application.");
  }
  if (data.version > FILE_VERSION) {
    throw new Error(
      "This CV was saved with a newer version of the application.",
    );
  }
  return normalizeCv(data);
}

/* ---------- provider and hooks ---------- */

export function CvProvider({ children }) {
  const [cv, setCv] = useState(loadCv);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cv));
  }, [cv]);

  const value = useMemo(() => ({ cv, setCv }), [cv]);

  return <CvContext.Provider value={value}>{children}</CvContext.Provider>;
}

// The whole CV, for the things that work on all of it (save, load, reset)
export function useCv() {
  const { cv, setCv } = useContext(CvContext);

  return {
    cv,
    replaceCv: (newCv) => setCv(normalizeCv(newCv)),
    resetCv: () => setCv(createExampleCv()),
  };
}

// The sheets and the order of the sections inside them
export function usePages() {
  const { cv, setCv } = useContext(CvContext);

  // Works like the setter of useState. Sections that are no longer in any
  // page are deleted, and so are the pages left empty.
  function setPages(update) {
    setCv((oldCv) => {
      const newPages = (
        typeof update === "function" ? update(oldCv.pages) : update
      ).filter((page) => page.length !== 0);
      if (newPages.length === 0) return oldCv;

      const sections = {};
      newPages.flat().forEach(({ id }) => {
        if (oldCv.sections[id]) sections[id] = oldCv.sections[id];
      });
      return { ...oldCv, pages: newPages, sections };
    });
  }

  function addSection(title) {
    setCv((oldCv) => {
      const id = uuidv4();
      const pages = [...oldCv.pages];
      const lastPageIndex = pages.length - 1;
      pages[lastPageIndex] = [
        ...pages[lastPageIndex],
        { id, componentName: "NewSection" },
      ];
      return {
        ...oldCv,
        pages,
        sections: {
          ...oldCv.sections,
          [id]: exampleSections.NewSection(title),
        },
      };
    });
  }

  return { pages: cv.pages, setPages, addSection };
}

// Name and contact details at the top of the CV
export function useHeader() {
  const { cv, setCv } = useContext(CvContext);

  function changeHeader(changes) {
    setCv((oldCv) => ({
      ...oldCv,
      header: { ...oldCv.header, ...changes },
    }));
  }

  return [cv.header, changeHeader];
}

// One section (education, skills, a custom one...): its title and its list
export function useSection(sectionId) {
  const { cv, setCv } = useContext(CvContext);
  const section = cv.sections[sectionId];

  function changeSection(change) {
    setCv((oldCv) => {
      const oldSection = oldCv.sections[sectionId];
      if (!oldSection) return oldCv;
      return {
        ...oldCv,
        sections: {
          ...oldCv.sections,
          [sectionId]: { ...oldSection, ...change(oldSection) },
        },
      };
    });
  }

  return {
    title: section.title,
    items: section.items,
    setTitle: (title) => changeSection(() => ({ title })),
    setItems: (items) => changeSection(() => ({ items })),
    addItem: (item) =>
      changeSection((old) => ({ items: [...old.items, item] })),
    deleteItem: (id) =>
      changeSection((old) => ({
        items: old.items.filter((item) => item.id !== id),
      })),
    changeItem: (id, changes) =>
      changeSection((old) => ({
        items: old.items.map((item) =>
          item.id === id ? { ...item, ...changes } : item,
        ),
      })),
  };
}
