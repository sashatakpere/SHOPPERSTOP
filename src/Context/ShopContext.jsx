import React, {createContext} from "react";
import all_product from "../Components/Assets/all_product";


export const ShopContext = createContext(null);//created a context and initailized with null and this context is saved in ShopContext that we are exporting
//now we create ShopContext Provider
const ShopContextProvider = (props) => {
    const contextValue = {all_product};
    return(
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;