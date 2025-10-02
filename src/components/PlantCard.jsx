import React from 'react';
import { useNavigate } from 'react-router';

const PlantCard = ({plant}) => {
    const navigate = useNavigate()
    const {name,image,description,price,id}=plant
    return (
        <div className="card bg-base-100  shadow-sm">
            <figure>
                <img
                    className='h-80 w-full object-cover'
                    src={image}
                    alt={name} />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>{description}</p>
                <p className='font-bold text-2xl'>${price}</p>
                <div className="card-actions justify-end">
                    <button onClick={()=>navigate(`${id}`)} className="btn btn-primary">View Details</button>
                </div>
            </div>
        </div>
    );
};

export default PlantCard;