import {createContext, useContext} from "react";

const TabsContext = createContext();


export  function useTabContext() {
    const context = useContext(TabsContext);
    if (!context) {
        throw new TypeError("useTabContext must be used within a Tabs component");
    }
    return context;
}

export {TabsContext};