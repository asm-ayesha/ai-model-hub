import { useState } from "react"
import Banner from "./components/Banner"
import Cart from "./components/Cart"
import Footer from "./components/Footer"
import Models from "./components/Models"
import Navbar from "./components/Navbar"

const getModels = async () => {
  const res = await fetch("/models.json")
  return res.json()
}

const modelPromise = getModels()

function App() {
  const [activeTab, setActiveTab] = useState("model")
  const [carts, setCarts] = useState([])


  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>


      <div className="tabs tabs-box justify-center bg-transparent">

        {/* <input type="radio" name="my_tabs_1" className="tab rounded-full w-40 text-white bg-gradient-to-r from-pink-500 to-red-500 shadow-md hover:shadow-lg " aria-label="Models" onClick={() => setActiveTab("model")} defaultChecked />

        <input type="radio" name="my_tabs_1" className="tab rounded-full w-40 text-white bg-gradient-to-r from-pink-500 to-red-500 transition-all duration-300" aria-label={`Cart (${carts.length})`} onClick={() => setActiveTab("cart")} /> */}

        <input
          type="radio"
          name="my_tabs_1"
          className={`tab rounded-full w-40 transition-all duration-300
  ${activeTab === "model" ? "bg-gradient-to-r from-pink-500 to-red-500 text-white shadow-lg": "text-gray-600 "}`}
          aria-label="Models"
          checked={activeTab === "model"}
          onChange={() => setActiveTab("model")}
        />

        <input
          type="radio"
          name="my_tabs_1"
          className={`tab rounded-full w-40 transition-all duration-300
  ${activeTab === "cart" ? "bg-gradient-to-r from-pink-500 to-red-500 text-white shadow-lg": "text-gray-600 "}`}
          aria-label={`Cart (${carts.length})`}
          checked={activeTab === "cart"}
          onChange={() => setActiveTab("cart")}
        />

      </div>


      {activeTab === "model" ? <Models modelPromise={modelPromise} carts={carts} setCarts={setCarts}></Models> : null}
      {activeTab === "cart" ? <Cart carts={carts} setCarts={setCarts}></Cart> : null}
      <Footer></Footer>
    </>
  )
}

export default App
