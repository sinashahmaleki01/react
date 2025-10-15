import { useState } from "react";


export default function App() {

  const [product, setProduct] = useState([])

  const [addProduct, setAddProduct] = useState("")

  const changeHandler = (e) => {
    setAddProduct(e.target.value)

  }
  const onclick_add_product = () => {

    setProduct([...product, addProduct])
    
    setAddProduct("")

  }


  return (
    <div className="container">
      <form action="">
        <input type="text" onChange={changeHandler} />
        <input type="button" value="Add Product" onClick={onclick_add_product} />
      </form>
      <ul className="list">
        {
           product.map((item,index) =>
          <li>{item}</li>
        )
       }
      </ul>
    </div>
  )
  
  
}


