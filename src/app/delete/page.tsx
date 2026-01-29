import React from 'react'
import Header from '@/components/Dashboard/Header';
import Sidebar from '@/components/Dashboard/Sidebar';
import Footer from '@/components/Dashboard/Footer';
import Dtable from '@/components/Dashboard/delete/Dtable';

function page() {
  return (
    <>
     <div className="flex">
       <Sidebar />
      <div className="flex-1">
          <Header />
        <div className="mt-6 px-4">
          <Dtable/>
        </div>
      </div>
    </div>
    <Footer />
    </>
  )
}

export default page