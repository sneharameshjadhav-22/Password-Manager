import React from 'react'

const Footer = () => {
    return (
        <div className='bg-slate-800 text-white flex flex-col justify-center items-center fixed bottom-0 w-full'>
            <div className='logo font-bold'>

                <span className='text-green-500'>&lt;</span>
                Pass
                <span className='text-green-500'>OP/&gt;</span>


            </div>

            <div className='flex justify-center items-center'>
                Created with  <img  className='w-5 h-5 mx-2 ' src=" heart.png " alt="" />  by SnehaJadhav
            </div>
        </div>
    )
}

export default Footer
