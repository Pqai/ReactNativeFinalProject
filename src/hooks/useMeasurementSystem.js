import { createContext, useContext, useState } from "react";


//The purpose is to make a universal state out of the Measurement System 
//that is being used Setting it in the homepage and having it apply
//everywhere
const MeasurementSystemContext = createContext(null);

export const MeasurementSystemProvider = ({ children }) => {

    const [measurementSystem, setMeasurementSystem] = useState("metric");

    return (
        <MeasurementSystemContext.Provider
            value={{
                measurementSystem,
                setMeasurementSystem
            }}
        >
            {children}
        </MeasurementSystemContext.Provider>
    )
};

export const useMeasurementSystemContext = () => {
    return useContext(MeasurementSystemContext);
};