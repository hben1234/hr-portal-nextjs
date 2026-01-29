import React from 'react'
import TeamTable from "@/components/Dashboard/TeamTable";
import Header from '@/components/Dashboard/Header';
import Sidebar from '@/components/Dashboard/Sidebar';
import Footer from '@/components/Dashboard/Footer';
function page() {
  return (
    <>
     <div className="flex">
       <Sidebar />
      <div className="flex-1">
          <Header />
        <div className="mt-6 px-4">
          <TeamTable/>
        </div>
      </div>
    </div>
    <div className="mt-8">
      <Footer />
    </div>
    
    </>
  )
}

export default page