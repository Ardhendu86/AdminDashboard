import React from 'react'
import Dashboardbox from './component/dashboardbox'

export default function Dashboard() {
  return (
    <div className='right-content w-100'>
      <div className='row dashboardBoxWrpperRow'>
        <div className='col-md-8'>


          <div className='dashboardBoxWrpper d-flex'>
            <Dashboardbox />
          </div>

        </div>

        <div className='col-md-4 pl-0'>
          <div className='box'>

          </div>
        </div>

      </div>

    </div>
  )
}
