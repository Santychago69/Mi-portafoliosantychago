import React, { useState } from 'react'
import {Menu, X } from 'lucide-react'


export const Navbar = () => {
    const [mobileMenuOpen, setmMobileMenuOpen] = useState(false)
  return (
   <header className='sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 lg:px-0'>
     <div className='max-w-7xl mx-auto flex h-14 items-center'>
     <div className=' md:mr-4 flex justify-between w-full'>
        <div className='mr-6 flex items-center space-x-2'>  
        </div>
        <nav className='md:flex hidden items-center space-x-6 text-lg font-medium'> 
              <a href='#about' className=' transition-colors hover:text-foreground/80 text-foreground/60 text-white' > Acerca</a>
              <a href='#proyects' className=' transition-colors hover:text-foreground/80 text-foreground/60 text-white' > Proyectos</a>
              <a href='#services' className=' transition-colors hover:text-foreground/80 text-foreground/60 text-white' > Servicios</a>
              <a href='#contact' className=' transition-colors hover:text-foreground/80 text-foreground/60 text-white' > Contacto</a>
        </nav>
       </div> 
       <button className=' inline-flex items-center justify-center rounded-md md:hidden' onClick={()=>setmMobileMenuOpen(!mobileMenuOpen)}>
        <span className='sr-only'>Open main Menu</span>
        {mobileMenuOpen ? (
         <X className='h-6 w-6 text-white'  aria-hidden="true"/>
        ):(
        <Menu className='h-6 w-6 text-white' aria-hidden="true"/>
        )}
        </button>
     </div>
     {mobileMenuOpen && (
        <div className='md:hidden'>
           <div className='space-y-1 px-2 pb-3 pt-2'>
             <a href='#about' className='block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900'> Acerca</a>
             <a href='#proyects' className='block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900'> Proyectos</a>
             <a href='#services' className='block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900'> Servicios</a>
             <a href='#contact' className='block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900'> Contacto</a>
            </div>  
        </div>
     )}
   </header>
  )
}
export default Navbar;