import React from 'react';
import twitter from './imagenes/Xtwitter.png';
import instagram from './imagenes/instagram.png';
import linkedin from './imagenes/linkedin.png';
import whats from './imagenes/whatssap.png'

export const Hero = () => {
    return (
        <section className='relative py-20'>
            <div className='max-w-7x1 mx-auto px-6 py'>
                <div className='flex flex-col md:flex-row items-center lg:h-[90vh] justify-between'>
                    <div className='md:w-1/2 mb-8 md:mb-0 flex flex-col space-y-4 px-6 lg:px-20 lg:mt-0 mt-10'>
                        <h1 className='lg:text-7xl text-4xl font-bold lg:leading-snug bg-gradient-to-r from-custom-pink to-custom-purple text-transparent bg-clip-text'>Hola, <br /> Soy Santiago <span className=''>Jaramillo</span></h1>
                        <p className='md:text-2xl text-xl mb-4 bg-gradient-to-r text-white'>Web Developer & Designer</p>
                        <p className='mb-4 text-white'>Soy un apasionado por la programacion web y el diseño. Me gusta Aprender sobre las Nuevas Tecnologias y Aplicarlas para resolver los problemas del Mundo.</p>
                    </div>
                </div>
            </div>
            <div className='absolute top-40 right-10 hidden bg-gray-200 bg-opacity-10 backdrop-blur-md p-4 md:flex flex-col gap-6 rounded-full hover:shadow-[0px_0px_20px_5px_rgba(255,255,255,0.6)]'>
                <img 
                    src={instagram} 
                    alt='Instagram' 
                    className='w-20 hover:scale-110 hover:brightness-150  transition-transform duration-300 ease-in-out'
                />
                <img 
                    src={twitter} 
                    alt='Twitter' 
                    className='w-20 hover:scale-110 hover:brightness-125 transition-transform duration-300 ease-in-out'
                />
                <img 
                    src={linkedin} 
                    alt='LinkedIn' 
                    className='w-20 hover:scale-110 hover:brightness-125 transition-transform duration-300 ease-in-out'
                />  
                 <img 
                    src={whats} 
                    alt='https://www.linkedin.com/in/santiago-eduardo-jaramillo-olvera-a22a2578/' 
                    className='w-20 hover:scale-110 hover:brightness-125 transition-transform duration-300 ease-in-out'
                />  
            </div>
        </section>
    );
};

export default Hero;
