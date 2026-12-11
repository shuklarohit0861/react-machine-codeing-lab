import Accordion from './Accordion';

export default function Exercise() {

    return (
        <div>
            <h2>Accordion</h2>
            <Accordion defaultExpand={false}>
                <Accordion.AccordionSummary>Click to expand</Accordion.AccordionSummary>
                <Accordion.AccordionDetails>
                    <p>This is the content of the accordion.</p>
                </Accordion.AccordionDetails>
            </Accordion>
        </div>
    );
}



