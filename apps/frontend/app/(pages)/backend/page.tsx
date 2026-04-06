
export default async function page  ()  {
    const url=process.env.BACKEND
    const response=await fetch(`${url}/backend`,{method:'GET'})
    const data=await response.json()
  return (
    <div>
      backend
      <div>
        {data.message}
      </div>
    </div>
  )
}
