


const CounterApplication = () => {
  return (
    <div className="min-h-screen min-w-full bg-gray-800 flex justify-center ">
        <div className="h-30  py-5rounded-md bg-gray-500 text-white  shadow">
            <h1 className="text-center my-4 text-2xl font-bold">Counter App </h1>
            <div className="flex  gap-9 items-center w-full justify-center">
                <button className="bg-blue-500 px-5 rouded-md py-2 cursor-pointer"> increase </button>
                <button className="text-xl"> 0 </button>
                <button className="bg-red-500 px-5 py-2 rounded-md cursor-pointer"> dicrease </button>
            </div>
            </div> 

    </div>
  )
}

export default  CounterApplication