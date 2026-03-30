import React, { useState } from 'react';
import { toast } from 'react-toastify';

const ModelCard = ({model,carts,setCarts}) => {
     const [isSubcribed,setIsSubcribed] = useState(false)
    const handelSubscription =() =>{
        setIsSubcribed(isSubcribed? false : true)
        const isFound = carts.find(item => item.id === model.id)
        if(isFound){
            toast.error("Item already in cart")
            return
        }

        setCarts([...carts,model])
        toast.success("Item added to cart")
    }
    
    return (

        <div className='shadow-lg rounded-lg border overflow-hidden border-gray-300'>
            <div className='flex justify-center items-center h-56 bg-gray-200'>
                <img className='h-40 w-40 object-contain' src={model.image} alt="" />
            </div>
            <div className='p-4 space-y-3'>
                
                <p className='text-gray-500'>{model.description}</p>
                <div className='text-2xl font-bold'>${model.price}/month</div>
                <button onClick={handelSubscription} className='btn w-full bg-red-500 text-white rounded-lg mt-5'>
                    {isSubcribed ? "Subscribed" : "Subscribe Now"}
                </button>
            </div>
        </div>

    );
};

export default ModelCard;