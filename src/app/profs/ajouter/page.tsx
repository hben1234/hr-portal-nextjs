import React from 'react'
import Header from '@/components/Dashboard/Header';
import Sidebar from '@/components/Dashboard/Sidebar';
import Footer from '@/components/Dashboard/Footer';
import Form1 from '@/components/Dashboard/Form1'

function page() {
  return (
    <>
      <div className="flex">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Header />
          <div className="px-4">
            <Form1/>
          </div>
          <div className="flex-grow"></div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default page