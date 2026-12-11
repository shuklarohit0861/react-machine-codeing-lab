import Tabs from './Tabs';

export default function Exercise() {
    return (
        <Tabs defaultActiveTab={0}>
            <Tabs.TabList>
                <Tabs.Tab index={0}>Tab 1</Tabs.Tab>
                <Tabs.Tab index={1}>Tab 2</Tabs.Tab>
            </Tabs.TabList>
            
            <Tabs.TabPanel value={0}>
                <p>Tab 1.</p>
            </Tabs.TabPanel>
            <Tabs.TabPanel value={1}>
                <p> Tab 2.</p>
            </Tabs.TabPanel>
        </Tabs>
    );
}
