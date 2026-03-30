import React, { use} from 'react';
import ModelCard from './ModelCard';

const Models = ({ modelPromise,carts,setCarts }) => {
    const models = use(modelPromise)
   
    return (
        <div className='py-20 max-w-7xl mx-auto'>
            <div className='text-center space-y-3'>
                <h1 className='text-5xl font-bold'>Choose Your AI Model</h1>
                <p className='text-gray-500 font-bold'>One subscription gives you access to all frontier AI models
                </p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10'>
                {
                    models.map(model => <ModelCard key={model.id} model={model} carts={carts} setCarts={setCarts}></ModelCard>)
                }
            </div>
        </div>
    );
};

export default Models;