import { Fragment, memo, useCallback, useState } from 'react';

const MainComponent = ({ userName }) => {
    const [count, setCount] = useState(0);
    

    const makeLog = useCallback(() => {
        console.log(`hi from ${userName}, count: ${count}`);
    }, [userName, count]);

    return (
        <Fragment>
            <ChildComponent makeLog={makeLog} />
            <button onClick={() => setCount(c => c + 1)}>Increment</button>
        </Fragment>
    );
};


const ChildComponent = memo(({ makeLog }) => (
    <button onClick={makeLog}>say Hi from ChildComponent</button>
));