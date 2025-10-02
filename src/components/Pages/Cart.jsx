import React, { use } from 'react';
import { CartContext } from '../Context/CartContaxt';

const Cart = () => {
    const { cart } = use(CartContext)
    console.log(cart)
    return (
        <div>
            {
                cart.map(cart => {
                    return (
                        <div key={cart.id} className='flex  w-96 gap-x-5 p-4 mt-4 border border-gray-300 rounded-xl ml-4'>
                           <div className='w-18 rounded-2xl overflow-hidden'>
                             <img className='w-full' src={cart.image} alt={cart.name} />
                           </div>
                            <div>
                                <p className='text-3xl'>{cart.name}</p>
                                <p className='font-bold'>${cart.price}</p>
                            </div>
                        </div>
                    )
                })
            }
        </div>
    );
};

export default Cart;