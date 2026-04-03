"use client"
import React, { useEffect, useState } from 'react'
import Link  from 'next/link'
import { useParams } from 'next/navigation'

function page() {
    let {slug}=useParams()
  let [data, setData]=useState([])
  useEffect(()=>{
    fetch(`https://jsonplaceholder.typicode.com/posts/${slug}`)
    .then(res=>res.json())
    .then(res=>setData(res))
  }),[]
  return (
    <div>
        <h2>{data.title}</h2>
        <p>{data.body}</p>
    </div>
  )
}

export default page
