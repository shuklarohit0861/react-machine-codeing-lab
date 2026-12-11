import { createContext, useState, useContext } from "react";

const AccordionContext = createContext(null);
function Accordion({ children, defaultExpand = false }) {
  const [expanded, setExpanded] = useState(defaultExpand);

  const toggle = () => {
    setExpanded((prev) => !prev);
  };

  return (
    <AccordionContext.Provider value={{ expanded, toggle }}>
      <div>{children}</div>
    </AccordionContext.Provider>
  );
}

function AccordionSummary({ children }) {
  const context = useContext(AccordionContext);

  if (!context) {
    throw new TypeError("AccordionSummary must be inside Accordion component");
  }

  const { expanded, toggle } = context;
  return (
    <button onClick={toggle}>
      {children}
      <span> {expanded ? "^" : "+"}</span>
    </button>
  );
}

function AccordionDetails({ children }) {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new TypeError("AccordionDetails must be inside According components");
  }

  const { expanded } = context;

  if (!expanded) return null;

  return <div>{children}</div>;
}

Accordion.AccordionSummary = AccordionSummary;

Accordion.AccordionDetails = AccordionDetails;

export default Accordion;
