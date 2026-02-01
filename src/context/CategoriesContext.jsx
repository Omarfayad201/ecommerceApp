import axios from 'axios';
import React, { Children, createContext, useState } from 'react'



export const categoriesContext = createContext(null)

export default function CategoriesContextProvider({children}) {

async function getCategories() {
    return await axios.get(`https://ecommerce.routemisr.com/api/v1/categories`).then(({data})=>data).catch(err=>err)
  }
  // getCategories() 
    return <>
        <categoriesContext.Provider value={{getCategories}}>
            {children}
    </categoriesContext.Provider>
    </>
}
