import React, { use } from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import { CartContext } from '../Context/CartContaxt';
import { toast } from 'react-toastify';

const PlantDetails = () => {
    const {setCart}=use(CartContext)
    const navigate = useNavigate()
    const data = useLoaderData()
    const plant = data.data.plants
    const { name, image, description, price,category } = plant
    return (
        <>
            <div className="card bg-base-100 w-3xl min-h-full flex-row mx-auto shadow-sm my-4">
                <figure>
                    <img
                    className='w-1/2 rounded-xl'
                        src={image}
                        alt="Shoes" />
                <div className="card-body">
                    <h2 className="card-title">
                        {name}
                    </h2>
                        <div className="badge badge-success text-green-700">{category}</div>
                    <p>{description}</p>
                    <p className='text-2xl font-bold'>${price}</p>
                    <div className="card-actions justify-end">
                        <button onClick={()=>{setCart((prev)=>[...prev,plant]);toast.success("Added to Cart")}} className='btn btn-primary'>Add To Cart</button>
                        <button onClick={()=>navigate(-1)} className='btn btn-secondary'>Go Back</button>
                    </div>
                </div>
                </figure>
            </div>
        </>
    );
};

export default PlantDetails;