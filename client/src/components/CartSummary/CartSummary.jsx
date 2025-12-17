// import { useContext } from 'react';
// import './CartSummary.css';
// import { AppContext } from '../../context/AppContext';
// import toast from 'react-hot-toast';
// import { createOrder } from '../../service/OrderService';
// import ReceiptPopup from '../ReceiptPopup/ReceiptPopup';

// const CartSummary = ({ customerName, mobileNumber, setCustomerName, setMobileNumber }) => {
//     const { cartItems } = useContext(AppContext);

//     const totalAmount = cartItems.reduce(
//         (total, item) => total + item.price * item.quantity,
//         0
//     );
//     const tax = totalAmount * 0.01;
//     const grandTotal = totalAmount + tax;

//     const handleCashPayment = async () => {
//         if (!customerName || !mobileNumber) {
//             toast.error("Please enter customer details");
//             return;
//         }

//         if (cartItems.length === 0) {
//             toast.error("Your cart is empty");
//             return;
//         }

//         const orderData = {
//             customerName,
//             phoneNumber: mobileNumber,
//             cartItems,
//             subtotal: totalAmount,
//             tax,
//             grandTotal,
//             paymentMethod: "CASH"
//         };

//         try {
//             const response = await createOrder(orderData);

//             if (response.status === 201) {
//                 toast.success("Cash payment successful!");
//             }
//         } catch (error) {
//             console.error(error);
//             toast.error("Something went wrong");
//         }
//     };

//     return (
//         <div className='mt-2'>
//             <div className='cart-summary-details'>
//                 <div className='d-flex justify-content-between mb-2'>
//                     <span className='text-light'>Item:</span>
//                     <span className='text-light'>₹{totalAmount.toFixed(2)}</span>
//                 </div>

//                 <div className='d-flex justify-content-between mb-2'>
//                     <span className='text-light'>Tax (1%):</span>
//                     <span className='text-light'>₹{tax.toFixed(2)}</span>
//                 </div>

//                 <div className='d-flex justify-content-between mb-4'>
//                     <span className='text-light'>Total:</span>
//                     <span className='text-light'>₹{grandTotal.toFixed(2)}</span>
//                 </div>
//             </div>

//             {/* Cash Button Only */}
//             <div className='d-flex gap-3'>
//                 <button className='btn btn-success flex-grow-1' onClick={handleCashPayment}>
//                     Cash
//                 </button>
//             </div>

//             <div className='d-flex gap-3 mt-3'>
//                 <button className='btn btn-warning flex-grow-1' onClick={handleCashPayment}>
//                     Place Order
//                 </button>
//             </div>
//             <div>
//                 {/* <ReceiptPopup orderDetails={{...orderDetails}}
//                     onClose={()=>setShowPopup(false)}
//                     onPrint={handlePrintReceipt}
//                 /> */}
//             </div>
//         </div>
//     );
// };

// export default CartSummary;

// in this code cash button is working

import { useContext, useState } from 'react';
import './CartSummary.css';
import { AppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import { createOrder } from '../../service/OrderService';
import ReceiptPopup from '../ReceiptPopup/ReceiptPopup';

const CartSummary = ({ customerName, mobileNumber, setCustomerName, setMobileNumber }) => {
    const { cartItems, setCartItems } = useContext(AppContext);
    const [orderDetails, setOrderDetails] = useState(null);
    const [showReceipt, setShowReceipt] = useState(false);
    const [isPaymentConfirmed, setIsPaymentConfirmed] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const totalAmount = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );
    const tax = totalAmount * 0.01;
    const grandTotal = totalAmount + tax;

    // Cash button - confirms payment received
    const handleCashPayment = () => {
        if (!customerName || !mobileNumber) {
            toast.error("Please enter customer details");
            return;
        }

        if (cartItems.length === 0) {
            toast.error("Your cart is empty");
            return;
        }

        setIsPaymentConfirmed(true);
        toast.success("Cash received confirmed! Click 'Place Order' to complete.");
    };

    // Place Order button - creates order and shows receipt
    const handlePlaceOrder = async () => {
        if (!customerName || !mobileNumber) {
            toast.error("Please enter customer details");
            return;
        }

        if (cartItems.length === 0) {
            toast.error("Your cart is empty");
            return;
        }

        if (!isPaymentConfirmed) {
            toast.error("Please confirm payment first (click Cash button)");
            return;
        }

        const orderData = {
            customerName,
            phoneNumber: mobileNumber,
            cartItems,
            subtotal: totalAmount,
            tax,
            grandTotal,
            paymentMethod: "CASH"
        };

        setIsProcessing(true);

        try {
            const response = await createOrder(orderData);

            if (response.status === 201) {
                const savedOrder = response.data;
                
                // Prepare order details for receipt
                setOrderDetails({
                    orderId: savedOrder.orderId,
                    customerName: savedOrder.customerName || customerName,
                    phoneNumber: savedOrder.phoneNumber || mobileNumber,
                    items: savedOrder.items || cartItems,
                    subtotal: savedOrder.subtotal || totalAmount,
                    tax: savedOrder.tax || tax,
                    grandTotal: savedOrder.grandTotal || grandTotal,
                    paymentMethod: savedOrder.paymentMethod || "CASH"
                });

                toast.success("Order placed successfully!");
                setShowReceipt(true);
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to place order. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };

    // Close receipt and reset everything
    const handleCloseReceipt = () => {
        setShowReceipt(false);
        setOrderDetails(null);
        setIsPaymentConfirmed(false);
        setCartItems([]);
        setCustomerName("");
        setMobileNumber("");
    };

    // Print receipt
    const handlePrintReceipt = () => {
        window.print();
    };

    return (
        <div className='mt-2'>
            <div className='cart-summary-details'>
                <div className='d-flex justify-content-between mb-2'>
                    <span className='text-light'>Item:</span>
                    <span className='text-light'>₹{totalAmount.toFixed(2)}</span>
                </div>

                <div className='d-flex justify-content-between mb-2'>
                    <span className='text-light'>Tax (1%):</span>
                    <span className='text-light'>₹{tax.toFixed(2)}</span>
                </div>

                <div className='d-flex justify-content-between mb-4'>
                    <span className='text-light fw-bold'>Total:</span>
                    <span className='text-light fw-bold'>₹{grandTotal.toFixed(2)}</span>
                </div>
            </div>

            {/* Cash Button - Confirms payment */}
            <div className='d-flex gap-3'>
                <button 
                    className={`btn flex-grow-1 ${isPaymentConfirmed ? 'btn-secondary' : 'btn-success'}`} 
                    onClick={handleCashPayment}
                    disabled={isPaymentConfirmed || isProcessing}
                >
                    {isPaymentConfirmed ? '✓ Cash Confirmed' : 'Cash'}
                </button>
            </div>

            {/* Place Order Button - Creates order and shows receipt */}
            <div className='d-flex gap-3 mt-3'>
                <button 
                    className='btn btn-warning flex-grow-1' 
                    onClick={handlePlaceOrder}
                    disabled={!isPaymentConfirmed || isProcessing}
                >
                    {isProcessing ? 'Processing...' : 'Place Order'}
                </button>
            </div>

            {/* Receipt Popup */}
            {showReceipt && orderDetails && (
                <ReceiptPopup 
                    orderDetails={orderDetails}
                    onClose={handleCloseReceipt}    
                    onPrint={handlePrintReceipt}
                />
            )}
        </div>
    );
};

export default CartSummary;
