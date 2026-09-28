import React from 'react'

const BillSummary = () => {
    return (
        <div className='w-full h-full flex flex-col bg-[#33373b]'>
            <div className="bill-container">

                <div className="header">
                    <div className="store-name">Avi Mart Inc.</div>
                    <div className="store-meta">
                        123 Business Road, Suite 100<br />
                        Phone: (555) 019-2834<br />
                        GSTIN: 22AAAAA1111A1Z1
                    </div>
                </div>


                <div className="bill-meta">
                    <div>
                        <strong>Bill No:</strong> #KI-21345<br />
                        <strong>Cashier:</strong> Alex M.
                    </div>
                    <div className="text-right">
                        <strong>Date:</strong> 28-Sep-2026<br />
                        <strong>Time:</strong> 21:52
                    </div>
                </div>


                <table className="item-list">
                    <thead>
                        <tr>
                            <th>Item Description</th>
                            <th className="text-right" style={{ width: '30%' }}>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <div>Wireless Bluetooth Mouse</div>
                                <div className="item-qty">1 x $25.00</div>
                            </td>
                            <td className="text-right">$25.00</td>
                        </tr>
                        <tr>
                            <td>
                                <div>Mechanical Keyboard</div>
                                <div className="item-qty">1 x $75.00</div>
                            </td>
                            <td className="text-right">$75.00</td>
                        </tr>
                        <tr>
                            <td>
                                <div>USB-C Cable 2m</div>
                                <div className="item-qty">2 x $10.00</div>
                            </td>
                            <td className="text-right">$20.00</td>
                        </tr>
                    </tbody>
                </table>


                <div className="summary-section">
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>$120.00</span>
                    </div>
                    <div className="summary-row">
                        <span>Discount (10%)</span>
                        <span>-$12.00</span>
                    </div>
                    <div className="summary-row">
                        <span>Tax (CGST 9%)</span>
                        <span>$9.72</span>
                    </div>
                    <div className="summary-row">
                        <span>Tax (SGST 9%)</span>
                        <span>$9.72</span>
                    </div>
                    <div className="summary-row total">
                        <span>Grand Total</span>
                        <span>$127.44</span>
                    </div>
                </div>


                <div className="footer">
                    <div className="payment-method">PAID VIA CARD</div>
                    <p>Thank you for shopping with us!</p>
                    <p>Returns accepted within 14 days with receipt.</p>
                </div>
            </div>
        </div>
    )
}

export default BillSummary