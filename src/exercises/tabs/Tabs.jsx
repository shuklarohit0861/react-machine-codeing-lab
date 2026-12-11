import {   useState } from "react";
import  {TabsContext, useTabContext} from "./utils";

export default function Tabs({ children, defaultActiveTab = 0 }) {
  const [activeTab, setActiveTab] = useState(defaultActiveTab);

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div>{children}</div>
    </TabsContext.Provider>
  );
}

function TabList({ children }) {
  
  return <div role="tablist">{children}</div>;
}

function Tab({ children, index }) {
  const context = useTabContext();
  if (!context) {
    throw new TypeError("Tab must be inside Tabs component");
  }

  const { activeTab, setActiveTab } = context;

  return (
    <button
      onClick={() => setActiveTab(index)}
      aria-selected={activeTab === index}
      role="tab"
      id={`tab-${index}`}
      aria-controls={`tabpanel-${index}`}
    >
      {children}
    </button>
  );
}

function TabPanel({ children, value }) {
  const context = useTabContext();
  if (!context) {
    throw new TypeError("TabPanel must be inside Tabs component");
  }

  const { activeTab } = context;

  if (activeTab !== value) return null;

  return <div role="tabpanel" aria-labelledby={`tab-${value}`}>
    {children}
  </div>;
}

Tabs.TabPanel = TabPanel;
Tabs.TabList = TabList;
Tabs.Tab = Tab;
