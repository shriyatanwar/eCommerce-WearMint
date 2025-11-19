import React from 'react'
import './CSS/LatestCollection.css'
import latest_collection from '../Components/Assets/latest_collection'
import Item from '../Components/Item/Item'

const LatestCollection = () => {
  return (
    <div className='latest-collection'>
      <div className="latest-collection-header">
        <h1>LATEST COLLECTION</h1>
        <hr />
        <p>Discover our newest arrivals - Fresh styles for everyone</p>
      </div>
      <div className="latest-collection-products">
        {latest_collection.map((item, i) => {
          return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
        })}
      </div>
    </div>
  )
}

export default LatestCollection
