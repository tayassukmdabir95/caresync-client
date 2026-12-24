import PaymentResult from "@/components/booking/payment-result";
export const metadata={title:"Payment status"};
export default async function Page({searchParams}){const {tranId}=await searchParams;return <PaymentResult kind="success" tranId={typeof tranId==="string"?tranId:""}/>}
