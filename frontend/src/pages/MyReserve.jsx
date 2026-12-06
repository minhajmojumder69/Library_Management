import { useContext, useEffect, useState } from "react";
import { baseUrl } from "../services/BaseUrl";
import { AuthContext } from "../context/AuthProvider";

const MyReserve =  () => {
    const [myReserve,setMyReserve] = useState([])
    const {token} = useContext(AuthContext)

    const cancelReserve = async (id)=>{
        const res = await fetch(`${baseUrl}/reserve/cancel/${id}`,
            {
                method:'DELETE',
                headers:{
                    Authorization: `Bearer ${token}`
                }
            }
        )
        const data = await res.json()
        alert(data.message)
        fetchReservation()
    }

    const fetchReservation = ()=>{
        fetch(`${baseUrl}/reserve/my`,
            {

                headers:{
                    Authorization: `Bearer ${token}`
                }
            }
        )
        .then(res=> res.json())
        .then(data=> setMyReserve(data))
        .catch(err=> console.log(err))
    }

    useEffect(()=>{
        if(!token) return
        fetchReservation()
    },[token])

    console.log(myReserve)

    return (
        <div className="container mx-auto px-4 py-8">

            <h2 className="text-2xl font-bold mb-6">
                My Reservations
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                {myReserve.map(reserve => (
                    <div
                        key={reserve.id}
                        className="card bg-base-100 shadow-md border border-base-200 hover:shadow-xl transition-all duration-300"
                    >
                        <div className="card-body p-5">

                            <h2 className="card-title">
                                Reservation #{reserve.id}
                            </h2>

                            <p className="text-sm text-gray-500">
                                Book ID: {reserve.book_id}
                            </p>

                            <p className="text-sm text-gray-500">
                                User ID: {reserve.user_id}
                            </p>

                            <div className="divider my-1"></div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Reservation Date
                                </p>

                                <p className="font-medium">
                                    {new Date(reserve.reservation_date).toLocaleString()}
                                </p>
                            </div>

                            <div className="flex justify-between items-center mt-2">

                                <span className="text-sm font-medium">
                                    Status
                                </span>

                                <span className={`badge ${
                                    reserve.status === "pending"
                                    ? "badge-warning"
                                    : reserve.status === "approved"
                                    ? "badge-success"
                                    : "badge-error"
                                }`}>
                                    {reserve.status}
                                </span>

                            </div>
                            <button onClick={()=> cancelReserve(reserve.id)} className="btn btn-error w-full sm:w-auto px-8">Cancel</button>

                        </div>
                    </div>
                ))}

            </div>

        </div>
    );
};

export default MyReserve;