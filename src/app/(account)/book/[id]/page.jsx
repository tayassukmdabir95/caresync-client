import BookingForm from "@/components/booking/booking-form";
export const metadata={title:"Book a slot"};
export default async function Page({params}){const {id}=await params;return <BookingForm key={id} doctorId={id}/>}
