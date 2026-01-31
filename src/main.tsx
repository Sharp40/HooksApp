import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'sonner'
import './index.css'
import { ProfessionalApp } from './09-useContext/ProfessionalApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Toaster />


    {/* <Suspense fallback={(
      <div className='bg-gradient flex flex-col'>
        <h1 className='text-2xl'>Cargando</h1>
      </div>
    )}>
      <ClientInformation getUser={getUserAction(1)} />
    </Suspense> */}

    <ProfessionalApp />
  </StrictMode>,
)
