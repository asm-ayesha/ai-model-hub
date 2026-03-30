import { toast } from "react-toastify";


const Cart = ({ carts, setCarts }) => {

    const totalPrice = carts.reduce((sum, item)=> sum + item.price,0)
    const handlePyment =() =>{
        setCarts([])
        toast.success("Payment Successfull")
    }

    const handleDelete =(item) =>{
        const filteredArry = carts.filter(c=> c.id !== item.id)
        setCarts(filteredArry)
        toast("Item deleted")
    }
    return (
        <div className="max-w-7xl mx-auto p-5">

            <h1 className="text-2xl font-bold mb-5">Your Carts</h1>

            {
                carts.length === 0? <p className="text-center text-2xl p-5">Cart is empty</p> : carts.map(item => (
                    <div
                        className="flex items-center justify-between space-y-5 bg-gray-200 rounded-lg p-5 mb-5"
                        key={item.id}
                    >
                        <div className="flex items-center gap-5">
                            <img className="h-20 w-20 object-contain" src={item.image} alt="" />

                            <div>
                                <h2 className='text-2xl font-bold'>{item.title}</h2>
                                <p className='text-gray-500 text-xs'>{item.description}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-10">
                            <div>
                            <p className="text-3xl font-bold">${item.price}</p>
                            <span className="text-gray-600">Per Month</span>
                        </div>
                        <button onClick={()=>handleDelete(item)} className="btn rounded-full btn-error">X</button>
                        </div>
                    </div>
                ))
            }

            {/* Total Section */}
            <div className="flex justify-between bg-black text-white p-5 text-2xl font-bold rounded-lg mt-10">
                <div>Total</div>
                <div>{totalPrice}</div>
            </div>

            <button onClick={handlePyment} className="btn w-full mt-5 bg-red-500 text-white text-2xl py-8 rounded-lg">Proceed to Checkout</button>

        </div>
    );
};

export default Cart;
