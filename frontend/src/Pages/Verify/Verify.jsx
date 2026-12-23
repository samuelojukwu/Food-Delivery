
import React, { useContext, useEffect } from 'react'
import './Verify.css'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios'

const Verify = () => {
    const [searchParams] = useSearchParams()
    const success = searchParams.get("success")
    const orderId = searchParams.get("orderId")

    const { url, token, setCartItems } = useContext(StoreContext)
    const navigate = useNavigate()

    useEffect(() => {
        const verifyPayment = async () => {
            try {
                const response = await axios.post(
                    url + "/api/order/verify",
                    { success, orderId },
                    { headers: { token } }
                )

                if (response.data.success) {
                    setCartItems({})
                    navigate("/myOrders")
                } else {
                    navigate("/")
                }
            } catch (error) {
                console.log(error)
                navigate("/")
            }
        }

        if (token && orderId && success) {
            verifyPayment()
        }
    }, [token])

    return (
        <div className='verify'>
            <div className="spinner"></div>
        </div>
    )
}

export default Verify
